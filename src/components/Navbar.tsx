'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Trang Chủ', path: '/' },
    { name: 'Bài Bản Tổ', path: '/bai-ban' },
    { name: 'Tuồng Tích Xưa', path: '/tuong-tich' },
    { name: 'Bậc Tiền Nhân', path: '/tien-nhan' },
    { name: 'Giữ Nhịp Vọng Cổ', path: '/thu-tai-giu-nhip' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-theater-gold)]/35 bg-[rgba(18,9,10,0.92)] backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="group flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider gold-gradient-text">
                HỒN VIỆT TRONG TÍCH ĐIỆU
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] text-[var(--color-theater-gray)] uppercase -mt-1 group-hover:text-[var(--color-theater-gold)] transition-colors">
                Bảo Tàng Số Nghệ Thuật Cải Lương
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-sm lg:text-base font-medium transition-all duration-200 relative py-1 hover:text-[var(--color-theater-gold-light)] ${
                    isActive
                      ? 'text-[var(--color-theater-gold)] font-semibold'
                      : 'text-[var(--color-theater-gray)]'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-theater-gold)] to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-[var(--color-theater-gray)] hover:bg-[var(--color-theater-red)] hover:text-white focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Mở menu chính</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-[var(--color-theater-card)] border-b border-[var(--color-theater-gold)]/20 animate-fade-in`}>
        <div className="space-y-1 px-4 py-3 sm:px-6">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2.5 text-base font-medium transition-all ${
                  isActive
                    ? 'bg-[var(--color-theater-red)] text-[var(--color-theater-gold)] border-l-4 border-[var(--color-theater-gold)]'
                    : 'text-[var(--color-theater-gray)] hover:bg-[var(--color-theater-red)]/40 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
