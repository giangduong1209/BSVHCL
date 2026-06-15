import React from 'react';
import prisma from '@/lib/db';
import { mockCharacters } from '@/data/mockData';

async function getCharacters() {
  try {
    const chars = await prisma.character.findMany({
      orderBy: { birthYear: 'asc' },
    });
    if (chars.length > 0) {
      return chars.map((c) => ({
        ...c,
        timelineEvents: JSON.parse(c.timelineData) as { year: number; event: string }[],
      }));
    }
  } catch (error) {
    console.log('Lỗi SQLite trong getCharacters, sử dụng Mock Data làm dự phòng.');
  }

  // Fallback to static mock data
  return mockCharacters;
}

export const revalidate = 0;

export default async function TienNhanPage() {
  const characters = await getCharacters();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text mb-4">
          BIÊN NIÊN SỬ BẬC TIỀN NHÂN
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-theater-gray)] max-w-3xl mx-auto leading-relaxed">
          Tưởng nhớ và vinh danh những người con ưu tú của Nam Bộ đã hiến dâng cả đời mình để khai sáng, viết tuồng và nâng tầm nghệ thuật sân khấu Cải lương Việt Nam.
        </p>
        <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent mx-auto mt-4" />
      </div>

      {/* Main timeline + Profile section */}
      <div className="space-y-24 relative">
        {/* Central Vertical Line on Desktop */}
        <div className="absolute left-[50%] top-10 bottom-10 w-[2px] bg-gradient-to-b from-[var(--color-theater-gold)]/40 via-[var(--color-theater-gold)]/20 to-transparent hidden lg:block" />

        {characters.map((char, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={char.slug}
              id={char.slug}
              className={`flex flex-col lg:flex-row items-center gap-12 scroll-mt-24 relative z-10 ${
                isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              
              {/* Profile Card (Left/Right) */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="retro-border rounded-2xl p-6 sm:p-8 max-w-md w-full bg-[var(--color-theater-card)]/90 shadow-2xl relative overflow-hidden retro-card-glow">
                  {/* Category badge */}
                  <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/40 text-[var(--color-theater-gold)] font-bold">
                    {char.role}
                  </span>

                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6">
                    {/* Picture Frame */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border-2 border-[var(--color-theater-gold)] shrink-0 bg-neutral-900">
                      <img
                        src={char.avatarUrl}
                        alt={char.name}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      />
                    </div>

                    <div className="text-center sm:text-left">
                      <h2 className="font-serif text-xl sm:text-2xl font-black text-white">{char.name}</h2>
                      <p className="text-xs sm:text-sm text-[var(--color-theater-gold-light)] font-serif mt-1 font-semibold">
                        {char.birthYear} – {char.deathYear ? char.deathYear : 'Nay'}
                      </p>
                      <p className="text-xs text-[var(--color-theater-gray)]/50 mt-1 uppercase tracking-widest font-semibold">{char.role}</p>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--color-theater-gray)]/95 leading-relaxed font-light">
                    {char.biography}
                  </p>
                </div>
              </div>

              {/* Central Chronological dot on Desktop */}
              <div className="absolute left-[50%] translate-x-[-50%] w-6 h-6 rounded-full bg-[var(--color-theater-dark)] border-2 border-[var(--color-theater-gold)] shadow-glow hidden lg:flex items-center justify-center z-20">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-theater-bright)]" />
              </div>

              {/* Character Timeline Milestones (Right/Left) */}
              <div className="w-full lg:w-1/2 space-y-4">
                <h3 className="font-serif text-lg font-bold text-[var(--color-theater-gold)] pl-3 border-l-2 border-[var(--color-theater-gold)] mb-4">
                  Cột Mốc Cuộc Đời
                </h3>
                <div className="space-y-4 pl-4 border-l border-white/5 lg:border-l-0 lg:pl-0">
                  {char.timelineEvents.map((evt, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <span className="text-sm font-bold text-[var(--color-theater-gold-light)] font-serif shrink-0 bg-[var(--color-theater-red)]/40 px-2 py-0.5 rounded border border-[var(--color-theater-gold)]/20">
                        {evt.year}
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--color-theater-gray)] leading-relaxed font-light pt-0.5">
                        {evt.event}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
