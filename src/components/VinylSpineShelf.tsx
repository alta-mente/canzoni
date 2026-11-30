import React, { useState, useMemo } from 'react';
import { AlbumData, Track } from '../data/albumData';

interface VinylSpineShelfProps {
  albums: AlbumData[];
  currentAlbumId: string;
  activeTrackId: string;
  isPlaying: boolean;
  isLightMode: boolean;
  onSelectAlbumAndTrack: (album: AlbumData, trackIndex: number) => void;
}

interface SpineItem {
  album: AlbumData;
  albumIndex: number;
  track: Track;
  trackIndex: number;
  globalIndex: number;
  spineColor: string;
  isDarkSpine: boolean;
  heightPx: number;
  tiltDeg: number;
}

// Compute perceived luminance of a hex color (#rrggbb)
function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Curated rich collector's vinyl spine palette fallback & booster
const COLLECTOR_SPINE_PALETTE = [
  '#f2d312',
  '#d8ccb0',
  '#2c8c84',
  '#e7c2c3',
  '#ee4f4d',
  '#24262b',
  '#d65f2a',
  '#2c388e',
  '#d61f5b',
  '#b6995c',
  '#c5141d',
  '#3d6b8e',
  '#8a9a5b',
  '#e08a2e',
  '#6a3d9a',
  '#7fb7be',
  '#e9e2d0',
  '#c1440e',
  '#f0a6ca',
  '#2a9d8f',
  '#9c6644',
  '#577590',
  '#f3722c',
  '#a7c957',
  '#e63946',
  '#ffb703',
];

function pickSpineColor(track: Track, globalIndex: number): string {
  // Alternate between the track's own colors and collector tones if track color is too near black
  const candidate = globalIndex % 3 === 1 ? track.colorLight : track.colorDark;
  if (candidate && candidate.startsWith('#')) {
    const lum = getHexLuminance(candidate);
    // If extremely dark (< 0.06), blend with collector palette so every spine has distinct character
    if (lum >= 0.07) {
      return candidate;
    }
  }
  return COLLECTOR_SPINE_PALETTE[globalIndex % COLLECTOR_SPINE_PALETTE.length];
}

export const VinylSpineShelf: React.FC<VinylSpineShelfProps> = React.memo(({
  albums,
  currentAlbumId,
  activeTrackId,
  isPlaying,
  isLightMode,
  onSelectAlbumAndTrack,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const spines = useMemo<SpineItem[]>(() => {
    const list: SpineItem[] = [];
    let gIdx = 0;

    albums.forEach((album, albumIndex) => {
      album.tracks.forEach((track, trackIndex) => {
        const spineColor = pickSpineColor(track, gIdx);
        const lum = getHexLuminance(spineColor);
        // Deterministic height (72..82 px) and subtle lean (-0.85..+0.85 deg)
        const seed1 = ((gIdx * 37 + 13) % 11) / 10; // 0.0 .. 1.0
        const seed2 = (((gIdx * 53 + 7) % 17) / 8 - 1); // -1.0 .. +1.0
        const heightPx = Math.round(70 + seed1 * 10);
        const tiltDeg = Number((seed2 * 0.82).toFixed(2));

        list.push({
          album,
          albumIndex,
          track,
          trackIndex,
          globalIndex: gIdx,
          spineColor,
          isDarkSpine: lum < 0.52,
          heightPx,
          tiltDeg,
        });
        gIdx++;
      });
    });

    return list;
  }, [albums]);

  const hoveredItem = hoveredIndex !== null ? spines[hoveredIndex] : null;

  return (
    <div className="relative w-full max-w-3xl mx-auto flex flex-col items-center select-none z-30 mb-1.5 sm:mb-2">
      {/* Floating Tooltip Above Hovered Spine */}
      {hoveredItem && (
        <div
          className="pointer-events-none mb-2 px-3 py-1.5 rounded-xl bg-[#17181c]/95 text-white border border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-md flex items-center gap-2.5 animate-in fade-in zoom-in-95 duration-150 z-50"
        >
          <img
            src={hoveredItem.track.artworkUrl || hoveredItem.album.coverUrl}
            alt={hoveredItem.track.title}
            className="w-7 h-7 rounded-[3px] object-cover border border-white/20 shrink-0"
          />
          <div className="flex flex-col leading-tight text-left">
            <span className="text-[11px] font-sans font-semibold text-white tracking-tight">
              {hoveredItem.track.title}
            </span>
            <span className="text-[9px] font-mono text-white/60 uppercase tracking-wider">
              {hoveredItem.album.title} • TRK {String(hoveredItem.track.number).padStart(2, '0')} • {hoveredItem.track.duration}
            </span>
          </div>
        </div>
      )}

      {/* Subtle Hint Label when nothing is hovered */}
      {!hoveredItem && (
        <div
          className={`text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.22em] mb-1 transition-opacity duration-300 ${
            isLightMode ? 'text-[#17181c]/55' : 'text-white/45'
          }`}
        >
          Estrai un disco dallo scaffale ({spines.length} vinili)
        </div>
      )}

      {/* The Shelf Row of Spines */}
      <div className="relative w-full flex flex-col items-center">
        <div className="max-w-full overflow-x-auto no-scrollbar px-3 pt-7 pb-0.5 flex items-end justify-center gap-[1.5px] sm:gap-[2px]">
          {spines.map((item, idx) => {
            const isPulled =
              item.track.id === activeTrackId && item.album.id === currentAlbumId;
            const isHovered = hoveredIndex === idx;
            const isFirstOfNewAlbum =
              idx > 0 && spines[idx - 1].album.id !== item.album.id;

            const textColor = item.isDarkSpine ? '#f6f3ec' : '#17181c';

            // Lift 24px when pulled, 12px on hover
            const liftPx = isPulled ? -22 : isHovered ? -11 : 0;

            return (
              <React.Fragment key={`${item.album.id}-${item.track.id}`}>
                {/* Subtle Bookend / Divider between different Albums */}
                {isFirstOfNewAlbum && (
                  <div
                    className={`w-[3px] sm:w-[4px] h-10 sm:h-12 mx-0.5 sm:mx-1 rounded-t-sm self-end shrink-0 ${
                      isLightMode ? 'bg-black/20' : 'bg-white/20'
                    }`}
                    title={`Album: ${item.album.title}`}
                  />
                )}

                <button
                  type="button"
                  aria-label={`${item.track.title} di ${item.album.artist} (${item.album.title})`}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                  onClick={() => onSelectAlbumAndTrack(item.album, item.trackIndex)}
                  style={{
                    height: `${item.heightPx}px`,
                    backgroundColor: item.spineColor,
                    color: textColor,
                    transformOrigin: 'bottom center',
                    transform: `translateY(${liftPx}px) rotate(${isPulled ? 0 : item.tiltDeg}deg)`,
                    filter: isPulled ? 'brightness(1.06)' : undefined,
                    boxShadow: isPulled
                      ? 'inset 1.5px 0 0 rgba(255,255,255,0.45), inset -2px 0 3px rgba(0,0,0,0.45), 0 -6px 18px rgba(251,191,36,0.35)'
                      : 'inset 1.5px 0 0 rgba(255,255,255,0.28), inset -1.8px 0 2.5px rgba(0,0,0,0.42)',
                  }}
                  className={`group relative w-[15px] sm:w-[18px] md:w-[19px] rounded-t-[2.5px] shrink-0 flex flex-col items-center justify-between py-1.5 overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus:outline-none ${
                    isPulled ? 'ring-1 ring-amber-400 z-20' : 'hover:z-10'
                  }`}
                >
                  {/* Top Active LED / Equalizer pulse if this spine is pulled */}
                  <div className="w-full flex items-center justify-center shrink-0">
                    {isPulled ? (
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,1)] ${
                          isPlaying ? 'animate-ping' : ''
                        }`}
                      />
                    ) : (
                      <span
                        className="text-[4.5px] font-mono opacity-60 leading-none"
                        style={{ color: textColor }}
                      >
                        {String(item.track.number).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* Bottom-to-Top Vertical Spine Text (Title + Artist/Album) */}
                  <div
                    className="flex-1 w-full flex items-center justify-center overflow-hidden my-0.5"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    <span
                      className="text-[6.2px] sm:text-[6.8px] font-sans font-extrabold uppercase tracking-tight whitespace-nowrap truncate max-h-full leading-none"
                      style={{ color: textColor }}
                    >
                      {item.track.title}
                    </span>
                  </div>

                  {/* Foot Record Glyph: Small Ring with Center Dot */}
                  <div
                    className="w-2.5 h-2.5 rounded-full border flex items-center justify-center shrink-0 opacity-80"
                    style={{
                      borderColor: textColor,
                    }}
                  >
                    <div
                      className="w-0.5 h-0.5 rounded-full"
                      style={{ backgroundColor: textColor }}
                    />
                  </div>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Shelf Ledge & Soft Contact Shadow Under the Spines */}
        <div
          className={`w-full max-w-[560px] h-[5px] rounded-full transition-colors ${
            isLightMode
              ? 'bg-gradient-to-r from-transparent via-black/25 to-transparent shadow-[0_3px_10px_rgba(0,0,0,0.25)]'
              : 'bg-gradient-to-r from-transparent via-white/25 to-transparent shadow-[0_4px_14px_rgba(0,0,0,0.85)]'
          }`}
        />
      </div>
    </div>
  );
});
