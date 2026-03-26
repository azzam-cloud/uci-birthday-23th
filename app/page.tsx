'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Quicksand } from 'next/font/google';

const quicksand = Quicksand({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });

const WHATSAPP_NUMBER = '6285731910549';
const WHATSAPP_MESSAGE = encodeURIComponent('Iyaa aku udah liat webnya... lucu banget 🥺');

type SlideLayout = 'center' | 'split' | 'stack' | 'polaroid' | 'full' | 'wish';

type Slide = {
  lines: string[];
  cta?: boolean;
  final?: boolean;
  image?: string;
  dense?: boolean;
  layout: SlideLayout;
  theme: {
    bg: string;
    accent: string;
    mood: string;
  };
};

type Track = { label: string; src: string };

const photoSrc = (name: string) => encodeURI(`/photos/${name}`);

const confettiPieces = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: `${6 + i * 4}%`,
  delay: `${(i % 8) * 0.12}s`,
  rot: `${(i % 7) * 10 - 30}deg`,
}));

const sparkles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: `${10 + i * 6}%`,
  delay: `${(i % 7) * 0.15}s`,
}));

const smokePuffs = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x: `${40 + i * 6}%`,
  delay: `${i * 0.2}s`,
}));

export default function Page() {
  const slides = useMemo<Slide[]>(
    () => [
      {
        lines: ['Hey you 👀', 'iya ini telat, I know...', 'but just open this dulu ya'],
        image: photoSrc('a rose for you 🌹.webp'),
        layout: 'polaroid',
        theme: {
          bg: 'linear-gradient(160deg, #F5FAF2 0%, #E1EFE0 100%)',
          accent: '#86B28D',
          mood: 'sparkle',
        },
      },
      {
        lines: ['I kinda messed up 😅', 'I forgot your birthday on March 17...', 'and yes, that is 100% my fault'],
        image: photoSrc('foto kucing bucin.jpg'),
        layout: 'split',
        theme: {
          bg: 'linear-gradient(160deg, #EFF7F1 0%, #DCE9DB 100%)',
          accent: '#7DA07A',
          mood: 'ripple',
        },
      },
      {
        lines: ['I even thought I already said it...', "turns out... I didn't 😭", 'yeah, not my proudest moment'],
        image: photoSrc('download (1).webp'),
        layout: 'stack',
        theme: {
          bg: 'linear-gradient(160deg, #F3F9F2 0%, #DDEBDD 100%)',
          accent: '#90B48E',
          mood: 'hearts',
        },
      },
      {
        lines: ['But still...', 'you deserve a proper one', 'even if it is late'],
        image: photoSrc('download (6).jpg'),
        layout: 'full',
        theme: {
          bg: 'linear-gradient(160deg, #F7FBF5 0%, #DCEAD6 100%)',
          accent: '#7F9E7A',
          mood: 'petals',
        },
      },
      {
        lines: [
          'Happy Birthday 🎉',
          'I know this is late… like very late 😅',
          'but I still really want to say this properly.',
          'Aku bener-bener minta maaf karena kelewatan hari penting kamu.',
          'Harusnya aku ga sampai lupa hal kayak gitu, apalagi itu tentang kamu.',
          'But still…',
          'I’m really grateful to have you.',
          'Makasih udah selalu jadi kamu,',
          'dengan semua hal kecil yang mungkin kamu ga sadar,',
          'tapi berarti banget buat aku.',
          'I might mess up sometimes (like this one… yeah, pretty bad 😭)',
          'but that doesn’t change how much I care about you.',
          'Semoga di umur kamu sekarang,',
          'kamu bisa lebih bahagia, lebih tenang,',
          'dan dapet banyak hal baik yang kamu pantas dapet.',
          'And I still want to celebrate you,',
          'even if I’m a bit late.',
          'Because you deserve that.',
        ],
        image: photoSrc('download (2).webp'),
        layout: 'center',
        dense: true,
        theme: {
          bg: 'linear-gradient(160deg, #F1F7EE 0%, #D7E8D6 100%)',
          accent: '#78A573',
          mood: 'glow',
        },
      },
      {
        lines: [
          'Make a wish dulu ya ✨',
          'Serius ya, tutup mata bentar…',
          'bayangin semua hal baik buat kamu.',
          'Kalau udah, baru tiup lilinnya.',
        ],
        layout: 'wish',
        theme: {
          bg: 'linear-gradient(160deg, #F4FBF0 0%, #D8EAD4 100%)',
          accent: '#6F9E74',
          mood: 'bokeh',
        },
      },
      {
        lines: ["I'll make it up to you, I promise", 'starting with this...'],
        image: photoSrc('WhatsApp Image 2026-03-26 at 21.18.20.jpeg'),
        layout: 'split',
        cta: true,
        theme: {
          bg: 'linear-gradient(160deg, #F6FBF1 0%, #D8E8D2 100%)',
          accent: '#6D946A',
          mood: 'sparkle',
        },
      },
      {
        lines: ['Now come here', 'let me celebrate you properly', 'call aku ya ❤️'],
        image: photoSrc('download (7).jpg'),
        layout: 'polaroid',
        final: true,
        theme: {
          bg: 'linear-gradient(160deg, #F0F7ED 0%, #D1E4CE 100%)',
          accent: '#6A8C69',
          mood: 'stars',
        },
      },
    ],
    []
  );

  const tracks = useMemo<Track[]>(
    () => [
      { label: 'gemas', src: '/music/ini-gemas-si.mp3' },
      { label: 'kamu banget', src: '/music/ini-kamu-banget.mp3' },
      { label: 'si lucu', src: '/music/ini-si-lucu.mp3' },
    ],
    []
  );

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);
  const [candlesOut, setCandlesOut] = useState(false);
  const [wishBurst, setWishBurst] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setSlideIndex((current) => (current + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setSlideIndex((current) => (current - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().then(() => setIsPlaying(true));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    setCandlesOut(false);
    setWishBurst(false);
    setLetterOpen(false);
  }, [slideIndex]);

  const active = slides[slideIndex];
  const isLetterSlide = slideIndex === 4;

  const slideBody = (
    <div key={slideIndex} className="animate-slideUp">
      <div className={active.dense ? 'space-y-3 leading-relaxed' : 'space-y-5 leading-relaxed'}>
        {active.lines.map((line, i) => (
          <p
            key={`${slideIndex}-${i}`}
            className={
              i === 0
                ? `font-semibold text-[#1C271B] drop-shadow-[0_8px_18px_rgba(17,26,17,0.2)] ${
                    active.dense ? 'text-2xl' : 'text-3xl'
                  }`
                : `font-medium text-[#355035] ${active.dense ? 'text-sm' : 'text-base'}`
            }
          >
            {line}
          </p>
        ))}
      </div>

      {active.cta ? (
        <div className="pt-6">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goNext();
            }}
            className="w-full rounded-full bg-[#7AA97A] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(67,94,62,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6D986D]"
          >
            Click me
          </button>
        </div>
      ) : null}
    </div>
  );

  return (
    <main
      className={`${quicksand.className} relative min-h-screen overflow-hidden text-[#1F2A1F]`}
      style={{ background: active.theme.bg }}
      onClick={() => goNext()}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStartX.current = touch.clientX;
        touchStartY.current = touch.clientY;
      }}
      onTouchEnd={(event) => {
        const touch = event.changedTouches[0];
        const startX = touchStartX.current;
        const startY = touchStartY.current;
        if (startX === null || startY === null) return;
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;
        if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX < 0) {
            goNext();
          } else {
            goPrev();
          }
        }
        touchStartX.current = null;
        touchStartY.current = null;
      }}
      aria-live="polite"
    >
      <audio ref={audioRef} src={selectedTrack === null ? undefined : tracks[selectedTrack].src} loop preload="auto" />

      <div className="pointer-events-none absolute inset-0">
        <div className={`mood-layer ${active.theme.mood}`} />
        <div className="soft-blob blob-one" />
        <div className="soft-blob blob-two" />
        <div className="soft-blob blob-three" />
        <div className="sticker sticker-1">✿</div>
        <div className="sticker sticker-2">★</div>
        <div className="sticker sticker-3">♡</div>
        {wishBurst ? (
          <div className="wish-burst">
            {confettiPieces.map((piece) => (
              <span
                key={piece.id}
                className="confetti-piece"
                style={{
                  ['--x' as never]: piece.x,
                  ['--delay' as never]: piece.delay,
                  ['--rot' as never]: piece.rot,
                }}
              />
            ))}
            {sparkles.map((sparkle) => (
              <span
                key={`sparkle-${sparkle.id}`}
                className="sparkle-pop"
                style={{
                  ['--x' as never]: sparkle.x,
                  ['--delay' as never]: sparkle.delay,
                }}
              />
            ))}
            {smokePuffs.map((smoke) => (
              <span
                key={`smoke-${smoke.id}`}
                className="smoke-puff"
                style={{
                  ['--x' as never]: smoke.x,
                  ['--delay' as never]: smoke.delay,
                }}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          {active.layout === 'center' && !isLetterSlide ? (
            <div className="text-center space-y-6">
              {slideBody}
              {active.image ? (
                <div className="mx-auto mt-6 w-full max-w-[280px]">
                  <img
                    src={active.image}
                    alt="Uci memory"
                    className="h-[260px] w-full rounded-[32px] object-cover shadow-[0_18px_50px_-24px_rgba(40,70,45,0.45)]"
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {isLetterSlide ? (
            <div className="text-center">
              <div className="mx-auto mb-6 w-full max-w-[300px]">
                <div className="relative rounded-[28px] bg-white/80 p-5 shadow-[0_22px_50px_-30px_rgba(40,70,45,0.5)]">
                  <div className="absolute -top-3 right-4 rounded-full bg-[#7AA97A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    love note
                  </div>
                  <img
                    src={active.image}
                    alt="Uci memory"
                    className="h-[180px] w-full rounded-[20px] object-cover"
                  />
                </div>
              </div>

              {!letterOpen ? (
                <div className="mx-auto max-w-md rounded-[28px] border border-white/50 bg-white/60 px-6 py-8 shadow-[0_18px_45px_-30px_rgba(40,70,45,0.45)] backdrop-blur">
                  <div className="text-lg font-semibold text-[#1C271B]">Ada surat kecil buat kamu 💌</div>
                  <p className="mt-2 text-sm text-[#4A5F4A]">
                    Buka pelan-pelan ya… aku nulisnya sambil senyum sendiri.
                  </p>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setLetterOpen(true);
                    }}
                    className="mt-5 rounded-full bg-[#7AA97A] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(67,94,62,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6D986D]"
                  >
                    Buka surat
                  </button>
                </div>
              ) : (
                <div className="mx-auto max-w-md rounded-[28px] border border-white/50 bg-white/70 px-6 py-8 text-left shadow-[0_18px_45px_-30px_rgba(40,70,45,0.45)] backdrop-blur">
                  {slideBody}
                </div>
              )}
            </div>
          ) : null}

          {active.layout === 'split' ? (
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div className="order-2 md:order-1 text-center md:text-left space-y-6">{slideBody}</div>
              {active.image ? (
                <div className="order-1 md:order-2">
                  <div className="relative mx-auto h-[260px] max-w-[280px]">
                    <div className="absolute -top-4 -left-4 h-full w-full rounded-[32px] border-2 border-white/70 bg-white/50" />
                    <img
                      src={active.image}
                      alt="Uci memory"
                      className="relative h-full w-full rounded-[32px] object-cover shadow-[0_18px_50px_-24px_rgba(40,70,45,0.45)]"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {active.layout === 'stack' ? (
            <div className="relative text-center">
              {active.image ? (
                <div className="mx-auto mb-8 w-full max-w-[300px]">
                  <div className="relative">
                    <div className="absolute -right-4 -top-4 h-[220px] w-[220px] rounded-[28px] bg-white/50 shadow-lg" />
                    <img
                      src={active.image}
                      alt="Uci memory"
                      className="relative h-[260px] w-full rounded-[28px] object-cover shadow-[0_18px_50px_-24px_rgba(40,70,45,0.45)]"
                    />
                  </div>
                </div>
              ) : null}
              {slideBody}
            </div>
          ) : null}

          {active.layout === 'polaroid' ? (
            <div className="text-center">
              {active.image ? (
                <div className="mx-auto mb-8 w-full max-w-[280px] rotate-[-2deg]">
                  <div className="rounded-[30px] bg-white/80 p-4 shadow-[0_22px_50px_-28px_rgba(40,70,45,0.5)]">
                    <img
                      src={active.image}
                      alt="Uci memory"
                      className="h-[240px] w-full rounded-[22px] object-cover"
                    />
                    <div className="pt-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#7A8F7A]">
                      Uci’s day
                    </div>
                  </div>
                </div>
              ) : null}
              {slideBody}
              {active.final ? (
                <div className="mt-6 flex flex-col items-center gap-3 text-xs font-medium text-[#566C56]">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                    onClick={(event) => event.stopPropagation()}
                    className="rounded-full bg-[#7AA97A] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-[0_16px_40px_-16px_rgba(67,94,62,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6D986D]"
                  >
                    call aku cintaku wakaka
                  </a>
                </div>
              ) : null}
            </div>
          ) : null}

          {active.layout === 'full' ? (
            <div className="relative text-center">
              {active.image ? (
                <div className="mx-auto mb-8 h-[260px] w-full max-w-[320px] overflow-hidden rounded-[32px] shadow-[0_20px_50px_-28px_rgba(40,70,45,0.5)]">
                  <img src={active.image} alt="Uci memory" className="h-full w-full object-cover" />
                </div>
              ) : null}
              <div className="mx-auto max-w-md rounded-[36px] border border-white/50 bg-white/55 px-6 py-8 shadow-[0_18px_45px_-30px_rgba(40,70,45,0.45)] backdrop-blur">
                {slideBody}
              </div>
            </div>
          ) : null}

          {active.layout === 'wish' ? (
            <div className="text-center">
              <div className="mx-auto mb-6 flex w-full max-w-[300px] flex-col items-center">
                <div className={`relative h-[220px] w-full ${candlesOut ? 'wish-glow' : ''}`}>
                  <div className="absolute bottom-0 left-1/2 h-[140px] w-[220px] -translate-x-1/2 rounded-[28px] bg-[#F5E9D4] shadow-[0_20px_50px_-30px_rgba(60,80,60,0.5)]" />
                  <div className="absolute bottom-[90px] left-1/2 h-[80px] w-[200px] -translate-x-1/2 rounded-[26px] bg-[#F3D9B6]" />
                  <div className="absolute bottom-[140px] left-1/2 h-[50px] w-[180px] -translate-x-1/2 rounded-[24px] bg-[#F1CFA3]" />
                  <div className="absolute bottom-[175px] left-1/2 flex -translate-x-1/2 gap-6">
                    {[0, 1, 2].map((candle) => (
                      <div key={candle} className="relative h-[40px] w-[16px] rounded-full bg-white shadow candle">
                        <div className={`flame ${candlesOut ? 'flame-out' : ''}`}>
                          <div className="flame-core" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {slideBody}

              <div className="mt-6 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setCandlesOut(true);
                    setWishBurst(true);
                    setTimeout(() => setWishBurst(false), 1700);
                  }}
                  className="rounded-full bg-[#7AA97A] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(67,94,62,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6D986D]"
                >
                  Tiup lilinnya
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex flex-col items-center gap-3 text-xs font-medium text-[#4A5F4A]">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#6A7E6A]">Pilih mood lagu</div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {tracks.map((track, index) => (
                <button
                  key={track.src}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedTrack(index);
                    setIsPlaying(false);
                    const audio = audioRef.current;
                    if (audio) {
                      audio.pause();
                      audio.currentTime = 0;
                    }
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    selectedTrack === index
                      ? 'border-[#7E9A7E] bg-white/60 text-[#4A5F4A]'
                      : 'border-[#9FB79A] text-[#5B735B] hover:border-[#7E9A7E]'
                  }`}
                >
                  {track.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                if (selectedTrack === null) return;
                toggleAudio();
              }}
              className="rounded-full border border-[#9FB79A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#5B735B] transition hover:border-[#7E9A7E]"
            >
              {selectedTrack === null ? 'Pilih lagu dulu' : isPlaying ? 'Music on' : 'Play music'}
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .soft-blob {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 999px;
          opacity: 0.35;
          filter: blur(18px);
          background: radial-gradient(circle at 30% 30%, rgba(160, 190, 150, 0.7), rgba(120, 165, 120, 0.2));
          animation: float 16s ease-in-out infinite;
        }

        .blob-one {
          top: -100px;
          left: -80px;
        }

        .blob-two {
          right: -100px;
          top: 18%;
          animation-delay: 3s;
        }

        .blob-three {
          bottom: -140px;
          left: 15%;
          width: 380px;
          height: 380px;
          animation-delay: 6s;
        }

        .mood-layer {
          position: absolute;
          inset: 0;
          opacity: 0.6;
          animation: drift 18s linear infinite;
        }

        .mood-layer.sparkle {
          background-image:
            radial-gradient(circle, rgba(135, 168, 120, 0.5) 1px, transparent 1px),
            radial-gradient(circle, rgba(190, 214, 180, 0.35) 1px, transparent 1px);
          background-size: 140px 140px, 200px 200px;
        }

        .mood-layer.ripple {
          background-image:
            radial-gradient(circle at 20% 20%, rgba(140, 175, 140, 0.2), transparent 55%),
            radial-gradient(circle at 80% 40%, rgba(120, 160, 120, 0.15), transparent 60%);
        }

        .mood-layer.hearts {
          background-image:
            radial-gradient(circle, rgba(255, 255, 255, 0.5) 2px, transparent 2px),
            radial-gradient(circle, rgba(180, 210, 180, 0.45) 2px, transparent 2px);
          background-size: 180px 180px, 240px 240px;
        }

        .mood-layer.petals {
          background-image:
            radial-gradient(circle at 30% 40%, rgba(170, 205, 165, 0.35) 0%, transparent 55%),
            radial-gradient(circle at 70% 60%, rgba(135, 175, 135, 0.2) 0%, transparent 55%);
        }

        .mood-layer.glow {
          background-image:
            radial-gradient(circle at 50% 30%, rgba(140, 180, 140, 0.4), transparent 65%),
            radial-gradient(circle at 20% 70%, rgba(170, 210, 170, 0.35), transparent 60%);
        }

        .mood-layer.bokeh {
          background-image:
            radial-gradient(circle, rgba(120, 160, 120, 0.2) 0%, transparent 55%),
            radial-gradient(circle, rgba(190, 220, 190, 0.25) 0%, transparent 55%);
          background-size: 260px 260px, 200px 200px;
        }

        .mood-layer.stars {
          background-image:
            radial-gradient(circle, rgba(255, 255, 255, 0.6) 1px, transparent 1px),
            radial-gradient(circle, rgba(175, 205, 175, 0.35) 1px, transparent 1px);
          background-size: 200px 200px, 240px 240px;
        }

        .sticker {
          position: absolute;
          font-size: 20px;
          opacity: 0.7;
          color: #7aa97a;
          animation: wiggle 6s ease-in-out infinite;
        }

        .sticker-1 {
          top: 18%;
          left: 12%;
          animation-delay: 0s;
        }

        .sticker-2 {
          bottom: 22%;
          right: 12%;
          animation-delay: 2s;
        }

        .sticker-3 {
          top: 28%;
          right: 24%;
          animation-delay: 4s;
        }

        .wish-burst {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .confetti-piece {
          position: absolute;
          left: var(--x);
          top: 52%;
          width: 10px;
          height: 18px;
          border-radius: 6px;
          background: linear-gradient(140deg, #ffd6a5, #9fd3a7, #7aa97a);
          animation: confetti 1.5s ease-out var(--delay) forwards;
          transform: rotate(var(--rot));
        }

        .sparkle-pop {
          position: absolute;
          left: var(--x);
          top: 35%;
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: radial-gradient(circle, #ffffff, rgba(255, 255, 255, 0));
          animation: sparklePop 1.4s ease-out var(--delay) forwards;
        }

        .smoke-puff {
          position: absolute;
          left: var(--x);
          top: 40%;
          width: 22px;
          height: 22px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.7);
          animation: smoke 1.6s ease-out var(--delay) forwards;
        }

        .wish-glow {
          animation: glow 1.6s ease-in-out;
        }

        .candle {
          background: linear-gradient(180deg, #ffffff 0%, #f4f4f4 100%);
          box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.08);
        }

        .flame {
          position: absolute;
          left: 50%;
          top: -20px;
          height: 20px;
          width: 16px;
          transform: translateX(-50%);
          border-radius: 60% 60% 60% 60%;
          background: radial-gradient(circle, #ffe9b3 0%, #ffc857 55%, #ff8c42 100%);
          box-shadow: 0 0 14px rgba(255, 178, 80, 0.9), 0 0 26px rgba(255, 196, 120, 0.6);
          animation: flame 1.1s ease-in-out infinite, flicker 0.18s ease-in-out infinite;
        }

        .flame-core {
          position: absolute;
          left: 50%;
          top: 3px;
          width: 6px;
          height: 10px;
          transform: translateX(-50%);
          border-radius: 50% 50% 50% 50%;
          background: radial-gradient(circle, #ffffff 0%, #ffe2a1 60%, rgba(255, 255, 255, 0) 100%);
          filter: blur(0.2px);
        }

        .flame-out {
          opacity: 0;
          transform: translateX(-50%) scale(0.2);
          transition: all 0.6s ease;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) scale(1);
          }
          50% {
            transform: translateY(-30px) translateX(20px) scale(1.06);
          }
        }

        @keyframes drift {
          0% {
            transform: translateY(0px);
          }
          100% {
            transform: translateY(-60px);
          }
        }

        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes wiggle {
          0%,
          100% {
            transform: rotate(0deg) translateY(0px);
          }
          50% {
            transform: rotate(4deg) translateY(-6px);
          }
        }

        @keyframes flicker {
          0% {
            transform: translateX(-50%) scale(1) rotate(-2deg);
          }
          50% {
            transform: translateX(-50%) scale(1.06) rotate(3deg);
          }
          100% {
            transform: translateX(-50%) scale(0.98) rotate(-1deg);
          }
        }

        @keyframes flame {
          0%,
          100% {
            transform: translateX(-50%) scale(1);
          }
          50% {
            transform: translateX(-50%) scale(1.1);
          }
        }

        @keyframes confetti {
          0% {
            transform: translateY(0px) rotate(var(--rot)) scale(0.9);
            opacity: 1;
          }
          100% {
            transform: translateY(-240px) rotate(calc(var(--rot) + 80deg)) scale(1.1);
            opacity: 0;
          }
        }

        @keyframes sparklePop {
          0% {
            transform: scale(0.4);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        @keyframes smoke {
          0% {
            transform: translateY(0px) scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-80px) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes glow {
          0% {
            filter: drop-shadow(0 0 0 rgba(255, 220, 150, 0));
          }
          50% {
            filter: drop-shadow(0 0 28px rgba(255, 220, 150, 0.65));
          }
          100% {
            filter: drop-shadow(0 0 0 rgba(255, 220, 150, 0));
          }
        }

        .animate-slideUp {
          animation: slideUp 0.7s ease;
        }
      `}</style>
    </main>
  );
}

