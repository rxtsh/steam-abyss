'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, RotateCcw } from 'lucide-react';
import { toPng } from 'html-to-image';
import { ProgressIndicator } from './ProgressIndicator';
import { AbyssParticles } from '@/components/effects/AbyssParticles';

interface SwipeCarouselProps {
  slides: ReactNode[];
}

const SWIPE_THRESHOLD = 50;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '100%' : '-100%',
    scale: 0.94,
    opacity: 0,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-100%' : '100%',
    scale: 0.94,
    opacity: 0,
  }),
};

export function SwipeCarousel({ slides }: SwipeCarouselProps) {
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleDownload = async () => {
    if (!cardRef.current || downloading) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        backgroundColor: '#000000',
      });
      const link = document.createElement('a');
      link.download = `steam-abyss-card-${index}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export card:', err);
    } finally {
      setDownloading(false);
    }
  };

  const paginate = useCallback(
    (newDirection: number) => {
      setPage(([prevIndex]) => {
        const nextIndex = prevIndex + newDirection;
        if (nextIndex < 0 || nextIndex >= slides.length) {
          return [prevIndex, 0];
        }
        return [nextIndex, newDirection];
      });
    },
    [slides.length]
  );

  const goTo = useCallback(
    (targetIndex: number) => {
      setPage(([prevIndex]) => {
        if (targetIndex === prevIndex || targetIndex < 0 || targetIndex >= slides.length) {
          return [prevIndex, 0];
        }
        return [targetIndex, targetIndex > prevIndex ? 1 : -1];
      });
    },
    [slides.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        paginate(1);
      } else if (e.key === 'ArrowLeft') {
        paginate(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginate]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  return (
    <div className="relative w-screen h-screen bg-black flex flex-col items-center justify-between overflow-hidden">
      <AbyssParticles />
      {/* Top Progress Bar */}
      <div className="w-full pt-2 sm:pt-4 flex justify-center shrink-0 z-20">
        <ProgressIndicator total={slides.length} current={index} onSelect={goTo} />
      </div>

      {/* Main Card Viewport with Peeking Adjacent Cards */}
      <div className="relative flex-1 w-full flex items-center justify-center px-0 md:px-4 pb-0 md:pb-8 overflow-hidden">
        {/* Previous Card Peek (Left, slanted) */}
        {index > 0 && (
          <div
            onClick={() => paginate(-1)}
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 w-[580px] h-[82vh] opacity-30 hover:opacity-45 transition-opacity duration-300 cursor-pointer pointer-events-auto z-0"
            style={{ transform: 'translateX(-106%) scale(0.84) rotate(-3deg)' }}
          >
            <div className="w-full h-full pointer-events-none select-none overflow-hidden rounded-2xl">
              {slides[index - 1]}
            </div>
          </div>
        )}

        {/* Next Card Peek (Right, slanted) */}
        {index < slides.length - 1 && (
          <div
            onClick={() => paginate(1)}
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 w-[580px] h-[82vh] opacity-30 hover:opacity-45 transition-opacity duration-300 cursor-pointer pointer-events-auto z-0"
            style={{ transform: 'translateX(6%) scale(0.84) rotate(3deg)' }}
          >
            <div className="w-full h-full pointer-events-none select-none overflow-hidden rounded-2xl">
              {slides[index + 1]}
            </div>
          </div>
        )}

        {/* Active Center Card */}
        <div className="relative w-full max-w-[640px] h-full z-10">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.25 },
                scale: { duration: 0.3 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className="relative w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
            >
              <div ref={cardRef} className="w-full h-full">
                {slides[index]}
              </div>

              {/* Floating Action Buttons (animate with card) */}
              <div className="absolute bottom-5 right-5 md:-right-14 md:bottom-6 z-30 flex flex-col gap-3">
                {index > 0 && index < slides.length - 1 && (
                  <Link
                    href="/"
                    aria-label="Try another Steam profile"
                    title="Try another profile"
                    className="w-11 h-11 flex items-center justify-center rounded-full text-white bg-black/85 hover:bg-white hover:text-black border border-white/25 backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  aria-label="Download card for sharing"
                  title="Download card"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-white bg-black/85 hover:bg-white hover:text-black border border-white/25 backdrop-blur-md transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Download className={`w-4 h-4 ${downloading ? 'animate-pulse' : ''}`} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Desktop Navigation Arrows */}
        {index > 0 && (
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous chapter"
            className="hidden md:flex fixed left-6 lg:left-10 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/60 hover:text-white hover:border-white/40 transition-colors cursor-pointer z-30"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {index < slides.length - 1 && (
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next chapter"
            className="hidden md:flex fixed right-6 lg:right-10 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/60 hover:text-white hover:border-white/40 transition-colors cursor-pointer z-30"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
