import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/db';
import { mockSongs } from '@/data/mockData';
import AudioPlayer from '@/components/AudioPlayer';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getSongBySlug(slug: string) {
  try {
    const song = await prisma.song.findUnique({
      where: { slug },
    });
    if (song) {
      return {
        ...song,
        instruments: song.instruments.split(', '),
      };
    }
  } catch (error) {
    console.log('Lỗi SQLite trong getSongBySlug, tìm dữ liệu dự phòng từ Mock Data.');
  }

  // Fallback to static mock data
  const staticSong = mockSongs.find((s) => s.slug === slug);
  return staticSong || null;
}

export const revalidate = 0;

export default async function BaiBanDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const song = await getSongBySlug(slug);

  if (!song) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="mb-8 text-sm text-[var(--color-theater-gray)]/70">
        <Link href="/" className="hover:text-[var(--color-theater-gold)]">Trang chủ</Link>
        <span className="mx-2">&gt;</span>
        <Link href="/bai-ban" className="hover:text-[var(--color-theater-gold)]">Bài Bản Tổ</Link>
        <span className="mx-2">&gt;</span>
        <span className="text-[var(--color-theater-gold-light)] font-medium">{song.title}</span>
      </nav>

      <div className="space-y-10">
        {/* Title Header */}
        <div className="border-b border-[var(--color-theater-gold)]/20 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[var(--color-theater-gold)] font-bold">
              Bài Bản / Điệu Lý • Nhóm {song.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-black text-white mt-1">
              {song.title}
            </h1>
          </div>
          <div className="text-left md:text-right">
            <span className="text-xs text-[var(--color-theater-gray)]/60 block font-medium">CẤU TRÚC PHÁCH</span>
            <span className="text-sm font-semibold text-[var(--color-theater-gold)]">{song.rhythmStructure}</span>
          </div>
        </div>

        {/* Audio Player Section */}
        <div>
          <AudioPlayer
            title={song.title}
            instrumentalUrl={song.audioUrl}
            vocalUrl={song.vocalUrl || undefined}
            lyrics={song.lyrics}
            instruments={song.instruments}
          />
        </div>

        {/* Detailed Info (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          {/* History */}
          <div className="md:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-theater-gold)] border-b border-[var(--color-theater-gold)]/10 pb-2">
              Lịch Sử & Hoàn Cảnh Sử Dụng
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-theater-gray)] leading-relaxed whitespace-pre-line">
              {song.history}
            </p>
          </div>

          {/* Description & Characteristics */}
          <div className="md:col-span-5 bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/15 rounded-2xl p-6 h-fit space-y-4">
            <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-2">
              Đặc Điểm & Tính Chất
            </h3>
            <div className="space-y-3.5 text-sm">
              <div>
                <span className="text-xs text-[var(--color-theater-gray)]/50 block font-medium uppercase">Tóm tắt tính chất</span>
                <p className="text-[var(--color-theater-cream)] font-light leading-relaxed mt-0.5">{song.description}</p>
              </div>
              <div>
                <span className="text-xs text-[var(--color-theater-gray)]/50 block font-medium uppercase">Phân loại làn điệu</span>
                <p className="text-[var(--color-theater-gold-light)] font-semibold mt-0.5">{song.category}</p>
              </div>
              <div>
                <span className="text-xs text-[var(--color-theater-gray)]/50 block font-medium uppercase">Nhạc cụ tiêu biểu</span>
                <p className="text-[var(--color-theater-cream)] font-light mt-0.5">{song.instruments.join(', ')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back navigation */}
        <div className="pt-8 text-center">
          <Link
            href="/bai-ban"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[var(--color-theater-gold)]/40 hover:border-[var(--color-theater-gold)] hover:bg-[var(--color-theater-red)]/20 text-xs sm:text-sm text-[var(--color-theater-gold)] hover:text-white transition-all cursor-pointer font-medium"
          >
            &larr; Quay Lại Danh Mục Bài Bản
          </Link>
        </div>
      </div>
    </div>
  );
}
