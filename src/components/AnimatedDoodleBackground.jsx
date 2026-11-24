import React from 'react';

/**
 * Rich, lightweight, pure-CSS + inline SVG hand-drawn Neo-Pastel Doodle Background.
 * Designed to stay crisp & animated on both Mobile & Laptop at 60fps with zero heavy JS loops.
 */
export function AnimatedDoodleBackground({
  enabled = true,
  density = 'super_ramai',
  speed = 'normal',
  showLoveDoodles,
  variant = 'portal',
  fixed = false,
}) {
  if (enabled === false) return null;

  const allowLove = typeof showLoveDoodles === 'boolean' ? showLoveDoodles : variant === 'wedding';

  // Treat 'ramai' and 'super_ramai' as lively rich presets; 'sedang' medium; 'minimal' subtle
  const isMinimal = density === 'minimal';
  const isRich = density === 'ramai' || density === 'super_ramai' || !density;
  const isSuperRich = density === 'super_ramai' || density === 'ramai';
  const speedClass =
    speed === 'santai'
      ? 'doodle-speed-santai'
      : speed === 'lincah'
      ? 'doodle-speed-lincah'
      : '';

  return (
    <div
      aria-hidden="true"
      className={`${
        fixed ? 'fixed' : 'absolute'
      } inset-0 pointer-events-none overflow-hidden z-0 select-none ${speedClass}`}
    >
      {/* 1. Warm Pastel Ambient Glow Blobs */}
      <div className="absolute -top-16 -left-16 w-60 h-60 sm:w-88 sm:h-88 rounded-full bg-rose-200/45 blur-3xl animate-pulse-blob" />
      <div
        className="absolute top-[14%] -right-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-amber-200/45 blur-3xl animate-pulse-blob"
        style={{ animationDelay: '1.8s' }}
      />
      {!isMinimal && (
        <>
          <div
            className="absolute -bottom-16 left-[8%] w-64 h-64 sm:w-88 sm:h-88 rounded-full bg-emerald-200/35 blur-3xl animate-pulse-blob"
            style={{ animationDelay: '3.4s' }}
          />
          <div
            className="absolute bottom-[8%] right-[6%] w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-sky-200/35 blur-3xl animate-pulse-blob"
            style={{ animationDelay: '0.9s' }}
          />
        </>
      )}

      {/* 2. TOP-LEFT: Hand-Drawn Paper Airplane + Loop-de-Loop Trail */}
      <svg
        className="absolute top-[2.5%] left-[2%] sm:top-[4%] sm:left-[4%] w-24 h-20 sm:w-36 sm:h-28 text-amber-800/70 animate-fly-plane"
        viewBox="0 0 140 100"
        fill="none"
      >
        <path
          d="M8 82 C28 64, 48 86, 62 56 C72 32, 42 24, 54 46 C64 62, 88 40, 106 24"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
        <path
          d="M102 22 L130 10 L112 38 L107 27 Z"
          fill="#FDE68A"
          stroke="#44403C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M107 27 L130 10" stroke="#44403C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* 3. TOP-RIGHT: Spinning Pastel Daisy Flower Doodle */}
      <svg
        className="absolute top-[3%] right-[3%] sm:top-[5%] sm:right-[5%] w-14 h-14 sm:w-22 sm:h-22 animate-spin-slow"
        viewBox="0 0 80 80"
        fill="none"
      >
        <g stroke="#44403C" strokeWidth="2">
          <ellipse cx="40" cy="16" rx="8" ry="13" fill="#FECDD3" />
          <ellipse cx="40" cy="64" rx="8" ry="13" fill="#FECDD3" />
          <ellipse cx="16" cy="40" rx="13" ry="8" fill="#FDE68A" />
          <ellipse cx="64" cy="40" rx="13" ry="8" fill="#FDE68A" />
          <ellipse cx="23" cy="23" rx="8" ry="12" transform="rotate(-45 23 23)" fill="#FBCFE8" />
          <ellipse cx="57" cy="57" rx="8" ry="12" transform="rotate(-45 57 57)" fill="#FBCFE8" />
          <ellipse cx="57" cy="23" rx="8" ry="12" transform="rotate(45 57 23)" fill="#A7F3D0" />
          <ellipse cx="23" cy="57" rx="8" ry="12" transform="rotate(45 23 57)" fill="#A7F3D0" />
          <circle cx="40" cy="40" r="10" fill="#FBBF24" />
        </g>
      </svg>

      {/* 4. DRIFTING PUFFY SKETCHBOOK CLOUDS */}
      <svg
        className="absolute top-[9%] left-[22%] sm:top-[6%] sm:left-[24%] w-20 h-12 sm:w-28 sm:h-16 animate-drift-cloud opacity-85"
        viewBox="0 0 120 70"
        fill="none"
      >
        <path
          d="M28 54 H92 C103 54 110 46 110 37 C110 28 102 21 93 22 C89 11 78 5 65 6 C53 7 44 15 41 25 C31 24 21 31 20 41 C19 48 23 54 28 54 Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
          stroke="#57534E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>

      {!isMinimal && (
        <svg
          className="absolute top-[13%] right-[19%] sm:top-[8%] sm:right-[22%] w-18 h-11 sm:w-24 sm:h-14 animate-drift-cloud opacity-80"
          style={{ animationDelay: '2.6s' }}
          viewBox="0 0 120 70"
          fill="none"
        >
          <path
            d="M28 54 H92 C103 54 110 46 110 37 C110 28 102 21 93 22 C89 11 78 5 65 6 C53 7 44 15 41 25 C31 24 21 31 20 41 C19 48 23 54 28 54 Z"
            fill="#FFFBEB"
            fillOpacity="0.9"
            stroke="#57534E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* 5. TWINKLING 4-POINT SPARKLE STARS ACROSS ZONES */}
      <svg
        className="absolute top-[15%] left-[9%] sm:left-[13%] w-6 h-6 sm:w-8 sm:h-8 text-amber-400 animate-pop-sparkle"
        viewBox="0 0 28 28"
        fill="none"
      >
        <path
          d="M14 2 L17.2 10.8 L26 14 L17.2 17.2 L14 26 L10.8 17.2 L2 14 L10.8 10.8 Z"
          fill="#FCD34D"
          stroke="#44403C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="absolute top-[19%] right-[9%] sm:right-[14%] w-5 h-5 sm:w-7 sm:h-7 animate-pop-sparkle"
        style={{ animationDelay: '1.1s' }}
        viewBox="0 0 28 28"
        fill="none"
      >
        <path
          d="M14 2 L17.2 10.8 L26 14 L17.2 17.2 L14 26 L10.8 17.2 L2 14 L10.8 10.8 Z"
          fill="#FDA4AF"
          stroke="#44403C"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      {!isMinimal && (
        <>
          {/* 6. FLOATING POSTCARD / ENVELOPE (WITH STAR OR HEART SEAL) */}
          <svg
            className="absolute top-[27%] left-[2%] sm:left-[5%] w-12 h-10 sm:w-16 sm:h-14 animate-swing-doodle"
            viewBox="0 0 68 54"
            fill="none"
          >
            <rect
              x="4"
              y="8"
              width="60"
              height="40"
              rx="7"
              fill={allowLove ? '#FFE4E6' : '#FEF3C7'}
              stroke="#44403C"
              strokeWidth="2.2"
            />
            <path d="M6 11 L34 31 L62 11" stroke="#44403C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            {allowLove ? (
              <path
                d="M34 35 C29 30, 25 26, 27 22 C29 19, 32 20, 34 23 C36 20, 39 19, 41 22 C43 26, 39 30, 34 35 Z"
                fill="#F43F5E"
                stroke="#44403C"
                strokeWidth="1.6"
              />
            ) : (
              <circle cx="34" cy="29" r="5" fill="#34D399" stroke="#44403C" strokeWidth="1.8" />
            )}
          </svg>

          {/* 7. INTERLOCKING RINGS / SATURN PLANET OR HEART DOODLE (UPPER RIGHT-MID) */}
          {variant === 'wedding' ? (
            <svg
              className="absolute top-[28%] right-[2%] sm:right-[5%] w-13 h-12 sm:w-17 sm:h-15 animate-float-gentle"
              style={{ animationDelay: '0.7s' }}
              viewBox="0 0 72 60"
              fill="none"
            >
              <circle cx="27" cy="36" r="14" stroke="#D97706" strokeWidth="3.2" fill="#FEF3C7" fillOpacity="0.45" />
              <circle cx="45" cy="36" r="14" stroke="#E11D48" strokeWidth="3.2" fill="#FFE4E6" fillOpacity="0.45" />
              <polygon points="45,14 51,20 45,24 39,20" fill="#93C5FD" stroke="#44403C" strokeWidth="1.8" />
            </svg>
          ) : allowLove ? (
            <svg
              className="absolute top-[28%] right-[2%] sm:right-[5%] w-12 h-12 sm:w-16 sm:h-16 animate-float-gentle"
              style={{ animationDelay: '0.7s' }}
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M32 52 C16 41, 8 29, 13 19 C17 11, 27 12, 32 20 C37 12, 47 11, 51 19 C56 29, 48 41, 32 52 Z"
                fill="#FDA4AF"
                fillOpacity="0.8"
                stroke="#44403C"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            /* Cute ringed Saturn planet doodle */
            <svg
              className="absolute top-[28%] right-[2%] sm:right-[5%] w-14 h-12 sm:w-18 sm:h-15 animate-float-gentle"
              style={{ animationDelay: '0.7s' }}
              viewBox="0 0 76 56"
              fill="none"
            >
              <circle cx="38" cy="28" r="14" fill="#BAE6FD" stroke="#44403C" strokeWidth="2.2" />
              <ellipse
                cx="38"
                cy="29"
                rx="28"
                ry="7"
                transform="rotate(-16 38 29)"
                stroke="#44403C"
                strokeWidth="2.2"
                fill="none"
              />
            </svg>
          )}

          {/* 8. BOTTOM-LEFT COFFEE CUP WITH ANIMATED STEAM */}
          <svg
            className="absolute bottom-[8%] left-[3%] sm:left-[6%] w-12 h-14 sm:w-16 sm:h-18 animate-float-slow"
            viewBox="0 0 64 72"
            fill="none"
          >
            <path d="M22 18 C19 13, 25 9, 22 4" stroke="#78716C" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M33 18 C30 13, 36 9, 33 4" stroke="#78716C" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M12 26 H44 V46 C44 55 37 62 28 62 C19 62 12 55 12 46 Z"
              fill="#FDE68A"
              stroke="#44403C"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M44 31 H50 C54 31 57 34 57 38 C57 42 54 45 50 45 H44"
              stroke="#44403C"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M8 63 H48" stroke="#44403C" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* 9. BOTTOM-RIGHT CUTE CAMERA / POLAROID DOODLE */}
          <svg
            className="absolute bottom-[9%] right-[3%] sm:right-[6%] w-13 h-12 sm:w-17 sm:h-15 animate-float-reverse"
            viewBox="0 0 68 58"
            fill="none"
          >
            <rect x="6" y="16" width="56" height="36" rx="8" fill="#A7F3D0" stroke="#44403C" strokeWidth="2.2" />
            <path d="M22 16 L26 9 H42 L46 16" fill="#FDE68A" stroke="#44403C" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="34" cy="34" r="10" fill="#FFFFFF" stroke="#44403C" strokeWidth="2.2" />
            <circle cx="34" cy="34" r="5" fill="#F472B6" />
            <circle cx="51" cy="24" r="2.5" fill="#FBBF24" />
          </svg>

          {/* 10. LOWER SPARKLE STARS */}
          <svg
            className="absolute bottom-[23%] left-[9%] sm:left-[14%] w-5 h-5 sm:w-7 sm:h-7 animate-pop-sparkle"
            style={{ animationDelay: '0.6s' }}
            viewBox="0 0 28 28"
            fill="none"
          >
            <path
              d="M14 2 L17.2 10.8 L26 14 L17.2 17.2 L14 26 L10.8 17.2 L2 14 L10.8 10.8 Z"
              fill="#6EE7B7"
              stroke="#44403C"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            className="absolute bottom-[22%] right-[10%] sm:right-[14%] w-6 h-6 sm:w-8 sm:h-8 animate-pop-sparkle"
            style={{ animationDelay: '1.9s' }}
            viewBox="0 0 28 28"
            fill="none"
          >
            <path
              d="M14 2 L17.2 10.8 L26 14 L17.2 17.2 L14 26 L10.8 17.2 L2 14 L10.8 10.8 Z"
              fill="#FCD34D"
              stroke="#44403C"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

      {/* 11. RICH / SUPER-RAMAI EXTRA LAYER: RIBBONS, MUSIC NOTES, LIGHTNING, BLOSSOMS, SPIRALS & CONFETTI */}
      {isRich && (
        <>
          {/* Left Mid Squiggle Confetti Ribbon */}
          <svg
            className="absolute top-[41%] left-[1%] sm:left-[3%] w-10 h-20 sm:w-14 sm:h-26 text-emerald-600/75 animate-float-slow"
            viewBox="0 0 60 110"
            fill="none"
          >
            <path
              d="M14 8 C42 22, 6 40, 34 54 C56 66, 8 84, 36 100"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Right Mid Squiggle Confetti Ribbon */}
          <svg
            className="absolute top-[39%] right-[1%] sm:right-[3%] w-10 h-20 sm:w-14 sm:h-26 text-rose-500/75 animate-float-reverse"
            viewBox="0 0 60 110"
            fill="none"
          >
            <path
              d="M46 8 C18 22, 52 40, 26 54 C6 66, 48 84, 22 100"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Floating Music Notes (Left & Right) */}
          <svg
            className="absolute top-[56%] left-[2%] sm:left-[6%] w-9 h-9 sm:w-12 sm:h-12 animate-swing-doodle"
            style={{ animationDelay: '1.3s' }}
            viewBox="0 0 48 48"
            fill="none"
          >
            <path d="M18 35 V13 L38 9 V31" stroke="#44403C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="14" cy="36" r="5.5" fill="#93C5FD" stroke="#44403C" strokeWidth="2.2" />
            <circle cx="34" cy="32" r="5.5" fill="#FDE68A" stroke="#44403C" strokeWidth="2.2" />
          </svg>

          {/* Cute Ribbon Bow Doodle */}
          <svg
            className="absolute top-[55%] right-[2%] sm:right-[6%] w-10 h-10 sm:w-13 sm:h-13 animate-wiggle-slow"
            style={{ animationDelay: '0.5s' }}
            viewBox="0 0 56 48"
            fill="none"
          >
            <path
              d="M28 22 C18 10, 6 12, 8 23 C10 32, 20 30, 28 22 Z"
              fill="#FBCFE8"
              stroke="#44403C"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M28 22 C38 10, 50 12, 48 23 C46 32, 36 30, 28 22 Z"
              fill="#FBCFE8"
              stroke="#44403C"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M25 25 L16 41 M31 25 L40 41" stroke="#F43F5E" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="28" cy="22" r="4.5" fill="#FB7185" stroke="#44403C" strokeWidth="2" />
          </svg>

          {/* Lightning Bolt Sticker (Ado vibe) */}
          <svg
            className="absolute top-[71%] left-[3%] sm:left-[8%] w-8 h-10 sm:w-11 sm:h-13 animate-float-gentle"
            style={{ animationDelay: '2.1s' }}
            viewBox="0 0 44 54"
            fill="none"
          >
            <polygon
              points="26,4 8,30 22,30 17,50 37,23 23,23"
              fill="#FDE047"
              stroke="#44403C"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>

          {/* Cherry Blossom Sticker (Dinda vibe) */}
          <svg
            className="absolute top-[70%] right-[3%] sm:right-[8%] w-9 h-9 sm:w-12 sm:h-12 animate-spin-slow"
            style={{ animationDuration: '18s' }}
            viewBox="0 0 56 56"
            fill="none"
          >
            <g stroke="#44403C" strokeWidth="1.9">
              <circle cx="28" cy="14" r="9" fill="#FDA4AF" />
              <circle cx="41" cy="24" r="9" fill="#FDA4AF" />
              <circle cx="36" cy="39" r="9" fill="#FDA4AF" />
              <circle cx="20" cy="39" r="9" fill="#FDA4AF" />
              <circle cx="15" cy="24" r="9" fill="#FDA4AF" />
              <circle cx="28" cy="28" r="6" fill="#FEF08A" />
            </g>
          </svg>

          {/* Spiral Swirls & Mini Hearts */}
          <svg
            className="absolute bottom-[4%] left-[21%] sm:left-[26%] w-11 h-11 sm:w-14 sm:h-14 text-amber-600/70 animate-float-reverse"
            viewBox="0 0 50 50"
            fill="none"
          >
            <path
              d="M25 25 m-2 0 a 2,2 0 1,0 4,0 a 5,5 0 1,0 -10,0 a 9,9 0 1,0 18,0 a 13,13 0 1,0 -26,0"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {allowLove ? (
            <svg
              className="absolute bottom-[5%] right-[21%] sm:right-[26%] w-10 h-10 sm:w-13 sm:h-13 animate-wiggle-slow"
              style={{ animationDelay: '1.4s' }}
              viewBox="0 0 46 46"
              fill="none"
            >
              <path
                d="M23 38 C11 29, 6 20, 10 13 C13 7, 20 8, 23 14 C26 8, 33 7, 36 13 C40 20, 35 29, 23 38 Z"
                fill="#FECDD3"
                stroke="#44403C"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            /* Sketchbook Crown Doodle */
            <svg
              className="absolute bottom-[5%] right-[21%] sm:right-[26%] w-11 h-10 sm:w-14 sm:h-12 animate-wiggle-slow"
              style={{ animationDelay: '1.4s' }}
              viewBox="0 0 54 44"
              fill="none"
            >
              <path
                d="M8 34 L6 14 L19 23 L27 9 L35 23 L48 14 L46 34 Z"
                fill="#FDE68A"
                stroke="#44403C"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </>
      )}

      {/* 12. EXTRA CONFETTI DOTS & MINI STARS IN SUPER-RAMAI */}
      {isSuperRich && (
        <>
          {allowLove ? (
            <svg
              className="absolute top-[4%] left-[44%] w-8 h-8 sm:w-10 sm:h-10 animate-float-gentle"
              style={{ animationDelay: '0.9s' }}
              viewBox="0 0 40 40"
              fill="none"
            >
              <path
                d="M20 33 C10 26, 5 18, 8 12 C11 6, 17 7, 20 12 C23 7, 29 6, 32 12 C35 18, 30 26, 20 33 Z"
                fill="#FDE68A"
                stroke="#44403C"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              className="absolute top-[4%] left-[44%] w-8 h-8 sm:w-10 sm:h-10 animate-pop-sparkle"
              style={{ animationDelay: '0.9s' }}
              viewBox="0 0 36 36"
              fill="none"
            >
              <polygon
                points="18,3 22,14 33,18 22,22 18,33 14,22 3,18 14,14"
                fill="#A7F3D0"
                stroke="#44403C"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          )}

          <svg
            className="hidden sm:block absolute top-[35%] left-[12%] w-7 h-7 animate-pop-sparkle"
            style={{ animationDelay: '2.2s' }}
            viewBox="0 0 28 28"
            fill="none"
          >
            <circle cx="8" cy="8" r="3.5" fill="#FB7185" stroke="#44403C" strokeWidth="1.5" />
            <circle cx="20" cy="12" r="2.8" fill="#FBBF24" stroke="#44403C" strokeWidth="1.5" />
            <circle cx="12" cy="21" r="3" fill="#34D399" stroke="#44403C" strokeWidth="1.5" />
          </svg>

          <svg
            className="hidden sm:block absolute top-[36%] right-[12%] w-7 h-7 animate-pop-sparkle"
            style={{ animationDelay: '0.4s' }}
            viewBox="0 0 28 28"
            fill="none"
          >
            <circle cx="20" cy="8" r="3.5" fill="#60A5FA" stroke="#44403C" strokeWidth="1.5" />
            <circle cx="8" cy="13" r="2.8" fill="#F472B6" stroke="#44403C" strokeWidth="1.5" />
            <circle cx="17" cy="21" r="3" fill="#FBBF24" stroke="#44403C" strokeWidth="1.5" />
          </svg>

          {/* Second Mini Paper Plane at Bottom Center-Left */}
          <svg
            className="hidden md:block absolute bottom-[15%] left-[18%] w-16 h-12 text-rose-500/70 animate-fly-plane"
            style={{ animationDelay: '2.8s' }}
            viewBox="0 0 90 64"
            fill="none"
          >
            <path d="M6 52 Q 30 42, 54 24" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
            <path d="M52 22 L78 12 L62 36 L57 26 Z" fill="#FECDD3" stroke="#44403C" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </div>
  );
}
