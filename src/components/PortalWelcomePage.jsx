import React, { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { INITIAL_PORTAL_DATA, DEFAULT_SITE_SETTINGS, isPathEnabled } from '../data/portalInitialData';
import { AnimatedDoodleBackground } from './AnimatedDoodleBackground';

const CARD_THEME_MAP = {
  rose: {
    cardBg: 'from-amber-50/95 via-rose-50/90 to-orange-50/95',
    badgeBg: 'bg-rose-500 text-white rotate-1 sm:rotate-2',
    titleHover: 'group-hover:text-rose-600',
    subtitleColor: 'text-amber-900',
    ctaBg: 'bg-stone-900 text-amber-200 group-hover:bg-rose-500 group-hover:text-white',
  },
  emerald: {
    cardBg: 'from-emerald-50/95 via-stone-50/90 to-teal-50/95',
    badgeBg: 'bg-emerald-600 text-white -rotate-1 sm:-rotate-2',
    titleHover: 'group-hover:text-emerald-700',
    subtitleColor: 'text-stone-700',
    ctaBg: 'bg-stone-900 text-white group-hover:bg-emerald-600',
  },
  sky: {
    cardBg: 'from-sky-50/95 via-indigo-50/85 to-cyan-50/95',
    badgeBg: 'bg-sky-600 text-white rotate-1 sm:rotate-2',
    titleHover: 'group-hover:text-sky-700',
    subtitleColor: 'text-sky-900',
    ctaBg: 'bg-stone-900 text-white group-hover:bg-sky-600',
  },
};

const SHORTCUT_STYLE_MAP = {
  white: 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300',
  amber: 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300',
  rose: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300',
  emerald: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300',
};

function resolvePosY(explicitVal, legacyCrop, fallbackVal) {
  if (typeof explicitVal === 'number' && !Number.isNaN(explicitVal)) return explicitVal;
  if (legacyCrop === 'top') return 16;
  if (legacyCrop === 'bottom') return 82;
  if (legacyCrop === 'center') return 45;
  return fallbackVal;
}

export function PortalWelcomePage({ navigateTo, portalData, weddingData, rielData, adindaData, siteSettings }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const visibility = { ...DEFAULT_SITE_SETTINGS, ...(siteSettings || {}) };

  const rawAvatars = portalData?.avatars || {};
  const cfg = {
    avatars: { ...INITIAL_PORTAL_DATA.avatars, ...rawAvatars },
    hero: { ...INITIAL_PORTAL_DATA.hero, ...(portalData?.hero || {}) },
    cards: Array.isArray(portalData?.cards) && portalData.cards.length > 0 ? portalData.cards : INITIAL_PORTAL_DATA.cards,
    shortcuts: Array.isArray(portalData?.shortcuts) ? portalData.shortcuts : INITIAL_PORTAL_DATA.shortcuts,
    customSections: Array.isArray(portalData?.customSections) ? portalData.customSections : [],
    background: { ...INITIAL_PORTAL_DATA.background, ...(portalData?.background || {}) },
  };

  // Resolve visible cards dynamically according to enabled/disabled websites
  const visibleCards = cfg.cards.reduce((acc, card) => {
    if (!card || card.visible === false) return acc;
    const rawTarget = String(card.targetRoute || '').trim().toLowerCase();
    const isPortfolioCard =
      card.id === 'porto' || rawTarget.startsWith('/ado') || rawTarget.startsWith('/adin');

    if (isPortfolioCard) {
      const adoOn = visibility.ado !== false;
      const adinOn = visibility.adin !== false;
      if (!adoOn && !adinOn) return acc;
      let resolvedRoute = card.targetRoute;
      let resolvedLabel = card.pathLabel;
      if (!adoOn && adinOn) {
        resolvedRoute = '/adin';
        resolvedLabel = '/adin';
      } else if (adoOn && !adinOn) {
        resolvedRoute = '/ado';
        resolvedLabel = '/ado';
      }
      acc.push({ ...card, targetRoute: resolvedRoute, pathLabel: resolvedLabel });
      return acc;
    }

    if (!isPathEnabled(card.targetRoute, visibility)) return acc;
    acc.push(card);
    return acc;
  }, []);

  const visibleShortcuts = cfg.shortcuts.filter(
    (sc) => sc && sc.visible !== false && isPathEnabled(sc.path, visibility)
  );

  const groomName =
    cfg.avatars.groomName?.trim() || weddingData?.couple?.groom?.shortName || rielData?.profile?.shortName || 'Ado';
  const brideName =
    cfg.avatars.brideName?.trim() || weddingData?.couple?.bride?.shortName || adindaData?.profile?.shortName || 'Adinda';
  const groomAvatar =
    cfg.avatars.groomPhoto?.trim() || rielData?.profile?.avatarUrl || weddingData?.couple?.groom?.photo || '/uploads/riel-avatar.jpg';
  const brideAvatar =
    cfg.avatars.bridePhoto?.trim() || adindaData?.profile?.avatarUrl || weddingData?.couple?.bride?.photo || '/uploads/adinda-avatar.jpg';

  const groomPosX = typeof rawAvatars.groomPosX === 'number' ? rawAvatars.groomPosX : 50;
  const groomPosY = resolvePosY(rawAvatars.groomPosY, rawAvatars.groomCrop, 42);
  const groomScale = typeof rawAvatars.groomScale === 'number' ? rawAvatars.groomScale : 1.04;

  const bridePosX = typeof rawAvatars.bridePosX === 'number' ? rawAvatars.bridePosX : 50;
  const bridePosY = resolvePosY(rawAvatars.bridePosY, rawAvatars.brideCrop, 16);
  const brideScale = typeof rawAvatars.brideScale === 'number' ? rawAvatars.brideScale : 1.28;

  const showAvatarsMaster = cfg.avatars.showAvatars !== false;
  const showGroom = showAvatarsMaster && cfg.avatars.showGroom !== false;
  const showBride = showAvatarsMaster && cfg.avatars.showBride !== false;
  const enableHoverZoom = cfg.avatars.enableHoverZoom !== false;
  const hoverZoomScale = Number(cfg.avatars.hoverZoomScale) || 1.32;

  const density = cfg.background.artDensity || 'super_ramai';
  const artSpeed = cfg.background.artSpeed || 'normal';
  const showAnimatedArt = cfg.background.showAnimatedArt !== false;
  const showLoveDoodles = cfg.background.showLoveDoodles === true;
  const showDotGrid = cfg.background.showDotGrid !== false;
  const connectorMode = rawAvatars.connectorMode || 'none';
  const connectorSymbol = cfg.avatars.connectorSymbol || '✨';
  const connectorLogoUrl = (cfg.avatars.connectorLogoUrl || '').trim();
  const topConnectorNote = typeof rawAvatars.connectorMode === 'string' ? (cfg.avatars.connectorEmoji || '') : '';

  const openDestination = (target) => {
    const dest = String(target || '/').trim();
    if (/^https?:\/\//i.test(dest)) {
      window.open(dest, '_blank', 'noopener,noreferrer');
    } else {
      navigateTo(dest.startsWith('/') ? dest : `/${dest}`);
    }
  };

  const visibleCustomSections = cfg.customSections.filter((s) => s && s.visible !== false);

  return (
    <div
      className={`min-h-screen bg-[#FDFBF7] ${showDotGrid ? 'bg-doodle-grid' : ''} text-stone-800 relative overflow-x-hidden flex flex-col justify-between selection:bg-stone-900 selection:text-amber-100`}
    >
      {/* Rich Animated Hand-Drawn Doodle Background */}
      <AnimatedDoodleBackground
        enabled={showAnimatedArt}
        density={density}
        speed={artSpeed}
        showLoveDoodles={showLoveDoodles}
        variant="portal"
      />

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-6 py-5 sm:py-9 flex-1 flex flex-col items-center justify-center text-center">

        {/* DYNAMIC COUPLE AVATAR DUO HEADER (CAN BE ENABLED/DISABLED IN /admin) */}
        {(showGroom || showBride) && (
          <div className="relative mb-6 sm:mb-7">
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              {/* Ado Avatar */}
              {showGroom && (
                <div
                  className={`laptop-hd-avatar-slot relative group ${visibility.ado !== false ? 'cursor-pointer' : 'cursor-default'}`}
                  onClick={() => visibility.ado !== false && navigateTo('/ado')}
                >
                  <div
                    style={enableHoverZoom ? { '--hd-hover-scale': hoverZoomScale } : undefined}
                    className={`w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 p-1.5 rounded-3xl border-[3px] border-stone-900 bg-white doodle-shadow -rotate-2 ${
                      enableHoverZoom
                        ? 'laptop-hd-zoom-card'
                        : 'group-hover:rotate-0 transition-transform duration-300'
                    }`}
                  >
                    <div className="w-full h-full rounded-[18px] sm:rounded-2xl overflow-hidden bg-emerald-50">
                      <img
                        src={groomAvatar}
                        alt={groomName}
                        decoding="sync"
                        fetchpriority="high"
                        style={{
                          objectPosition: `${groomPosX}% ${groomPosY}%`,
                          transform: `scale(${groomScale})`,
                        }}
                        className="hd-photo-crisp w-full h-full object-cover transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <span className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3 sm:px-3.5 py-0.5 rounded-full bg-stone-900 text-amber-300 text-[11px] sm:text-xs font-black border-2 border-white doodle-shadow">
                    {cfg.avatars.groomEmoji} {groomName}
                  </span>
                </div>
              )}

              {/* Dynamic Center Connector Logo / Symbol (Hidden by default when connectorMode === 'none') */}
              {showGroom && showBride && connectorMode !== 'none' && (
                <div className="relative flex items-center justify-center shrink-0">
                  {connectorMode === 'logo' && connectorLogoUrl ? (
                    <div className="w-12 h-12 sm:w-15 sm:h-15 p-1.5 rounded-2xl bg-white border-2 border-stone-900 doodle-shadow flex items-center justify-center overflow-hidden">
                      <img
                        src={connectorLogoUrl}
                        alt="Logo Portal"
                        decoding="sync"
                        className="hd-photo-crisp w-full h-full object-contain"
                      />
                    </div>
                  ) : connectorMode === 'heart' ? (
                    <div className="p-2.5 sm:p-3 rounded-full bg-white border-2 border-stone-900 doodle-shadow animate-pulse text-rose-500">
                      <Heart className="w-4 h-4 sm:w-6 sm:h-6 fill-rose-500" />
                    </div>
                  ) : (
                    <div className="min-w-[40px] h-10 sm:min-w-[48px] sm:h-12 px-2.5 rounded-2xl bg-white border-2 border-stone-900 doodle-shadow flex items-center justify-center text-base sm:text-xl font-black text-stone-900 animate-float-slow">
                      {connectorSymbol}
                    </div>
                  )}
                  {topConnectorNote && (
                    <span className="absolute -top-4 text-xs sm:text-sm animate-bounce">{topConnectorNote}</span>
                  )}
                </div>
              )}

              {/* Dinda Avatar */}
              {showBride && (
                <div
                  className={`laptop-hd-avatar-slot relative group ${visibility.adin !== false ? 'cursor-pointer' : 'cursor-default'}`}
                  onClick={() => visibility.adin !== false && navigateTo('/adin')}
                >
                  <div
                    style={enableHoverZoom ? { '--hd-hover-scale': hoverZoomScale } : undefined}
                    className={`w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 p-1.5 rounded-3xl border-[3px] border-stone-900 bg-white doodle-shadow rotate-2 ${
                      enableHoverZoom
                        ? 'laptop-hd-zoom-card'
                        : 'group-hover:rotate-0 transition-transform duration-300'
                    }`}
                  >
                    <div className="w-full h-full rounded-[18px] sm:rounded-2xl overflow-hidden bg-rose-50">
                      <img
                        src={brideAvatar}
                        alt={brideName}
                        decoding="sync"
                        fetchpriority="high"
                        style={{
                          objectPosition: `${bridePosX}% ${bridePosY}%`,
                          transform: `scale(${brideScale})`,
                        }}
                        className="hd-photo-crisp w-full h-full object-cover transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <span className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3 sm:px-3.5 py-0.5 rounded-full bg-rose-500 text-white text-[11px] sm:text-xs font-black border-2 border-white doodle-shadow">
                    {cfg.avatars.brideEmoji} {brideName}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* CUTE COMPACT SPEECH BUBBLE & PLAYFUL TYPOGRAPHY */}
        <div className="inline-flex items-center gap-1.5 max-w-[94vw] px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/95 border-2 border-stone-800 doodle-shadow text-[11px] sm:text-sm font-bold text-stone-800 mb-2 sm:mb-2.5 animate-float-slow">
          {cfg.hero.speechEmojiLeft && <span>{cfg.hero.speechEmojiLeft}</span>}
          <span className="font-doodle text-sm sm:text-lg leading-none font-bold text-stone-900">{cfg.hero.speechBubble}</span>
          {cfg.hero.speechEmojiRight && <span>{cfg.hero.speechEmojiRight}</span>}
        </div>

        <h1 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-stone-900 mb-1.5 sm:mb-2 leading-tight">
          {cfg.hero.headlinePrefix}{' '}
          {cfg.hero.headlineHighlight && (
            <span className="relative inline-block px-1">
              <span className="relative z-10 text-rose-600 font-doodle text-2xl sm:text-4xl md:text-5xl font-bold">
                {cfg.hero.headlineHighlight}
              </span>
              <svg className="absolute -bottom-1 left-0 w-full h-2.5 text-amber-300/90 -z-0" viewBox="0 0 120 12" preserveAspectRatio="none" fill="none">
                <path d="M2 8 Q 30 2, 60 7 T 118 6" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          )}{' '}
          {cfg.hero.headlineSuffix}
        </h1>
        <p className="max-w-md text-stone-600 text-[11px] sm:text-sm font-medium mb-4 sm:mb-7 leading-snug">
          {cfg.hero.subtitle}
        </p>

        {/* TWO BIG INTERACTIVE CARDS: SIDE-BY-SIDE (KANAN KIRI) ON MOBILE */}
        {visibleCards.length > 0 ? (
          <div
            className={`grid gap-2 sm:gap-6 md:gap-8 w-full text-left items-stretch ${
              visibleCards.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-2 max-w-4xl'
            }`}
          >
            {visibleCards.map((card, idx) => {
              const palette = CARD_THEME_MAP[card.colorTheme] || (idx === 0 ? CARD_THEME_MAP.rose : CARD_THEME_MAP.emerald);
              return (
                <div
                  key={card.id || idx}
                  onClick={() => openDestination(card.targetRoute)}
                  onMouseEnter={() => setHoveredCard(card.id || idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative p-3 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${palette.cardBg} backdrop-blur-[2px] border-2 sm:border-[3px] border-stone-900 doodle-shadow sm:doodle-shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between ${
                    hoveredCard === (card.id || idx) ? 'scale-[1.01]' : ''
                  }`}
                >
                  {card.badge && (
                    <div className={`absolute -top-2.5 sm:-top-3.5 right-2 sm:right-6 px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full ${palette.badgeBg} text-[8px] sm:text-[11px] font-black uppercase tracking-wider border sm:border-2 border-stone-900 doodle-shadow group-hover:rotate-0 transition-transform`}>
                      {card.badge}
                    </div>
                  )}

                  <div>
                    <div className="w-8 h-8 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border sm:border-2 border-stone-900 doodle-shadow flex items-center justify-center text-lg sm:text-3xl mb-2 sm:mb-4 group-hover:scale-110 transition-transform">
                      {card.icon}
                    </div>
                    <h2 className={`text-xs sm:text-2xl md:text-3xl font-black text-stone-900 mb-0.5 leading-tight ${palette.titleHover} transition-colors`}>
                      {card.title}
                    </h2>
                    <p className={`font-heading text-[10px] sm:text-lg md:text-xl ${palette.subtitleColor} mb-1 sm:mb-2 font-bold leading-tight line-clamp-1`}>
                      {card.subtitle}
                    </p>
                    <p className="text-[9px] sm:text-xs md:text-sm text-stone-600 font-medium leading-snug sm:leading-relaxed mb-2.5 sm:mb-5 line-clamp-2 sm:line-clamp-none">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-4 border-t border-stone-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                    <span className="text-[9px] sm:text-xs font-mono font-bold text-stone-500">
                      {card.pathLabel}
                    </span>
                    <span className={`px-2 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl ${palette.ctaBg} text-[9px] sm:text-xs font-black border border-stone-900 doodle-shadow transition-all flex items-center justify-center gap-1`}>
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="max-w-md mx-auto p-5 rounded-3xl bg-white/95 border-2 border-stone-900 doodle-shadow text-center space-y-1.5">
            <p className="text-sm font-black text-stone-900">Belum Ada Halaman Publik Aktif</p>
            <p className="text-xs text-stone-600">Seluruh tujuan website sedang dinonaktifkan sementara oleh pemilik.</p>
          </div>
        )}

        {/* QUICK SHORTCUT PILLS (Hidden by default; toggleable in /admin) */}
        {cfg.background.showShortcuts === true && visibleShortcuts.length > 0 && (
          <div className="mt-4 sm:mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
            {visibleShortcuts.map((sc, idx) => (
              <button
                key={sc.id || idx}
                type="button"
                onClick={() => openDestination(sc.path)}
                className={`px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-bold border doodle-shadow transition-transform hover:scale-105 cursor-pointer ${
                  SHORTCUT_STYLE_MAP[sc.style] || SHORTCUT_STYLE_MAP.white
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        )}

        {/* DYNAMIC PORTAL CUSTOM SECTIONS (IF ADDED VIA /admin) */}
        {visibleCustomSections.length > 0 && (
          <div className="mt-5 sm:mt-8 w-full max-w-4xl space-y-3 sm:space-y-4">
            {visibleCustomSections.map((sec, idx) => (
              <div
                key={sec.id || idx}
                className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/95 border-2 border-stone-900 doodle-shadow text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  {sec.badge && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 border border-stone-800 text-[10px] font-black text-stone-800">
                      {sec.badge}
                    </span>
                  )}
                  <h3 className="text-sm sm:text-lg font-black text-stone-900">{sec.title}</h3>
                  {sec.content && <p className="text-xs sm:text-sm text-stone-600 font-medium">{sec.content}</p>}
                </div>
                {sec.ctaLabel && sec.ctaPath && isPathEnabled(sec.ctaPath, visibility) && (
                  <button
                    type="button"
                    onClick={() => openDestination(sec.ctaPath)}
                    className="shrink-0 px-4 py-2 rounded-xl bg-stone-900 text-amber-200 text-xs font-black border border-stone-900 doodle-shadow hover:bg-rose-500 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-center"
                  >
                    <span>{sec.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CLEAN FOOTER: NO PUBLIC CMS ADMIN LOGIN BUTTON */}
      <footer className="relative z-10 py-3 sm:py-5 border-t border-stone-800/10 bg-white/60 backdrop-blur-[2px] text-center text-[10px] sm:text-xs font-bold text-stone-500">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center">
          <span>{cfg.background.footerText}</span>
        </div>
      </footer>
    </div>
  );
}
