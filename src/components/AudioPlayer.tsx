'use client';

import React, { useState, useRef, useEffect } from 'react';

interface AudioPlayerProps {
  title: string;
  instrumentalUrl: string;
  vocalUrl?: string;
  lyrics: string;
  instruments: string[];
}

export default function AudioPlayer({
  title,
  instrumentalUrl,
  vocalUrl,
  lyrics,
  instruments,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState<'instrumental' | 'vocal'>('instrumental');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentAudioUrl = activeTrack === 'vocal' && vocalUrl ? vocalUrl : instrumentalUrl;

  useEffect(() => {
    // Stop playing when switching tracks to reload audio properly
    const wasPlaying = isPlaying;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (wasPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          setIsPlaying(false);
        });
      }
    }
  }, [activeTrack]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error('Không thể phát âm thanh:', err);
        });
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration);
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const newTime = parseFloat(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="retro-border rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[var(--color-theater-card)] to-[#150a0b] shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
      
      {/* HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={currentAudioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleAudioEnded}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Gramophone Disc Animation */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative">
            {/* Outer vinyl disc */}
            <div
              className={`w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-neutral-900 border-4 border-neutral-800 flex items-center justify-center shadow-2xl relative overflow-hidden ${
                isPlaying ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '6s', animationTimingFunction: 'linear' }}
            >
              {/* Vinyl grooves */}
              <div className="absolute inset-2 border border-neutral-800/40 rounded-full" />
              <div className="absolute inset-6 border border-neutral-800/40 rounded-full" />
              <div className="absolute inset-10 border border-neutral-800/40 rounded-full" />
              <div className="absolute inset-14 border border-neutral-800/40 rounded-full" />
              <div className="absolute inset-18 border border-neutral-800/40 rounded-full" />

              {/* Gold Center Label */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-theater-gold)] border-2 border-[var(--color-theater-card)] flex items-center justify-center text-center p-1 relative z-10">
                <span className="font-serif text-[8px] sm:text-[10px] font-bold text-[var(--color-theater-dark)] leading-tight">
                  HỒN VIỆT
                </span>
              </div>
            </div>

            {/* Tonearm needle */}
            <div
              className={`absolute top-0 right-[-10px] w-16 h-28 origin-top-right transition-transform duration-500 ease-in-out pointer-events-none ${
                isPlaying ? 'rotate-12' : 'rotate-0'
              }`}
            >
              {/* Arm needle SVG representation */}
              <svg className="w-full h-full text-[var(--color-theater-gold-light)] drop-shadow-lg" fill="none" viewBox="0 0 100 200">
                <path d="M90,10 L30,40 L45,150 L35,170" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <rect x="25" y="165" width="20" height="15" rx="2" fill="currentColor" />
              </svg>
            </div>
          </div>

          <h3 className="font-serif text-lg font-bold text-[var(--color-theater-gold)] mt-6 text-center">
            {title}
          </h3>
          <p className="text-xs text-[var(--color-theater-gray)]/60 mt-1">Đang phát tiếng đờn cổ truyền</p>
        </div>

        {/* Player Controls & Track Selection */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full">
          <div>
            {/* Track Selector Buttons */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTrack('instrumental')}
                className={`flex-1 py-2 px-3 rounded-lg border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTrack === 'instrumental'
                    ? 'bg-[var(--color-theater-bright)] border-[var(--color-theater-gold)] text-[var(--color-theater-cream)] shadow-md'
                    : 'bg-[var(--color-theater-dark)] border-white/10 text-[var(--color-theater-gray)]/65 hover:text-white'
                }`}
              >
                Tiếng Đờn Mẫu
              </button>
              {vocalUrl && (
                <button
                  onClick={() => setActiveTrack('vocal')}
                  className={`flex-1 py-2 px-3 rounded-lg border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTrack === 'vocal'
                      ? 'bg-[var(--color-theater-bright)] border-[var(--color-theater-gold)] text-[var(--color-theater-cream)] shadow-md'
                      : 'bg-[var(--color-theater-dark)] border-white/10 text-[var(--color-theater-gray)]/65 hover:text-white'
                  }`}
                >
                  Lời Ca Điệu Mẫu
                </button>
              )}
            </div>

            {/* Instrument list */}
            <div className="mb-6">
              <span className="text-xs text-[var(--color-theater-gold)] font-bold uppercase tracking-wider block mb-2">Nhạc Cụ Hòa Tấu:</span>
              <div className="flex flex-wrap gap-2">
                {instruments.map((inst, index) => (
                  <span
                    key={index}
                    className="text-xs bg-[var(--color-theater-red)]/50 border border-[var(--color-theater-gold)]/20 px-2.5 py-1 rounded-md text-[var(--color-theater-cream)]"
                  >
                    🎻 {inst}
                  </span>
                ))}
              </div>
            </div>

            {/* Lyrics Card */}
            <div className="bg-[var(--color-theater-dark)] border border-[var(--color-theater-gold)]/10 rounded-xl p-4 max-h-[160px] overflow-y-auto mb-6 text-center">
              <p className="text-xs text-[var(--color-theater-gold-light)] font-bold uppercase tracking-widest border-b border-white/5 pb-2.5 mb-2.5">Lời Ca Tương Ứng</p>
              <p className="text-sm text-[var(--color-theater-cream)] whitespace-pre-line leading-relaxed italic">
                {lyrics}
              </p>
            </div>
          </div>

          {/* Timeline & Slider */}
          <div>
            <div className="flex items-center justify-between text-xs text-[var(--color-theater-gray)]/80 mb-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[var(--color-theater-gold)]"
            />

            {/* Play Button */}
            <div className="flex justify-center mt-6">
              <button
                onClick={togglePlay}
                className="w-16 h-16 rounded-full bg-[var(--color-theater-bright)] border-2 border-[var(--color-theater-gold)] hover:bg-[var(--color-theater-son)] flex items-center justify-center shadow-lg hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all cursor-pointer text-white"
              >
                {isPlaying ? (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6 translate-x-[2px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
      
    </div>
  );
}
