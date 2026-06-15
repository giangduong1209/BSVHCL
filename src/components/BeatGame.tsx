'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function BeatGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0); // 0 to 15 (16 beats)
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('Sẵn sàng gõ nhịp!');
  const [feedbackColor, setFeedbackColor] = useState('text-[var(--color-theater-gold)]');
  const [combo, setCombo] = useState(0);
  const [bpm, setBpm] = useState(90); // 90 BPM for standard Vọng cổ
  const [speedLevel, setSpeedLevel] = useState<'slow' | 'medium' | 'fast'>('medium');

  const audioContextRef = useRef<AudioContext | null>(null);
  const timerIdRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastBeatTimeRef = useRef<number>(0);
  const nextBeatTimeRef = useRef<number>(0);
  const expectedSongLangTimeRef = useRef<number>(0);

  // Initialize Audio Context on user gesture
  const initAudio = () => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
    }
  };

  // Synthesize regular beat sound (low pitch woodblock)
  const playTickSound = (frequency = 350, decay = 0.08) => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    
    // Resume context if suspended (browser security)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + decay);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decay);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + decay);
  };

  // Synthesize Song Lang sound (authentic high pitch wooden clack)
  const playSongLangSound = () => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Custom frequency glide to mimic wooden resonance
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.6, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };

  // Change speed level helper
  const handleSpeedChange = (level: 'slow' | 'medium' | 'fast') => {
    setSpeedLevel(level);
    if (level === 'slow') setBpm(70);
    else if (level === 'medium') setBpm(90);
    else if (level === 'fast') setBpm(110);
    
    // Restart if currently playing
    if (isPlaying) {
      stopGame();
      setTimeout(() => startGame(), 100);
    }
  };

  // Start the sequencer
  const startGame = () => {
    initAudio();
    setIsPlaying(true);
    setScore(0);
    setCombo(0);
    setFeedback('Hãy chú ý nhịp cuối (Nhịp 16)!');
    setFeedbackColor('text-[var(--color-theater-gold)]');
    
    const intervalMs = (60 / bpm) * 1000;
    let beatCount = 0;
    
    setCurrentBeat(0);
    lastBeatTimeRef.current = performance.now();
    nextBeatTimeRef.current = lastBeatTimeRef.current + intervalMs;
    
    // First beat
    playTickSound(300, 0.06);

    timerIdRef.current = setInterval(() => {
      const now = performance.now();
      beatCount = (beatCount + 1) % 16;
      setCurrentBeat(beatCount);
      lastBeatTimeRef.current = now;
      nextBeatTimeRef.current = now + intervalMs;

      // In Vọng Cổ nhịp 16, song lang typically hits on beat 16 (index 15)
      if (beatCount === 15) {
        // Target beat! Save expected timestamp for accuracy matching
        expectedSongLangTimeRef.current = performance.now();
        // Play song lang automatically as guide
        playSongLangSound();
      } else if (beatCount === 3 || beatCount === 7 || beatCount === 11) {
        // Play secondary guide beat (medium woodblock)
        playTickSound(450, 0.08);
      } else {
        // Regular guide beat (low woodblock)
        playTickSound(300, 0.06);
      }
    }, intervalMs);
  };

  const stopGame = () => {
    if (timerIdRef.current) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }
    setIsPlaying(false);
    setCurrentBeat(0);
  };

  // Key press and button click handler for Beat keeping
  const triggerTap = () => {
    if (!isPlaying) return;
    
    // Play tap feedback sound immediately
    playSongLangSound();

    const now = performance.now();
    
    // Check if the current beat is 15 (which is Beat 16 in the UI)
    if (currentBeat === 15) {
      const diff = Math.abs(now - expectedSongLangTimeRef.current);

      if (diff <= 120) {
        setScore((prev) => prev + 100);
        setCombo((prev) => prev + 1);
        setFeedback('HOÀN HẢO! (Rất đúng nhịp) • +100đ');
        setFeedbackColor('text-emerald-400');
      } else if (diff <= 250) {
        setScore((prev) => prev + 50);
        setCombo((prev) => prev + 1);
        setFeedback('CHÍNH XÁC! (Hơi lệch nhẹ) • +50đ');
        setFeedbackColor('text-yellow-400');
      } else {
        setCombo(0);
        setFeedback('LỆCH NHỊP! (Quá trễ hoặc quá sớm) • 0đ');
        setFeedbackColor('text-red-500');
      }
    } else {
      // Tap on incorrect beats
      setCombo(0);
      setFeedback('GÕ SAI NHỊP! (Chỉ gõ ở Nhịp 16) • 0đ');
      setFeedbackColor('text-red-400');
    }
  };

  // Listen to Spacebar key presses
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault(); // Stop page scrolling
        triggerTap();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timerIdRef.current) clearInterval(timerIdRef.current);
    };
  }, [isPlaying, currentBeat, bpm]);

  return (
    <div className="retro-border rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-[var(--color-theater-card)] to-[#150a0b] shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
      
      {/* Game Header info */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 border-b border-[var(--color-theater-gold)]/20 pb-6 mb-8">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[var(--color-theater-gold)] text-center sm:text-left">
            Phòng Gõ Nhịp Vọng Cổ
          </h2>
          <p className="text-xs text-[var(--color-theater-gray)]/60 text-center sm:text-left mt-1">
            Cách chơi: Nhấn phím cách <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-[10px] uppercase font-bold text-white">Spacebar</kbd> hoặc nút gõ đúng vào Nhịp 16.
          </p>
        </div>

        {/* Speed selectors */}
        <div className="flex bg-[var(--color-theater-dark)] border border-white/5 p-1 rounded-xl">
          {(['slow', 'medium', 'fast'] as const).map((level) => (
            <button
              key={level}
              onClick={() => handleSpeedChange(level)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition-all ${
                speedLevel === level
                  ? 'bg-[var(--color-theater-bright)] border border-[var(--color-theater-gold)]/40 text-[var(--color-theater-cream)]'
                  : 'text-[var(--color-theater-gray)]/60 hover:text-white'
              }`}
            >
              {level === 'slow' ? 'Chậm' : level === 'medium' ? 'Vừa' : 'Nhanh'}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Metronome Display */}
      <div className="space-y-8">
        {/* Score/Combo Panel */}
        <div className="grid grid-cols-2 gap-4 text-center max-w-sm mx-auto">
          <div className="bg-[var(--color-theater-dark)]/90 border border-[var(--color-theater-gold)]/10 rounded-2xl p-3">
            <span className="text-[10px] text-[var(--color-theater-gray)]/50 block font-bold uppercase tracking-wider">Điểm Số</span>
            <span className="text-2xl font-bold font-serif text-[var(--color-theater-gold)]">{score}</span>
          </div>
          <div className="bg-[var(--color-theater-dark)]/90 border border-[var(--color-theater-gold)]/10 rounded-2xl p-3">
            <span className="text-[10px] text-[var(--color-theater-gray)]/50 block font-bold uppercase tracking-wider">Chuỗi Trúng</span>
            <span className="text-2xl font-bold font-serif text-white">{combo}</span>
          </div>
        </div>

        {/* 16 Grid Beats */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 max-w-3xl mx-auto">
          {Array.from({ length: 16 }).map((_, idx) => {
            const beatNumber = idx + 1;
            const isTargetBeat = beatNumber === 16;
            const isGuideBeat = beatNumber === 4 || beatNumber === 8 || beatNumber === 12;
            const isCurrent = isPlaying && currentBeat === idx;

            return (
              <div
                key={idx}
                className={`h-16 flex flex-col items-center justify-center rounded-xl border transition-all duration-150 ${
                  isCurrent
                    ? 'bg-[var(--color-theater-bright)] border-[var(--color-theater-gold-light)] scale-105 shadow-[0_0_15px_rgba(212,175,55,0.4)] text-white'
                    : isTargetBeat
                    ? 'bg-[var(--color-theater-red)]/50 border-[var(--color-theater-gold)]/50 text-[var(--color-theater-gold)] font-bold'
                    : isGuideBeat
                    ? 'bg-[var(--color-theater-dark)] border-neutral-700 text-[var(--color-theater-gray)]/90 font-medium'
                    : 'bg-[var(--color-theater-dark)]/50 border-white/5 text-[var(--color-theater-gray)]/40'
                }`}
              >
                <span className="text-sm font-semibold">{beatNumber}</span>
                <span className="text-[8px] uppercase tracking-tighter mt-1">
                  {isTargetBeat ? 'SONG LANG' : isGuideBeat ? 'Nhịp gõ' : ''}
                </span>
              </div>
            );
          })}
        </div>

        {/* Visual feedback box */}
        <div className="h-14 flex items-center justify-center text-center">
          <p className={`text-base sm:text-lg font-bold tracking-wide transition-all ${feedbackColor}`}>
            {feedback}
          </p>
        </div>

        {/* Control Button Grid */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 items-center pt-4">
          {/* Start/Stop Button */}
          <button
            onClick={isPlaying ? stopGame : startGame}
            className={`px-8 py-3 rounded-full font-bold uppercase text-sm tracking-wider border cursor-pointer shadow-lg transition-all w-48 ${
              isPlaying
                ? 'bg-neutral-800 border-neutral-700 hover:bg-neutral-700 text-white'
                : 'bg-[var(--color-theater-bright)] border-[var(--color-theater-gold)] hover:bg-[var(--color-theater-son)] text-[var(--color-theater-cream)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
            }`}
          >
            {isPlaying ? 'Dừng chơi' : 'Bắt đầu phát đờn'}
          </button>

          {/* Song Lang Click Button */}
          <button
            onClick={triggerTap}
            disabled={!isPlaying}
            className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center shadow-2xl transition-all select-none cursor-pointer ${
              isPlaying
                ? 'bg-[var(--color-theater-gold)] border-[var(--color-theater-gold-light)] hover:scale-95 text-[var(--color-theater-dark)] active:bg-[var(--color-theater-bright)] active:text-white active:border-white shadow-[0_0_25px_rgba(212,175,55,0.3)]'
                : 'bg-neutral-800/40 border-neutral-700 text-neutral-600 cursor-not-allowed'
            }`}
          >
            <span className="text-xl">🥁</span>
            <span className="text-xs font-black uppercase tracking-wider mt-1">Gõ Nhịp</span>
            <span className="text-[8px] opacity-75 mt-0.5">(Phím cách)</span>
          </button>
        </div>

      </div>

    </div>
  );
}
