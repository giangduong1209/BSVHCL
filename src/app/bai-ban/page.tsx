import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';
import { mockSongs } from '@/data/mockData';

async function getSongs() {
  try {
    const songs = await prisma.song.findMany({
      orderBy: { title: 'asc' },
    });
    if (songs.length > 0) {
      // Map Prisma database results back to the frontend shape
      return songs.map((s) => ({
        ...s,
        instruments: s.instruments.split(', '),
      }));
    }
    return mockSongs;
  } catch (error) {
    console.log('Lỗi kết nối SQLite, chuyển sang dùng Mock Data tĩnh làm dự phòng.');
    return mockSongs;
  }
}

export const revalidate = 0; // Đảm bảo luôn tải dữ liệu mới nhất

export default async function BaiBanPage() {
  const songs = await getSongs();

  // Phân loại bài bản
  const categories = [
    { name: '3 Nam', desc: 'Điệu nhạc mang tính chất trang nghiêm, thanh thoát hoặc bi tráng oai hùng.', filter: 'Nam' },
    { name: '6 Bắc', desc: 'Điệu nhạc tươi vui, rộn rã, mang sắc thái sáng sủa hân hoan.', filter: 'Bắc' },
    { name: '4 Oán', desc: 'Điệu nhạc buồn thương cay đắng, ai oán và chất chứa u uất sâu thẳm.', filter: 'Oán' },
    { name: '7 Ngự', desc: 'Điệu nhạc sang trọng, nghiêm trang, mang phong cách nhạc cung đình cổ.', filter: 'Ngự' },
    { name: 'Vọng Cổ & Lý', desc: 'Linh hồn của Cải lương và các điệu hát dân dã mộc mạc Nam Bộ.', filter: ['Vọng cổ', 'Lý'] },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text mb-4">
          HỆ THỐNG BÀI BẢN TỔ & ĐIỆU LÝ
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-theater-gray)] max-w-3xl mx-auto leading-relaxed">
          Âm nhạc cải lương được xây dựng trên nền tảng 20 Bài Bản Tổ cốt lõi của nhạc tài tử Nam Bộ cùng các điệu Vọng Cổ và hàng trăm làn điệu Lý mộc mạc quê hương.
        </p>
        <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent mx-auto mt-4" />
      </div>

      {/* Categories sections */}
      <div className="space-y-16">
        {categories.map((cat) => {
          // Lọc các bài hát thuộc nhóm này
          const filteredSongs = songs.filter((song) => {
            if (Array.isArray(cat.filter)) {
              return cat.filter.includes(song.category);
            }
            return song.category === cat.filter;
          });

          return (
            <div key={cat.name} className="border-b border-[var(--color-theater-gold)]/10 pb-12 last:border-0 last:pb-0">
              <div className="mb-8">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-theater-gold)] flex items-center gap-3">
                  <span className="inline-block w-2.5 h-6 bg-[var(--color-theater-bright)] border border-[var(--color-theater-gold)]/50 rounded-sm" />
                  {cat.name}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--color-theater-gray)]/85 mt-1">{cat.desc}</p>
              </div>

              {/* Grid cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSongs.map((song) => (
                  <div
                    key={song.slug}
                    className="retro-border retro-card-glow rounded-xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-white hover:text-[var(--color-theater-gold)] transition-colors">
                          <Link href={`/bai-ban/${song.slug}`}>{song.title}</Link>
                        </h3>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/30 text-[var(--color-theater-gold-light)] font-medium">
                          {song.category}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--color-theater-gray)]/60 mb-2 font-medium">
                        Cấu trúc: {song.rhythmStructure}
                      </p>
                      <p className="text-sm text-[var(--color-theater-gray)]/90 line-clamp-3 mb-6 leading-relaxed">
                        {song.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-[var(--color-theater-gold)]/10">
                      <div className="flex gap-1">
                        {song.instruments.slice(0, 2).map((inst: string, idx: number) => (
                          <span
                            key={idx}
                            className="text-[10px] bg-[var(--color-theater-dark)] border border-white/5 px-1.5 py-0.5 rounded text-[var(--color-theater-gray)]/75"
                          >
                            {inst}
                          </span>
                        ))}
                        {song.instruments.length > 2 && (
                          <span className="text-[10px] text-[var(--color-theater-gray)]/50 self-center">
                            +{song.instruments.length - 2}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/bai-ban/${song.slug}`}
                        className="text-xs font-semibold text-[var(--color-theater-gold)] hover:text-white transition-colors"
                      >
                        Chi tiết & đờn ca &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
