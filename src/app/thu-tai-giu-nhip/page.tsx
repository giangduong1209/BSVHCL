import React from 'react';
import BeatGame from '@/components/BeatGame';

export default function ThuTaiGiuNhipPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text mb-4">
          THỬ TÀI GIỮ NHỊP VỌNG CỔ
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-theater-gray)] max-w-3xl mx-auto leading-relaxed">
          Tập gõ nhịp Song lang giữ phách đờn Vọng Cổ Nam Bộ. Tìm hiểu nghệ thuật điều phối nhịp điệu độc đáo của cải lương xưa.
        </p>
        <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent mx-auto mt-4" />
      </div>

      {/* Main Game Component Grid */}
      <div className="space-y-12">
        <BeatGame />

        {/* Theoretical explanation cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          
          <div className="bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/10 rounded-2xl p-6">
            <h3 className="font-serif text-lg font-bold text-[var(--color-theater-gold)] mb-3 border-b border-white/5 pb-2">
              Nhịp Điệu Vọng Cổ Là Gì?
            </h3>
            <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed font-light">
              Trong âm nhạc cải lương Nam Bộ, nhịp (tempo/measure) là thước đo cốt lõi. Khởi đầu từ bản Dạ Cổ Hoài Lang (nhịp 2) của nhạc sư Cao Văn Lầu năm 1919, các nghệ nhân qua nhiều thế hệ đã mở rộng kết cấu lên nhịp 4, nhịp 8, nhịp 16 rồi nhịp 32 dãn nhịp chậm rãi. <br />
              <strong className="text-[var(--color-theater-cream)]">Nhịp 16</strong> có chu kỳ nhịp dài 16 phách đờn, trong đó tiếng gõ của Song lang sẽ luôn nằm ở phách cuối cùng (phách 16) để giữ cho cả dàn nhạc hòa tấu không bị lạc điệu.
            </p>
          </div>

          <div className="bg-[var(--color-theater-card)] border border-[var(--color-theater-gold)]/10 rounded-2xl p-6">
            <h3 className="font-serif text-lg font-bold text-[var(--color-theater-gold)] mb-3 border-b border-white/5 pb-2">
              Ý Nghĩa Của Song Lang
            </h3>
            <p className="text-sm text-[var(--color-theater-gray)] leading-relaxed font-light">
              <strong className="text-[var(--color-theater-cream)]">Song lang</strong> (hay Song lánh) là nhạc cụ gõ bằng gỗ, có gắn cần gõ hình cung bằng lá thép đàn hồi. Song lang giữ vai trò tối quan trọng trong việc định tốc độ và báo hiệu liên kết phách trong dàn nhạc cải lương.<br />
              Tiếng gõ Song lang vang lên thanh giòn, dứt khoát như lời khẳng định bản lĩnh giữ nhịp của người nhạc trưởng. Người xưa có câu, nghệ sĩ ca hay đờn giỏi mà lỗi nhịp Song lang thì coi như hỏng cả vở diễn.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
