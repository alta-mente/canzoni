import React, { useState, useEffect, useRef } from 'react';
import { Track, AlbumData, ALBUM_DATA } from '../data/albumData';
import { useAudio } from '../context/NativeAudioContext';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';

interface VinylCarouselProps {
  currentIndex: number;
  onSelectTrack: (index: number) => void;
  onPrevTrack?: () => void;
  onNextTrack?: () => void;
  displayMode: 'carousel' | 'sleeve';
  album?: AlbumData;
}

export const VinylCarousel: React.FC<VinylCarouselProps> = React.memo(({
  currentIndex,
  onSelectTrack,
  onPrevTrack,
  onNextTrack,
  displayMode,
  album = ALBUM_DATA,
}) => {
  const { isPlaying, togglePlay } = useAudio();

  const total = album.tracks.length;
  const activeTrack = album.tracks[currentIndex] || album.tracks[0];
  const prevTrack = album.tracks[(currentIndex - 1 + total) % total];
  const nextTrack = album.tracks[(currentIndex + 1) % total];

  // Sleeve Mode Physical Transition State (Retract -> Swap -> Extract)
  const [displayedTrack, setDisplayedTrack] = useState<Track>(activeTrack);
  const [sleevePhase, setSleevePhase] = useState<'idle' | 'retracting' | 'extracting'>('idle');
  const prevTrackIdRef = useRef<string>(activeTrack.id);

  // Touch, Mouse Drag & Wheel Gesture Navigation State
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);
  const mouseStartX = useRef<number | null>(null);
  const wheelCooldownRef = useRef<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const wasSwipeRef = useRef<boolean>(false);

  const handlePrev = () => {
    if (onPrevTrack) {
      onPrevTrack();
    } else {
      onSelectTrack((currentIndex - 1 + total) % total);
    }
  };

  const handleNext = () => {
    if (onNextTrack) {
      onNextTrack();
    } else {
      onSelectTrack((currentIndex + 1) % total);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    setIsDragging(true);
    setDragOffset(0);
    wasSwipeRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const diffX = e.touches[0].clientX - touchStartX.current;
    const diffY = e.touches[0].clientY - touchStartY.current;

    if (Math.abs(diffY) > Math.abs(diffX) * 1.3 && Math.abs(diffX) < 15) {
      return;
    }

    const damped = Math.sign(diffX) * Math.min(Math.abs(diffX), 140);
    setDragOffset(damped);

    if (Math.abs(diffX) > 12) {
      wasSwipeRef.current = true;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) {
      setIsDragging(false);
      setDragOffset(0);
      return;
    }

    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    const diffY = e.changedTouches[0].clientY - (touchStartY.current ?? 0);
    const elapsed = Date.now() - touchStartTime.current;

    setIsDragging(false);
    setDragOffset(0);

    const isHorizontal = Math.abs(diffX) > Math.abs(diffY) * 0.9;
    const isFlick = elapsed < 350 && Math.abs(diffX) > 30;
    const isLongSwipe = Math.abs(diffX) > 50;

    if (isHorizontal && (isFlick || isLongSwipe)) {
      wasSwipeRef.current = true;
      if (diffX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;

    setTimeout(() => {
      wasSwipeRef.current = false;
    }, 150);
  };

  const handleTouchCancel = () => {
    setIsDragging(false);
    setDragOffset(0);
    touchStartX.current = null;
    touchStartY.current = null;
    setTimeout(() => {
      wasSwipeRef.current = false;
    }, 150);
  };

  // Desktop Mouse Drag Support (one cover per ~95px drag)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    mouseStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    wasSwipeRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (mouseStartX.current === null) return;
    const diffX = e.clientX - mouseStartX.current;
    const damped = Math.sign(diffX) * Math.min(Math.abs(diffX), 150);
    setDragOffset(damped);
    if (Math.abs(diffX) > 10) {
      wasSwipeRef.current = true;
    }
  };

  const handleMouseUpOrLeave = () => {
    if (mouseStartX.current === null) return;
    const finalOffset = dragOffset;
    mouseStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (Math.abs(finalOffset) > 65) {
      wasSwipeRef.current = true;
      if (finalOffset < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    setTimeout(() => {
      wasSwipeRef.current = false;
    }, 140);
  };

  // Mouse Wheel / Trackpad Gesture Support (one step per gesture)
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelCooldownRef.current < 420) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 18) return;

    wheelCooldownRef.current = now;
    if (delta > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  useEffect(() => {
    if (displayMode !== 'sleeve') {
      setDisplayedTrack(activeTrack);
      setSleevePhase('idle');
      prevTrackIdRef.current = activeTrack.id;
      return;
    }

    if (prevTrackIdRef.current === activeTrack.id) {
      setDisplayedTrack(activeTrack);
      return;
    }

    prevTrackIdRef.current = activeTrack.id;

    // STEP 1: Retract old vinyl record into the jacket pocket
    setSleevePhase('retracting');

    // STEP 2: Swap the record while hidden inside the pocket, then extract
    const swapTimer = setTimeout(() => {
      setDisplayedTrack(activeTrack);
      setSleevePhase('extracting');
    }, 300);

    // STEP 3: Return to idle state after smooth slide-out
    const idleTimer = setTimeout(() => {
      setSleevePhase('idle');
    }, 820);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(idleTimer);
    };
  }, [displayMode, activeTrack]);

  // Precision Tonearm Component (rests at -8°, drops to +25° onto the vinyl when playing)
  const renderTonearm = (variant: 'carousel' | 'sleeve') => {
    const angle = isPlaying ? 25 : -8;
    const posClass =
      variant === 'sleeve'
        ? '-right-7 sm:-right-10 md:-right-12 top-3 sm:top-5'
        : '-right-5 sm:-right-8 md:-right-10 top-2 sm:top-4';

    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          togglePlay();
        }}
        title={isPlaying ? 'Solleva la puntina (Pausa)' : 'Posa la puntina sul disco (Play)'}
        aria-label={isPlaying ? 'Solleva la puntina' : 'Posa la puntina sul disco'}
        className={`absolute ${posClass} z-40 w-12 sm:w-16 h-36 sm:h-48 md:h-56 pointer-events-auto cursor-pointer group/arm focus:outline-none select-none`}
      >
        {/* Pivot Base Assembly */}
        <div className="absolute top-2 right-2 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-neutral-700 via-neutral-900 to-black border border-white/25 shadow-[0_8px_20px_rgba(0,0,0,0.8)] flex items-center justify-center">
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-neutral-800 border border-white/30 flex items-center justify-center">
            <div
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isPlaying
                  ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.95)]'
                  : 'bg-white/35 group-hover/arm:bg-amber-300'
              }`}
            />
          </div>
        </div>

        {/* Rotating Arm Rod + Counterweight + Headshell */}
        <div
          style={{
            transformOrigin: 'calc(100% - 22px) 22px',
            transform: `rotate(${angle}deg)`,
          }}
          className="w-full h-full transition-transform duration-[850ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-events-none"
        >
          {/* Counterweight behind pivot */}
          <div className="absolute top-0 right-[17px] sm:right-[23px] w-2.5 sm:w-3 h-3.5 sm:h-4 rounded-[2px] bg-gradient-to-r from-neutral-500 via-neutral-300 to-neutral-600 border border-black/50 shadow-md" />

          {/* Main Thin Tonearm Rod (112px+ scaled) */}
          <div className="absolute top-6 right-[20px] sm:right-[27px] w-[2.5px] sm:w-[3px] h-24 sm:h-32 md:h-36 bg-gradient-to-b from-neutral-200 via-neutral-400 to-neutral-300 rounded-full shadow-[2px_6px_12px_rgba(0,0,0,0.75)]" />

          {/* Angled Headshell & Cartridge at the tip */}
          <div
            style={{
              transform: 'rotate(22deg)',
              transformOrigin: 'top center',
            }}
            className="absolute top-[116px] sm:top-[146px] md:top-[162px] right-[17px] sm:right-[23.5px] w-2.5 sm:w-3 h-6 sm:h-7 rounded-[2px] bg-gradient-to-b from-[#17181c] to-black border border-white/30 shadow-[0_6px_14px_rgba(0,0,0,0.85)] flex flex-col items-center justify-end pb-0.5"
          >
            {/* Headshell Finger Lift */}
            <div className="absolute -right-2 top-1.5 w-2 h-[1.5px] bg-neutral-300 rounded-full rotate-[-15deg]" />
            {/* Stylus glowing needle tip */}
            <div
              className={`w-1 h-1 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,1)]'
                  : 'bg-white/40'
              }`}
            />
          </div>
        </div>
      </button>
    );
  };

  // Render vinyl disc
  const renderDisc = (track: Track, isCenter: boolean) => {
    const isThisPlaying = isCenter && isPlaying;

    return (
      <div
        className="relative w-full h-full rounded-full bg-[#0c0c11] border-4 border-[#22222c] overflow-hidden select-none"
        style={{
          boxShadow: isCenter
            ? '0 35px 100px rgba(0, 0, 0, 0.75), 0 0 60px rgba(0, 0, 0, 0.4)'
            : '0 20px 50px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Grooves & Artwork Container (spins when playing) */}
        <div className={`absolute inset-0 rounded-full overflow-hidden ${isThisPlaying ? 'animate-spin-slow' : ''}`}>
          {/* Track Unique Artwork printed on the Vinyl */}
          <img
            src={track.artworkUrl || album.coverUrl}
            alt={track.title}
            loading={isCenter ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover scale-105 pointer-events-none transition-transform duration-700"
          />

          {/* Subtle Vinyl Sound Grooves Overprinted on the Artwork */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
          <div className="absolute inset-4 sm:inset-6 rounded-full border border-white/[0.09] pointer-events-none" />
          <div className="absolute inset-8 sm:inset-12 rounded-full border border-white/[0.08] pointer-events-none" />
          <div className="absolute inset-12 sm:inset-18 rounded-full border border-white/[0.07] pointer-events-none" />
          <div className="absolute inset-16 sm:inset-24 rounded-full border border-white/[0.06] pointer-events-none" />
          <div className="absolute inset-20 sm:inset-30 rounded-full border border-white/[0.05] pointer-events-none" />

          {/* Vinyl Specular Light Sheen (conic glint reflection) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'conic-gradient(from 45deg at 50% 50%, rgba(255,255,255,0.22) 0deg, transparent 60deg, rgba(255,255,255,0.18) 180deg, transparent 240deg, rgba(255,255,255,0.22) 360deg)',
            }}
          />

          {/* Center Spindle Label (Authentic ~34% proportion of 12-inch vinyl LP) */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34%] h-[34%] rounded-full border-2 border-white/25 shadow-[0_0_30px_rgba(0,0,0,0.85)] z-10 overflow-hidden select-none"
            style={{
              backgroundColor: track.colorDark || '#0a0a0f',
            }}
          >
            {/* Top Section: Artist & Title (above center hole) */}
            <div className="absolute top-0 inset-x-0 bottom-1/2 flex flex-col items-center justify-end pb-1.5 sm:pb-2 px-1 text-center pointer-events-none">
              <span className="text-[6px] sm:text-[8px] font-mono tracking-widest text-white/60 uppercase leading-tight">
                {album.artist}
              </span>
              <span className="text-[8px] sm:text-[10px] md:text-[11px] font-bold tracking-tight uppercase line-clamp-1 px-1 text-white leading-tight mt-0.5">
                {track.title}
              </span>
            </div>

            {/* DEAD-CENTER Spindle Hole */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#05060a] border border-white/70 shadow-sm pointer-events-none z-20 flex items-center justify-center">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/20" />
            </div>

            {/* Bottom Section: Year & Track Info (below center hole) */}
            <div className="absolute top-1/2 inset-x-0 bottom-0 flex flex-col items-center justify-start pt-1.5 sm:pt-2 px-1 text-center pointer-events-none">
              <span className="text-[6px] sm:text-[8px] font-mono text-white/60 tracking-wider uppercase leading-tight">
                {album.year} • TRK {String(track.number).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Center Play Overlay on hover */}
        {isCenter && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center shadow-2xl border border-white/25">
              {isPlaying ? (
                <Pause className="w-8 h-8 sm:w-9 sm:h-9 fill-current" />
              ) : (
                <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-current translate-x-0.5" />
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // MODE 2: Realistic Paper Cardboard Sleeve + Vinyl Slide-Out + Tonearm
  if (displayMode === 'sleeve') {
    return (
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onWheel={handleWheel}
        className={`relative w-full max-w-6xl mx-auto flex items-center justify-center py-2 select-none px-4 sm:px-8 md:px-12 touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Previous Track Arrow */}
        <button
          onClick={handlePrev}
          title={`Traccia precedente: ${prevTrack.title}`}
          aria-label="Traccia precedente"
          className="absolute left-1 sm:left-3 md:left-6 lg:left-8 z-30 p-2 sm:p-3 text-white/35 hover:text-white transition-all duration-300 hover:scale-125 active:scale-95 group focus:outline-none"
        >
          <ChevronLeft
            strokeWidth={1.2}
            className="w-8 h-8 sm:w-11 md:w-12 sm:h-11 md:h-12 transition-transform duration-300 group-hover:-translate-x-1.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          />
        </button>

        {/* Center Sleeve + Vinyl + Tonearm Stage */}
        <div
          className={`relative flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            isPlaying ? '-translate-x-10 sm:-translate-x-16 md:-translate-x-20' : '-translate-x-4 sm:-translate-x-8'
          }`}
          style={{
            transform: isDragging ? `translateX(${dragOffset}px)` : undefined,
            transition: isDragging ? 'none' : undefined,
          }}
        >
          {/* Realistic Cardboard Album/Track Sleeve (Left) */}
          <div
            onClick={() => {
              if (wasSwipeRef.current) return;
              togglePlay();
            }}
            className={`relative w-60 sm:w-76 md:w-[360px] aspect-square rounded-[4px] overflow-hidden shadow-[0_35px_80px_-15px_rgba(0,0,0,0.85),0_0_40px_rgba(0,0,0,0.35)] z-20 border border-white/20 cursor-pointer group transition-all duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] ${
              sleevePhase === 'retracting'
                ? 'scale-[0.96] -rotate-[0.6deg] brightness-90'
                : sleevePhase === 'extracting'
                ? 'scale-[1.01] rotate-[0.4deg] brightness-100'
                : 'hover:scale-[1.01]'
            }`}
          >
            {/* Track or Album Cover Art */}
            <img
              src={displayedTrack.artworkUrl || album.coverUrl}
              alt={displayedTrack.title}
              draggable={false}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Vintage Ring Wear (circular imprint on the cardboard cover) */}
            <div className="absolute inset-5 sm:inset-7 rounded-full border border-white/[0.09] pointer-events-none" />
            <div className="absolute inset-7 sm:inset-10 rounded-full border border-black/25 pointer-events-none" />
            <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/35 pointer-events-none" />

            {/* Realistic Paper / Cardboard Matte Lighting & Surface Sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-white/[0.12] pointer-events-none" />

            {/* Left Cardboard Spine Seam */}
            <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-black/60 via-black/30 to-transparent border-r border-white/10 pointer-events-none flex items-center justify-center overflow-hidden">
              <span className="text-[6px] sm:text-[7px] font-mono tracking-[0.28em] uppercase -rotate-90 whitespace-nowrap text-white/55 select-none">
                {album.artist} • {album.title} • LP-{album.year}
              </span>
            </div>

            {/* Right Opening Slit (dark inner sleeve shadow where vinyl slides out) */}
            <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-black/70 via-black/25 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-16 rounded-l-full bg-black/60 border-l border-y border-white/15 pointer-events-none" />

            {/* Corner Badge + 4-Bar Equalizer */}
            <div className="absolute bottom-3.5 left-8 right-4 flex items-end justify-between font-mono text-xs text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] pointer-events-none">
              <div className="text-left min-w-0">
                <span className="block font-bold tracking-wider text-[10px] sm:text-xs truncate">
                  {displayedTrack.title}
                </span>
                <span className="text-[8px] sm:text-[9px] text-white/70 block uppercase truncate">
                  {album.artist} • {album.title}
                </span>
              </div>

              {/* 4-Bar Bouncing Equalizer */}
              <div className="flex items-end gap-[2px] h-3.5 px-1.5 py-0.5 rounded bg-black/45 backdrop-blur-sm border border-white/15 shrink-0">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-full bg-amber-400 transition-all duration-300 ${
                      isPlaying ? 'animate-pulse' : 'h-1 opacity-40'
                    }`}
                    style={{
                      height: isPlaying ? `${[75, 100, 55, 90][bar]}%` : '25%',
                      animationDelay: `${bar * 120}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Vinyl Sliding Out (Right) + Tonearm Assembly */}
          <div
            onClick={() => {
              if (wasSwipeRef.current) return;
              togglePlay();
            }}
            className={`relative w-[235px] sm:w-[310px] md:w-[348px] aspect-square cursor-pointer transition-all -ml-28 sm:-ml-36 md:-ml-40 z-10 ${
              sleevePhase === 'retracting'
                ? '-translate-x-28 sm:-translate-x-40 md:-translate-x-48 scale-95 opacity-60 duration-300 ease-in'
                : sleevePhase === 'extracting'
                ? 'translate-x-16 sm:translate-x-28 md:translate-x-32 scale-100 opacity-100 duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]'
                : `${
                    isPlaying
                      ? 'translate-x-20 sm:translate-x-32 md:translate-x-36'
                      : 'translate-x-12 sm:translate-x-20 md:translate-x-24 hover:translate-x-24 sm:hover:translate-x-28'
                  } scale-100 opacity-100 duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]`
            }`}
          >
            {renderDisc(displayedTrack, true)}
            {renderTonearm('sleeve')}
          </div>
        </div>

        {/* Next Track Arrow */}
        <button
          onClick={handleNext}
          title={`Traccia successiva: ${nextTrack.title}`}
          aria-label="Traccia successiva"
          className="absolute right-1 sm:right-3 md:right-6 lg:right-8 z-30 p-2 sm:p-3 text-white/35 hover:text-white transition-all duration-300 hover:scale-125 active:scale-95 group focus:outline-none"
        >
          <ChevronRight
            strokeWidth={1.2}
            className="w-8 h-8 sm:w-11 md:w-12 sm:h-11 md:h-12 transition-transform duration-300 group-hover:translate-x-1.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          />
        </button>
      </div>
    );
  }

  // MODE 1: 5 Discs 3D Carousel with Tonearm + Touch, Mouse Drag & Wheel Gestures
  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onWheel={handleWheel}
      className={`relative w-full h-[250px] sm:h-[320px] md:h-[385px] lg:h-[420px] flex items-center justify-center overflow-visible select-none touch-pan-y ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Previous Track Arrow */}
      <button
        onClick={handlePrev}
        title={`Traccia precedente: ${prevTrack.title}`}
        aria-label="Traccia precedente"
        className="absolute left-1 sm:left-3 md:left-6 z-40 p-2 sm:p-3 text-white/40 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]"
      >
        <ChevronLeft
          strokeWidth={1.4}
          className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 transition-transform duration-300 group-hover:-translate-x-1"
        />
      </button>

      {/* Discs Render */}
      {album.tracks.map((track, idx) => {
        let offset = idx - currentIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        if (Math.abs(offset) > 2) return null;

        const isCenter = offset === 0;
        const currentDrag = isDragging ? dragOffset : 0;

        let transformStr = `translateX(${currentDrag}px) scale(1)`;
        let opacityVal = 1;
        let zIndexVal = 30;

        if (offset === 0) {
          transformStr = `translateX(${currentDrag}px) scale(1)`;
          opacityVal = 1;
          zIndexVal = 30;
        } else if (offset === -1) {
          transformStr = `translateX(calc(clamp(-440px, -46vw, -150px) + ${currentDrag * 0.75}px)) scale(0.68)`;
          opacityVal = 0.65;
          zIndexVal = 15;
        } else if (offset === 1) {
          transformStr = `translateX(calc(clamp(150px, 46vw, 440px) + ${currentDrag * 0.75}px)) scale(0.68)`;
          opacityVal = 0.65;
          zIndexVal = 15;
        } else if (offset === -2) {
          transformStr = `translateX(calc(clamp(-720px, -80vw, -340px) + ${currentDrag * 0.4}px)) scale(0.45)`;
          opacityVal = 0;
          zIndexVal = 5;
        } else if (offset === 2) {
          transformStr = `translateX(calc(clamp(340px, 80vw, 720px) + ${currentDrag * 0.4}px)) scale(0.45)`;
          opacityVal = 0;
          zIndexVal = 5;
        }

        return (
          <div
            key={track.id}
            onClick={() => {
              if (wasSwipeRef.current) return;
              if (isCenter) {
                togglePlay();
              } else {
                onSelectTrack(idx);
              }
            }}
            className={`absolute cursor-pointer ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              isDragging ? 'transition-none' : 'transition-all duration-700'
            } ${Math.abs(offset) > 1 ? 'pointer-events-none' : ''}`}
            style={{
              transform: transformStr,
              opacity: opacityVal,
              zIndex: zIndexVal,
              width: 'clamp(200px, min(58vw, 41vh), 400px)',
              height: 'clamp(200px, min(58vw, 41vh), 400px)',
            }}
          >
            {renderDisc(track, isCenter)}
            {isCenter && renderTonearm('carousel')}
          </div>
        );
      })}

      {/* Next Track Arrow */}
      <button
        onClick={handleNext}
        title={`Traccia successiva: ${nextTrack.title}`}
        aria-label="Traccia successiva"
        className="absolute right-1 sm:right-3 md:right-6 z-40 p-2 sm:p-3 text-white/40 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]"
      >
        <ChevronRight
          strokeWidth={1.4}
          className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
});
