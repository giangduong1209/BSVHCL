import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/db';
import { mockPlays } from '@/data/mockData';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPlayBySlug(slug: string) {
  try {
    const play = await prisma.play.findUnique({
      where: { slug },
      include: {
        songs: {
          include: {
            song: true,
          },
        },
        characters: {
          include: {
            character: true,
          },
        },
      },
    });

    if (play) {
      return {
        title: play.title,
        genre: play.genre,
        summary: play.summary,
        author: play.author,
        year: play.year,
        videoUrl: play.videoUrl,
        coverUrl: play.coverUrl,
        songsUsed: play.songs.map((ps) => ({
          title: ps.song.title,
          slug: ps.song.slug,
          category: ps.song.category,
        })),
        characters: play.characters.map((pc) => ({
          name: pc.character.name,
          slug: pc.character.slug,
          roleInPlay: pc.roleInPlay,
        })),
      };
    }
  } catch (error) {
    console.log('Lỗi SQLite trong getPlayBySlug, sử dụng Mock Data làm dự phòng.');
  }

  // Fallback to static mock data
  const staticPlay = mockPlays.find((p) => p.slug === slug);
  if (staticPlay) {
    return {
      ...staticPlay,
      // Map basic formats to matching shapes
      songsUsed: staticPlay.songsUsed.map((songSlug) => ({
        title: songSlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        slug: songSlug,
        category: 'Tài Tử',
      })),
      characters: staticPlay.characters.map((c) => ({
        name: c.name,
        slug: c.name.toLowerCase().replace(/ /g, '-'), // generate clean dummy slug
        roleInPlay: c.roleInPlay,
      })),
    };
  }

  return null;
}

export const revalidate = 0;

export default async function TuongTichDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const play = await getPlayBySlug(slug);

  if (!play) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-8 text-sm text-[var(--color-theater-gray)]/70">
        <Link href="/" className="hover:text-[var(--color-theater-gold)]">Trang chủ</Link>
        <span className="mx-2">&gt;</span>
        <Link href="/tuong-tich" className="hover:text-[var(--color-theater-gold)]">Tuồng Tích Xưa</Link>
        <span className="mx-2">&gt;</span>
        <span className="text-[var(--color-theater-gold-light)] font-medium">{play.title}</span>
      </nav>

      {/* Main Grid */}
      <div className="space-y-12">
        {/* Header */}
        <div className="border-b border-[var(--color-theater-gold)]/20 pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
            <div>
              <span className="text-xs uppercase tracking-widest text-[var(--color-theater-gold)] font-bold">
                Vở Tuồng Cải Lương Kinh Điển • {play.genre}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-black text-white mt-1">
                {play.title}
              </h1>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[var(--color-theater-gray)]/65 font-medium">NĂM CÔNG DIỄN</p>
              <p className="text-xl font-bold text-[var(--color-theater-gold)] font-serif">{play.year}</p>
            </div>
          </div>
          <p className="text-sm text-[var(--color-theater-gray)]/80 mt-3 font-semibold">
            Tác giả / Soạn giả: {play.author}
          </p>
        </div>

        {/* Video Theatre Screen Embed */}
        <div className="space-y-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--color-theater-gold)] text-center mb-6">
            MÀN NHUNG TÁI HIỆN VỞ DIỄN
          </h2>
          
          <div className="mx-auto max-w-4xl border-4 border-[var(--color-theater-gold)] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(212,175,55,0.2)] bg-neutral-950 relative">
            {/* Aspect ratio container */}
            <div className="aspect-video w-full">
              <iframe
                src={play.videoUrl}
                title={`Vở cải lương: ${play.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 opacity-90"
              />
            </div>
          </div>
        </div>

        {/* Description & Relations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* Summary */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-theater-gold)] border-b border-[var(--color-theater-gold)]/10 pb-2">
              Tóm Tắt Nội Dung Vở Diễn
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-theater-gray)] leading-relaxed whitespace-pre-line font-light">
              {play.summary}
            </p>
          </div>

          {/* Related Metadata Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Songs used */}
            <div className="bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/15 rounded-2xl p-6">
              <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2.5 mb-4">
                Bài Bản Sử Dụng Trong Vở
              </h3>
              <div className="space-y-2.5">
                {play.songsUsed.length === 0 ? (
                  <p className="text-xs text-[var(--color-theater-gray)]/50 italic">Không có dữ liệu âm nhạc chi tiết.</p>
                ) : (
                  play.songsUsed.map((song) => (
                    <Link
                      key={song.slug}
                      href={`/bai-ban/${song.slug}`}
                      className="block p-3 rounded-lg border border-white/5 bg-[var(--color-theater-dark)]/50 hover:border-[var(--color-theater-gold)]/30 hover:bg-[var(--color-theater-red)]/10 transition-all group"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-[var(--color-theater-cream)] font-medium group-hover:text-[var(--color-theater-gold)] transition-colors">
                          {song.title}
                        </span>
                        <span className="text-[10px] text-[var(--color-theater-gray)]/50 uppercase">
                          {song.category}
                        </span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Participating Artists */}
            <div className="bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/15 rounded-2xl p-6">
              <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2.5 mb-4">
                Bậc Tiền Nhân Đồng Hành
              </h3>
              <div className="space-y-3">
                {play.characters.map((char) => (
                  <div key={char.slug} className="flex justify-between items-center text-sm">
                    <Link
                      href={`/tien-nhan#${char.slug}`}
                      className="text-[var(--color-theater-gold-light)] font-bold hover:underline"
                    >
                      {char.name}
                    </Link>
                    <span className="text-xs text-[var(--color-theater-gray)]/75 italic">
                      {char.roleInPlay}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Footer Navigation */}
        <div className="pt-8 text-center border-t border-[var(--color-theater-gold)]/10">
          <Link
            href="/tuong-tich"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[var(--color-theater-gold)]/40 hover:border-[var(--color-theater-gold)] hover:bg-[var(--color-theater-red)]/20 text-xs sm:text-sm text-[var(--color-theater-gold)] hover:text-white transition-all cursor-pointer font-medium"
          >
            &larr; Quay Lại Kho Tàng Tuồng Tích
          </Link>
        </div>
      </div>
    </div>
  );
}
