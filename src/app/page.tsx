'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface SearchSong {
  id?: string;
  title: string;
  slug: string;
  category: string;
}

interface SearchPlay {
  id?: string;
  title: string;
  slug: string;
  author: string;
}

interface SearchCharacter {
  id?: string;
  name: string;
  slug: string;
  role: string;
}

interface SearchResults {
  songs: SearchSong[];
  plays: SearchPlay[];
  characters: SearchCharacter[];
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResults>({ songs: [], plays: [], characters: [] });
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Debounced search logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults({ songs: [], plays: [], characters: [] });
      setShowDropdown(false);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setResults(data);
        setShowDropdown(true);
      } catch (err) {
        console.error('Lỗi khi tìm kiếm:', err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const hasResults = results.songs.length > 0 || results.plays.length > 0 || results.characters.length > 0;

  return (
    <div className="relative pb-20">
      {/* Hero Section (Velvet Curtain backdrop) */}
      <section className="velvet-curtain py-20 md:py-28 text-center border-b border-[var(--color-theater-gold)]/40 shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-block px-3 py-1 mb-4 border border-[var(--color-theater-gold)]/50 rounded-full bg-[var(--color-theater-dark)]/80 text-xs tracking-widest text-[var(--color-theater-gold)] uppercase">
            Bảo tàng số phi lợi nhuận
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-black tracking-wide text-white mb-6">
            HỒN VIỆT TRONG <span className="gold-gradient-text">TÍCH ĐIỆU</span>
          </h1>
          <p className="text-base sm:text-xl text-[var(--color-theater-gray)] font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Nơi thời gian lắng đọng qua tiếng đờn ca tài tử thăng hoa thành điệu cải lương mộc mạc, tôn vinh và gìn giữ văn hóa Nam Bộ trường tồn.
          </p>

          {/* Search Bar Container */}
          <div className="relative max-w-2xl mx-auto">
            <div className="flex items-center bg-[var(--color-theater-dark)]/90 rounded-full border-2 border-[var(--color-theater-gold)] px-5 py-3 shadow-[0_0_20px_rgba(212,175,55,0.25)] focus-within:border-[var(--color-theater-gold-light)] focus-within:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all">
              <svg className="h-6 w-6 text-[var(--color-theater-gold)] mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Tìm điệu lý, bài bản tổ, vở tuồng cổ, tên nghệ sĩ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowDropdown(true)}
                className="w-full bg-transparent text-[var(--color-theater-cream)] focus:outline-none placeholder-[var(--color-theater-gray)]/50 text-sm sm:text-base"
              />
              {loading && (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--color-theater-gold)] border-t-transparent" />
              )}
            </div>

            {/* Smart Search Results Dropdown */}
            {showDropdown && searchQuery.trim() !== '' && (
              <div className="absolute left-0 right-0 mt-3 bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/40 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.8)] text-left z-30 max-h-[450px] overflow-y-auto p-4 sm:p-6 backdrop-blur-md">
                <div className="flex justify-between items-center border-b border-[var(--color-theater-gold)]/20 pb-2 mb-4">
                  <span className="text-xs text-[var(--color-theater-gold)] font-semibold uppercase tracking-wider">Kết quả tìm kiếm</span>
                  <button
                    onClick={() => setShowDropdown(false)}
                    className="text-xs text-[var(--color-theater-gray)] hover:text-white"
                  >
                    Đóng [X]
                  </button>
                </div>

                {!hasResults && !loading ? (
                  <div className="text-center py-6 text-sm text-[var(--color-theater-gray)]/75">
                    Không tìm thấy kết quả nào cho &ldquo;{searchQuery}&rdquo;. Thử tìm kiếm khác.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Songs */}
                    {results.songs.length > 0 && (
                      <div>
                        <h4 className="text-xs text-[var(--color-theater-gold-light)] font-bold uppercase tracking-widest mb-1.5 border-l-2 border-[var(--color-theater-gold)] pl-2">Bài Bản & Điệu Lý</h4>
                        <div className="grid gap-1.5 pl-3">
                          {results.songs.map((song) => (
                            <Link
                              key={song.id || song.slug}
                              href={`/bai-ban/${song.slug}`}
                              className="text-sm text-[var(--color-theater-cream)] hover:text-[var(--color-theater-gold)] transition-colors py-0.5 flex justify-between"
                            >
                              <span>{song.title}</span>
                              <span className="text-xs text-[var(--color-theater-gray)]/50 italic">{song.category}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Plays */}
                    {results.plays.length > 0 && (
                      <div className="pt-2 border-t border-[var(--color-theater-gold)]/15">
                        <h4 className="text-xs text-[var(--color-theater-gold-light)] font-bold uppercase tracking-widest mb-1.5 border-l-2 border-[var(--color-theater-gold)] pl-2">Vở Tuồng Cổ</h4>
                        <div className="grid gap-1.5 pl-3">
                          {results.plays.map((play) => (
                            <Link
                              key={play.id || play.slug}
                              href={`/tuong-tich/${play.slug}`}
                              className="text-sm text-[var(--color-theater-cream)] hover:text-[var(--color-theater-gold)] transition-colors py-0.5 flex justify-between"
                            >
                              <span>{play.title}</span>
                              <span className="text-xs text-[var(--color-theater-gray)]/50 italic">Soạn giả {play.author}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Characters */}
                    {results.characters.length > 0 && (
                      <div className="pt-2 border-t border-[var(--color-theater-gold)]/15">
                        <h4 className="text-xs text-[var(--color-theater-gold-light)] font-bold uppercase tracking-widest mb-1.5 border-l-2 border-[var(--color-theater-gold)] pl-2">Bậc Tiền Nhân</h4>
                        <div className="grid gap-1.5 pl-3">
                          {results.characters.map((char) => (
                            <Link
                              key={char.id || char.slug}
                              href={`/tien-nhan#${char.slug}`}
                              className="text-sm text-[var(--color-theater-cream)] hover:text-[var(--color-theater-gold)] transition-colors py-0.5 flex justify-between"
                            >
                              <span>{char.name}</span>
                              <span className="text-xs text-[var(--color-theater-gray)]/50 italic">{char.role}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Features Grid (4 Phân Hệ) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-theater-gold)]">
            BỐN TRỤ CỘT BẢO TỒN SỐ
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="retro-border retro-card-glow rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/40 flex items-center justify-center mb-5">
                <svg className="h-6 w-6 text-[var(--color-theater-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">Bài Bản Tổ Cổ Nhạc</h3>
              <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed mb-6">
                Tìm hiểu 20 Bản Tổ kinh điển phân mục Nam, Bắc, Oán, Ngự cùng nhạc khí độc tấu (Tranh, Kìm, Guitar phím lõm) và lời ca cổ xưa mẫu mực.
              </p>
            </div>
            <Link href="/bai-ban" className="inline-flex items-center text-sm font-semibold text-[var(--color-theater-gold)] hover:text-white transition-colors">
              Khám phá nhạc điệu &rarr;
            </Link>
          </div>

          {/* Card 2 */}
          <div className="retro-border retro-card-glow rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/40 flex items-center justify-center mb-5">
                <svg className="h-6 w-6 text-[var(--color-theater-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">Kho Tàng Tuồng Cổ</h3>
              <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed mb-6">
                Lưu trữ các vở tuồng kinh điển theo bộ lọc: Lịch sử, Xã hội, Hương xa. Tóm tắt cốt truyện, nhạc khúc sử dụng và liên kết tư liệu xem lại.
              </p>
            </div>
            <Link href="/tuong-tich" className="inline-flex items-center text-sm font-semibold text-[var(--color-theater-gold)] hover:text-white transition-colors">
              Xem tuồng xưa &rarr;
            </Link>
          </div>

          {/* Card 3 */}
          <div className="retro-border retro-card-glow rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/40 flex items-center justify-center mb-5">
                <svg className="h-6 w-6 text-[var(--color-theater-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">Biên Niên Sử Nghệ Sĩ</h3>
              <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed mb-6">
                Hành trình thời gian về cuộc đời và sự nghiệp các Bậc tiền nhân sáng lập, Soạn giả vàng và các Danh ca lừng lẫy của nền Cải lương Việt Nam.
              </p>
            </div>
            <Link href="/tien-nhan" className="inline-flex items-center text-sm font-semibold text-[var(--color-theater-gold)] hover:text-white transition-colors">
              Xem biên niên sử &rarr;
            </Link>
          </div>

          {/* Card 4 */}
          <div className="retro-border retro-card-glow rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-[var(--color-theater-red)] border border-[var(--color-theater-gold)]/40 flex items-center justify-center mb-5">
                <svg className="h-6 w-6 text-[var(--color-theater-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">Giữ Nhịp Vọng Cổ</h3>
              <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed mb-6">
                Tròng chơi gõ nhịp Song lang tương tác thực tế ảo. Luyện giữ đúng nhịp phách 16 và 32 theo điệu đờn Vọng Cổ mẫu mực trên nền Web Audio API.
              </p>
            </div>
            <Link href="/thu-tai-giu-nhip" className="inline-flex items-center text-sm font-semibold text-[var(--color-theater-gold)] hover:text-white transition-colors">
              Thử tài gõ nhịp &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Decorative Cultural Section */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 mt-20 md:mt-32">
        <div className="bg-gradient-to-br from-[var(--color-theater-card)] to-[#150a0b] rounded-3xl border border-[var(--color-theater-gold)]/25 p-8 md:p-12 relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-theater-bright)]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-theater-gold)] mb-6">
              Bạn Cần Khởi Tạo Dữ Liệu?
            </h3>
            <p className="text-sm sm:text-base text-[var(--color-theater-gray)] leading-relaxed mb-8">
              Để trải nghiệm đầy đủ các tính năng tìm kiếm, danh mục, và thông tin vở tuồng từ cơ sở dữ liệu SQLite, vui lòng nhấp vào nút dưới đây để kích hoạt nạp bộ dữ liệu mẫu (20 bài bản tổ, tuồng tích cổ và danh ca tiền nhân).
            </p>
            <button
              onClick={async () => {
                try {
                  const res = await fetch('/api/database-init');
                  const data = await res.json();
                  if (data.success) {
                    alert('Nạp dữ liệu thành công! Bài bản: ' + data.counts.songs + ', Vở tuồng: ' + data.counts.plays + ', Nghệ sĩ: ' + data.counts.characters);
                    window.location.reload();
                  } else {
                    alert('Lỗi nạp dữ liệu: ' + data.error);
                  }
                } catch (err) {
                  alert('Không kết nối được API: ' + err);
                }
              }}
              className="px-8 py-3 rounded-full bg-[var(--color-theater-bright)] hover:bg-[var(--color-theater-son)] text-[var(--color-theater-cream)] border border-[var(--color-theater-gold)] font-semibold shadow-[0_4px_15px_rgba(139,30,43,0.4)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer"
            >
              Nạp dữ liệu mẫu vào SQLite
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
