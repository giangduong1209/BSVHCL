import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-theater-gold)]/25 bg-[var(--color-theater-dark)] text-[var(--color-theater-gray)] py-12 overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[var(--color-theater-bright)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-theater-red)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-[var(--color-theater-gold)]/10 pb-8">
          
          {/* Slogan */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-lg font-bold text-[var(--color-theater-gold)] mb-2">
              Châm Ngôn Cải Lương Sưa
            </h3>
            <p className="italic text-sm text-[var(--color-theater-cream)] max-w-xs mx-auto md:mx-0">
              &ldquo;Cải cách hát ca theo tiến bộ<br />
              Lương truyền tuồng tích sánh văn minh.&rdquo;
            </p>
            <p className="text-[11px] text-[var(--color-theater-gray)]/60 mt-1">
              — Khẩu hiệu của gánh hát Tân Thình (1920)
            </p>
          </div>

          {/* Core Info */}
          <div className="text-center">
            <span className="font-serif text-lg font-semibold gold-gradient-text block mb-1">
              HỒN VIỆT TRONG TÍCH ĐIỆU
            </span>
            <p className="text-xs max-w-sm mx-auto">
              Nền tảng bảo tàng số lưu giữ và tôn vinh di sản văn hóa phi vật thể nghệ thuật Đờn ca tài tử và Cải lương Nam Bộ.
            </p>
          </div>

          {/* Quick links */}
          <div className="text-center md:text-right">
            <h3 className="text-sm font-semibold text-[var(--color-theater-gold)] mb-3 uppercase tracking-wider">
              Khám Phá
            </h3>
            <div className="flex justify-center md:justify-end gap-4 text-xs">
              <Link href="/bai-ban" className="hover:text-[var(--color-theater-gold)] transition-colors">Bài Bản Tổ</Link>
              <Link href="/tuong-tich" className="hover:text-[var(--color-theater-gold)] transition-colors">Vở Tuồng Xưa</Link>
              <Link href="/tien-nhan" className="hover:text-[var(--color-theater-gold)] transition-colors">Bậc Tiền Nhân</Link>
              <Link href="/thu-tai-giu-nhip" className="hover:text-[var(--color-theater-gold)] transition-colors">Giữ Nhịp</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[11px] text-[var(--color-theater-gray)]/50">
          <p>
            &copy; {new Date().getFullYear()} Bảo Tàng Số Cải Lương. Xây dựng và thiết kế tôn vinh văn hóa Nam Bộ.
          </p>
          <p className="mt-2 sm:mt-0 flex gap-4">
            <span>Giấy phép Creative Commons</span>
            <span>Bảo tồn số phi lợi nhuận</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
