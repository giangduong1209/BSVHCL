import Link from 'next/link';
import prisma from '@/lib/db';
import { mockPlays } from '@/data/mockData';
import type { Play, Song, PlaySong } from '@prisma/client';

// Type representing a Play record with nested songs→song relation included
type PlayWithSongs = Play & {
  songs: (PlaySong & { song: Song })[];
};

interface PlayListItem {
  title: string;
  slug: string;
  genre: string;
  summary: string;
  author: string;
  year: number;
  videoUrl: string;
  coverUrl: string;
  songsUsed: string[];
}

interface PageProps {
  searchParams: Promise<{ genre?: string }>;
}

async function getPlays(genreFilter?: string): Promise<PlayListItem[]> {
  try {
    const queryConditions: any = {};
    if (genreFilter) {
      // Decode genre matching
      if (genreFilter === 'lich-su') queryConditions.genre = 'Lịch sử/Dã sử';
      else if (genreFilter === 'tam-ly') queryConditions.genre = 'Tâm lý xã hội';
      else if (genreFilter === 'huong-xa') queryConditions.genre = 'Hương xa';
    }

    const plays = await prisma.play.findMany({
      where: queryConditions,
      orderBy: { year: 'desc' },
      include: {
        songs: {
          include: {
            song: true,
          },
        },
      },
    });

    if (plays.length > 0) {
      return plays.map((p: PlayWithSongs): PlayListItem => ({
          title: p.title,
          slug: p.slug,
          genre: p.genre,
          summary: p.summary,
          author: p.author,
          year: p.year,
          videoUrl: p.videoUrl,
          coverUrl: p.coverUrl,
          songsUsed: p.songs.map((ps: any) => ps.song.slug),
        }));
    }
  } catch (error) {
    console.log('Lỗi SQLite trong getPlays, sử dụng Mock Data làm dự phòng.');
  }

  // Fallback to static mock data
  let filteredMock = mockPlays;
  if (genreFilter) {
    if (genreFilter === 'lich-su') {
      filteredMock = mockPlays.filter((p) => p.genre === 'Lịch sử/Dã sử');
    } else if (genreFilter === 'tam-ly') {
      filteredMock = mockPlays.filter((p) => p.genre === 'Tâm lý xã hội');
    } else if (genreFilter === 'huong-xa') {
      filteredMock = mockPlays.filter((p) => p.genre === 'Hương xa');
    }
  }
  return filteredMock;
}

export const revalidate = 0;

export default async function TuongTichPage({ searchParams }: PageProps) {
  const { genre } = await searchParams;
  const plays = await getPlays(genre);

  const genres = [
    { name: 'Tất Cả', key: '' },
    { name: 'Lịch Sử / Dã Sử', key: 'lich-su' },
    { name: 'Tâm Lý Xã Hội', key: 'tam-ly' },
    { name: 'Hương Xa', key: 'huong-xa' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text mb-4">
          KHO TÀNG TUỒNG TÍCH XƯA
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-theater-gray)] max-w-3xl mx-auto leading-relaxed">
          Nơi tái hiện những vở cải lương kinh điển đi cùng năm tháng, chứa đựng những câu chuyện lịch sử hào hùng, triết lý gia đình và số phận con người Việt Nam.
        </p>
        <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent mx-auto mt-4" />
      </div>

      {/* Genre Filters (SEO-friendly links) */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {genres.map((g) => {
          const isActive = (genre || '') === g.key;
          const href = g.key ? `/tuong-tich?genre=${g.key}` : '/tuong-tich';
          return (
            <Link
              key={g.key}
              href={href}
              className={`px-5 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[var(--color-theater-bright)] border-[var(--color-theater-gold)] text-[var(--color-theater-cream)] shadow-md'
                  : 'bg-[var(--color-theater-card)] border-white/10 text-[var(--color-theater-gray)]/75 hover:border-[var(--color-theater-gold)]/40 hover:text-white'
              }`}
            >
              {g.name}
            </Link>
          );
        })}
      </div>

      {/* Plays Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plays.map((play) => (
          <div
            key={play.slug}
            className="retro-border retro-card-glow rounded-2xl overflow-hidden flex flex-col justify-between h-[520px]"
          >
            {/* Image Cover */}
            <div className="h-48 relative overflow-hidden bg-neutral-950 border-b border-[var(--color-theater-gold)]/20">
              <img
                src={play.coverUrl}
                alt={play.title}
                className="w-full h-full object-cover opacity-75 hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 text-[10px] sm:text-xs px-2.5 py-1 rounded bg-[var(--color-theater-dark)]/90 border border-[var(--color-theater-gold)] text-[var(--color-theater-gold-light)] font-bold tracking-wider uppercase">
                {play.genre}
              </span>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white hover:text-[var(--color-theater-gold)] transition-colors line-clamp-1">
                    <Link href={`/tuong-tich/${play.slug}`}>{play.title}</Link>
                  </h3>
                  <span className="text-xs text-[var(--color-theater-gold)] font-serif font-bold self-center">
                    Năm {play.year}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-theater-gray)]/60 mb-4 font-semibold">
                  Soạn giả: {play.author}
                </p>
                <p className="text-sm text-[var(--color-theater-gray)]/95 line-clamp-4 leading-relaxed font-light mb-6">
                  {play.summary}
                </p>
              </div>

              {/* Action and detail info */}
              <div className="pt-4 border-t border-[var(--color-theater-gold)]/10 flex justify-between items-center mt-auto">
                <span className="text-[11px] text-[var(--color-theater-gray)]/60">
                  Dùng {play.songsUsed.length} bài bản nhạc
                </span>
                <Link
                  href={`/tuong-tich/${play.slug}`}
                  className="px-4 py-1.5 rounded-full bg-[var(--color-theater-bright)] border border-[var(--color-theater-gold)] text-xs text-[var(--color-theater-cream)] font-bold hover:bg-[var(--color-theater-son)] transition-all"
                >
                  Chi tiết vở diễn &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
