import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Heart,
  Home,
  MapPin,
  Sparkles,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { AnimatedDoodleBackground } from './AnimatedDoodleBackground';

export function WeddingApp({ data: weddingData, navigateTo, audioRef: externalAudioRef, manualPauseRef: externalManualPauseRef, autoOpen = false, showHomeButton = true }) {
  const [isLoaded, setIsLoaded] = useState(Boolean(autoOpen));
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [singlePreviewPhoto, setSinglePreviewPhoto] = useState(null);
  const [copiedBank, setCopiedBank] = useState(null);
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00', finished: false });
  const [invitedGuest] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('to') || params.get('tamu') || '').trim();
      return raw.slice(0, 80);
    } catch (e) {
      return '';
    }
  });
  const [rsvpForm, setRsvpForm] = useState(() => {
    let guestInit = '';
    try {
      const params = new URLSearchParams(window.location.search);
      guestInit = (params.get('to') || params.get('tamu') || '').trim().slice(0, 80);
    } catch (e) {}
    return { name: guestInit, attendance: 'yes', guests: 1, message: '' };
  });

  const localAudioRef = useRef(null);
  const resolvedAudioRef = externalAudioRef || localAudioRef;
  const localManualPauseRef = useRef(false);
  const resolvedManualPauseRef = externalManualPauseRef || localManualPauseRef;
  const scopeRef = useRef(null);

  const galleryPhotos = weddingData?.gallery?.photos || [];
  const activeLightboxPhoto = lightboxIdx !== null && galleryPhotos[lightboxIdx] ? galleryPhotos[lightboxIdx] : null;

  // Automatically open cover if user navigated here via a Portal button click
  useEffect(() => {
    if (autoOpen) {
      setIsLoaded(true);
    }
  }, [autoOpen]);

  // Sync UI state honestly with actual HTMLAudioElement state + bulletproof Chrome autoplay unlocker
  useEffect(() => {
    const audio = resolvedAudioRef.current;
    if (!audio) return;

    audio.volume = 0.72;
    audio.muted = false;
    setIsPlaying(!audio.paused);

    const onPlay = () => setIsPlaying(!audio.paused);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('playing', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onPause);

    const gestureEvents = ['click', 'pointerdown', 'mousedown', 'touchend', 'keydown'];

    const cleanupGestureListeners = () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, unlockOnGesture, true);
        document.removeEventListener(evt, unlockOnGesture, true);
      });
    };

    const tryPlayNow = () => {
      if (resolvedManualPauseRef.current) return;
      if (!audio.paused) {
        setIsPlaying(true);
        cleanupGestureListeners();
        return;
      }
      audio.volume = 0.72;
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setIsPlaying(true);
            cleanupGestureListeners();
          })
          .catch(() => {
            // Keep real-gesture listeners active until Chrome receives a valid activation event
          });
      }
    };

    function unlockOnGesture(evt) {
      if (evt?.target?.closest?.('[data-music-toggle="true"]')) return;
      tryPlayNow();
    }

    // Attempt immediate playback on mount
    tryPlayNow();

    // Register capture-phase listeners ONLY on valid Chrome user-activation events (NEVER scroll!)
    gestureEvents.forEach((evt) => {
      window.addEventListener(evt, unlockOnGesture, { capture: true, passive: true });
      document.addEventListener(evt, unlockOnGesture, { capture: true, passive: true });
    });

    return () => {
      cleanupGestureListeners();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('playing', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onPause);
    };
  }, [weddingData?.musicUrl, resolvedAudioRef, resolvedManualPauseRef]);

  // Handle manual audio play/pause toggle
  const toggleAudio = (e) => {
    e.stopPropagation();
    const audio = resolvedAudioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      resolvedManualPauseRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      resolvedManualPauseRef.current = false;
      audio.volume = 0.72;
      audio.muted = false;
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  // Open Invitation Handler from Cover Screen (synchronously consumes Chrome click gesture)
  const handleOpenInvitation = () => {
    resolvedManualPauseRef.current = false;
    const audio = resolvedAudioRef.current;
    if (audio) {
      audio.volume = 0.72;
      audio.muted = false;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setIsPlaying(true)).catch(() => {});
      }
    }
    setIsLoaded(true);
  };

  // Scroll Reveal Observer for sections
  useEffect(() => {
    const rootEl = scopeRef.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') return;
    const targets = rootEl.querySelectorAll('[data-nikah-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('nikah-in-view');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [weddingData?.customSections?.length, isLoaded]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIdx === null || galleryPhotos.length === 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev + 1) % galleryPhotos.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, galleryPhotos.length]);

  // Countdown timer
  useEffect(() => {
    const target = new Date(weddingData?.targetCountdownDate || '2026-12-31T15:00:00').getTime();
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) {
        setCountdown({ days: '00', hours: '00', minutes: '00', seconds: '00', finished: true });
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
      setCountdown({ days: d, hours: h, minutes: m, seconds: s, finished: false });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [weddingData?.targetCountdownDate]);

  // Copy Bank Account handler
  const handleCopyBank = (accNum, bankName) => {
    try {
      navigator.clipboard.writeText(accNum);
    } catch (e) {}
    setCopiedBank(bankName);
    setTimeout(() => setCopiedBank(null), 3000);
  };

  // WhatsApp RSVP handler
  const sendWhatsAppRSVP = (e) => {
    e.preventDefault();
    if (!rsvpForm.name.trim()) {
      alert('Mohon isi nama tamu terlebih dahulu.');
      return;
    }
    const attendanceText = rsvpForm.attendance === 'yes' ? 'Hadir' : 'Tidak Hadir';
    const waNumber = (weddingData?.rsvp?.whatsappNumber || '6285162790669').replace(/[^0-9]/g, '');
    let text = `Halo ${weddingData?.couple?.groom?.shortName || 'Ado'} & ${weddingData?.couple?.bride?.shortName || 'Adinda'},%0A%0A`;
    text += `Saya *${encodeURIComponent(rsvpForm.name.trim())}* ingin mengonfirmasi undangan pernikahan kalian.%0A%0A`;
    text += `Status Kehadiran: *${attendanceText}*%0A`;
    text += `Jumlah Tamu: *${rsvpForm.guests} Orang*%0A%0A`;
    if (rsvpForm.message.trim()) {
      text += `Pesan & Doa:%0A"${encodeURIComponent(rsvpForm.message.trim())}"%0A%0A`;
    }
    text += `Terima kasih!`;
    window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const groomShort = weddingData?.couple?.groom?.shortName || 'Ado';
  const brideShort = weddingData?.couple?.bride?.shortName || 'Adinda';

  const enableHoverZoom = weddingData?.photoSettings?.enableHoverZoom !== false;
  const hoverZoomScale = Number(weddingData?.photoSettings?.hoverZoomScale) || 1.09;
  const badgePosition = weddingData?.photoSettings?.badgePosition || 'bottom-overlap';

  const showWeddingDoodles = weddingData?.doodleSettings?.showAnimatedDoodles !== false;
  const doodleDensity = weddingData?.doodleSettings?.density || 'super_ramai';
  const doodleSpeed = weddingData?.doodleSettings?.speed || 'normal';

  const coverPosX = typeof weddingData?.coverPhotoPosX === 'number' ? weddingData.coverPhotoPosX : 50;
  const coverPosY = typeof weddingData?.coverPhotoPosY === 'number' ? weddingData.coverPhotoPosY : 30;
  const coverScale = typeof weddingData?.coverPhotoScale === 'number' ? weddingData.coverPhotoScale : 1.0;

  const groomPosX = typeof weddingData?.couple?.groom?.posX === 'number' ? weddingData.couple.groom.posX : 50;
  const groomPosY = typeof weddingData?.couple?.groom?.posY === 'number' ? weddingData.couple.groom.posY : 34;
  const groomScale = typeof weddingData?.couple?.groom?.scale === 'number' ? weddingData.couple.groom.scale : 1.04;
  const groomBadge = weddingData?.couple?.groom?.badgeLabel || '🤵 Mempelai Pria';

  const bridePosX = typeof weddingData?.couple?.bride?.posX === 'number' ? weddingData.couple.bride.posX : 50;
  const bridePosY = typeof weddingData?.couple?.bride?.posY === 'number' ? weddingData.couple.bride.posY : 66;
  const brideScale = typeof weddingData?.couple?.bride?.scale === 'number' ? weddingData.couple.bride.scale : 1.08;
  const brideBadge = weddingData?.couple?.bride?.badgeLabel || '👰 Mempelai Wanita';

  const thankPosX = typeof weddingData?.thankYou?.posX === 'number' ? weddingData.thankYou.posX : 50;
  const thankPosY = typeof weddingData?.thankYou?.posY === 'number' ? weddingData.thankYou.posY : 38;
  const thankScale = typeof weddingData?.thankYou?.scale === 'number' ? weddingData.thankYou.scale : 1.0;

  return (
    <div
      ref={scopeRef}
      data-theme="doodle"
      className="wedding-scope min-h-screen relative overflow-x-hidden bg-[#fdfbf7] text-[#292524] selection:bg-stone-900 selection:text-amber-100"
      style={{ fontFamily: "'Kalam', 'Montserrat', cursive" }}
    >
      {/* Fallback Audio only if no external shared audio ref is passed */}
      {!externalAudioRef && (
        <audio
          id="nikah-bg-audio"
          ref={localAudioRef}
          src={weddingData?.musicUrl || '/uploads/nikah/flowers.mp3'}
          preload="auto"
          loop
          playsInline
        />
      )}

      {/* Paper Grain & Subtle Notebook Grid Layer */}
      <div className="paper-noise-layer pointer-events-none fixed inset-0 z-0" />

      {/* Floating Home / Kembali ke Beranda Button */}
      {showHomeButton && (
        <div className="fixed top-3 left-3 sm:top-5 sm:left-5 z-50 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (navigateTo) navigateTo('/');
              else window.location.href = '/';
            }}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-black shadow-lg backdrop-blur-md border-2 border-stone-800 bg-white/95 text-stone-900 hover:scale-105 active:scale-95 transition-all cursor-pointer doodle-shadow"
            title="Kembali ke Halaman Utama (Portal)"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-900" />
            <span>Home</span>
          </button>
        </div>
      )}

      {/* Top Desktop Quick-Jump Navigation Pill */}
      <nav className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border-2 border-stone-800 doodle-shadow text-xs font-bold text-stone-700">
        {[
          { id: 'hero-nikah', label: 'Beranda' },
          { id: 'mempelai-nikah', label: 'Mempelai' },
          { id: 'acara-nikah', label: 'Acara' },
          { id: 'galeri-nikah', label: 'Galeri' },
          { id: 'rsvp-nikah', label: 'RSVP' }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="px-3 py-1 rounded-full hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Floating Audio Control Pill (Honest Playing State + Equalizer) */}
      <button
        type="button"
        data-music-toggle="true"
        onClick={toggleAudio}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full border-2 border-stone-900 shadow-2xl transition-all cursor-pointer flex items-center gap-2 ${
          isPlaying
            ? 'bg-amber-400 hover:bg-amber-500 text-stone-900 doodle-shadow'
            : 'bg-stone-900/95 hover:bg-stone-900 text-amber-200 backdrop-blur-md doodle-shadow'
        }`}
        title={isPlaying ? 'Jeda Musik Latar' : 'Putar Musik Latar'}
        aria-label={isPlaying ? 'Jeda Musik Latar' : 'Putar Musik Latar'}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="eq-bars" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span className="hidden sm:inline text-xs font-black tracking-wide">Playing</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="text-[11px] sm:text-xs font-black tracking-wide">Putar Musik</span>
          </>
        )}
      </button>

      {/* Cattleya Orchid Cover Envelope Screen (Click anywhere to open + start music) */}
      <div
        onClick={handleOpenInvitation}
        style={{ backgroundColor: '#FDFBF7' }}
        className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#FDFBF7] bg-doodle-grid transition-all duration-700 px-4 cursor-pointer overflow-hidden ${
          isLoaded ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 pointer-events-auto scale-100'
        }`}
      >
        <AnimatedDoodleBackground
          enabled={showWeddingDoodles}
          density={doodleDensity}
          speed={doodleSpeed}
          variant="wedding"
        />
        <div className="theme-card p-7 sm:p-10 max-w-md w-full text-center space-y-5 relative z-10">
          <div className="washi-tape" />

          {/* Animated Orchid Motif */}
          <div className="relative inline-block pt-2">
            <svg viewBox="0 0 100 100" className="w-20 h-20 sm:w-24 sm:h-24 orchid-spinner mx-auto drop-shadow-md" fill="none">
              <path d="M50 20C40 -10 60 -10 50 20Z" fill="#fbcfe8" transform="rotate(45 50 50)" />
              <path d="M50 20C40 -10 60 -10 50 20Z" fill="#fbcfe8" transform="rotate(-45 50 50)" />
              <path d="M50 20C40 -10 60 -10 50 20Z" fill="#fbcfe8" transform="rotate(135 50 50)" />
              <path d="M50 20C40 -10 60 -10 50 20Z" fill="#fbcfe8" transform="rotate(-135 50 50)" />
              <path d="M50 30C25 30 10 50 50 50C90 50 75 30 50 30Z" fill="#f472b6" transform="rotate(90 50 50)" />
              <path d="M50 30C25 30 10 50 50 50C90 50 75 30 50 30Z" fill="#f472b6" transform="rotate(-90 50 50)" />
              <path d="M50 50C30 75 70 75 50 50Z" fill="#db2777" />
              <path d="M50 50C40 85 60 85 50 50Z" fill="#9d174d" />
              <circle cx="50" cy="50" r="4" fill="#fbbf24" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="inline-block px-3 py-0.5 rounded-full bg-amber-100 border border-stone-800 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-900">
              Undangan Pernikahan
            </span>
            <p className="text-sm sm:text-base text-stone-500 font-bold pt-1">The Wedding of</p>
            <h2 className="font-heading text-5xl sm:text-6xl font-bold text-[#b45309] leading-none">
              {groomShort} <span className="text-rose-500">&amp;</span> {brideShort}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-bold pt-1">
              {weddingData?.eventDateText || 'December 31, 2026'}
            </p>
          </div>

          {invitedGuest && (
            <div className="bg-amber-50/95 border-2 border-stone-800 rounded-2xl px-4 py-3 text-center doodle-shadow">
              <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Kepada Yth. Bapak/Ibu/Saudara/i:
              </p>
              <p className="font-heading text-2xl sm:text-3xl font-bold text-[#b45309] mt-0.5 break-words">
                {invitedGuest}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleOpenInvitation}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-stone-900 text-amber-200 text-xs sm:text-sm font-extrabold tracking-wider uppercase hover:bg-stone-800 hover:scale-105 active:scale-95 transition-all shadow-xl doodle-shadow border-2 border-stone-800 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>💌 Buka Undangan</span>
            <Sparkles className="w-4 h-4 text-amber-300" />
          </button>

          <p className="text-[11px] text-stone-500 font-medium">
            Ketuk tombol di atas untuk membuka undangan &amp; memutar musik
          </p>
        </div>
      </div>

      {/* Rich Animated Sketchbook Doodle Background Across Entire Wedding Page */}
      <AnimatedDoodleBackground
        enabled={showWeddingDoodles}
        density={doodleDensity}
        speed={doodleSpeed}
        variant="wedding"
        fixed
      />

      {/* Main Content */}
      <main className="relative z-10 pb-10">

        {/* 1. HERO SECTION (Editorial Split on Laptop, Compact Polaroid Stack on Mobile) */}
        <section id="hero-nikah" className="min-h-[92vh] sm:min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-10 pt-20 pb-12 sm:py-24 relative">
          <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left / Top: Polaroid Washi-Tape Hero Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[270px] sm:max-w-[330px] lg:max-w-[370px]">
                {/* Decorative corner sparkle behind frame */}
                <div className="hidden sm:block -top-6 -right-6 absolute text-amber-500/80 animate-float-slow pointer-events-none">
                  <Sparkles className="w-10 h-10" />
                </div>
                <div
                  onClick={() =>
                    setSinglePreviewPhoto({
                      url: weddingData?.coverPhoto || '/uploads/nikah/fotobersama1.jpeg',
                      caption: `${groomShort} & ${brideShort}`,
                    })
                  }
                  style={enableHoverZoom ? { '--hd-polaroid-scale': hoverZoomScale } : undefined}
                  className={`image-frame cursor-zoom-in -rotate-2 ${
                    enableHoverZoom ? 'laptop-hd-polaroid-zoom' : 'hover:rotate-0 transition-transform duration-500'
                  }`}
                >
                  <div className="washi-tape" />
                  <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100 aspect-[3/4]">
                    <img
                      src={weddingData?.coverPhoto || '/uploads/nikah/fotobersama1.jpeg'}
                      alt={`${groomShort} & ${brideShort}`}
                      decoding="sync"
                      fetchpriority="high"
                      style={{
                        objectPosition: `${coverPosX}% ${coverPosY}%`,
                        transform: `scale(${coverScale})`,
                      }}
                      className="hd-photo-crisp w-full h-full object-cover transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-3 pb-1 text-center font-heading text-xl sm:text-2xl text-stone-700 font-bold">
                    {groomShort} &amp; {brideShort} ✨
                  </div>
                </div>
              </div>
            </div>

            {/* Right / Bottom: Typography, Love Note & CTA */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-6">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/90 border-2 border-stone-800 text-xs font-extrabold text-amber-900 doodle-shadow">
                  <span>💍 Save Our Special Day</span>
                </div>
                {invitedGuest && (
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border-2 border-stone-800 text-xs font-extrabold text-stone-800 doodle-shadow">
                    <span className="text-stone-500">Untuk:</span>
                    <span className="text-[#b45309]">{invitedGuest}</span>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-stone-500 mb-1">
                  The Wedding Celebration of
                </p>
                <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold text-[#b45309] leading-[0.95] tracking-wide">
                  <span>{groomShort}</span>
                  <span className="mx-3 text-rose-500 text-5xl sm:text-6xl lg:text-7xl align-middle">&amp;</span>
                  <span>{brideShort}</span>
                </h1>
              </div>

              {/* Greeting Note in Organic Sketchbook Card */}
              <div className="theme-card p-4 sm:p-5 max-w-xl mx-auto lg:mx-0">
                <p className="text-sm sm:text-base md:text-lg text-stone-700 font-semibold leading-relaxed">
                  “{weddingData?.greetingText || 'Selamat Pagi Cintaku, Semangat for tudei ❤️ nanti kita mam siang bareng yaaa'}”
                </p>
              </div>

              {/* Date Pill & CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 pt-1">
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow text-sm sm:text-base font-extrabold text-stone-800">
                  <Calendar className="w-4 h-4 text-[#b45309]" />
                  <span>{weddingData?.eventDateText || 'December 31, 2026'}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('acara-nikah')}
                    className="px-5 py-2.5 rounded-2xl bg-stone-900 hover:bg-[#b45309] text-amber-100 hover:text-white text-xs sm:text-sm font-extrabold border-2 border-stone-900 doodle-shadow transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Lihat Jadwal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('galeri-nikah')}
                    className="px-4 py-2.5 rounded-2xl bg-white hover:bg-amber-50 text-stone-800 text-xs sm:text-sm font-extrabold border-2 border-stone-800 doodle-shadow transition-all cursor-pointer"
                  >
                    📸 Galeri
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. QUOTE SECTION */}
        <section data-nikah-reveal className="nikah-reveal py-10 sm:py-16 px-4 sm:px-6 text-center relative">
          <div className="max-w-3xl mx-auto theme-card p-6 sm:p-10 md:p-12 relative">
            <div className="washi-tape" />
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-rose-500 mx-auto mb-3 fill-rose-100" />
            <blockquote className="font-heading text-2xl sm:text-4xl md:text-5xl leading-snug text-stone-800">
              “{weddingData?.quote?.text || 'May we never lose the courage to pursue what we truly wanted to achieve.'}”
            </blockquote>
            {weddingData?.quote?.source && (
              <p className="text-xs sm:text-sm font-bold text-stone-500 mt-4 tracking-widest uppercase font-mono">
                — {weddingData.quote.source}
              </p>
            )}
          </div>
        </section>

        {/* 3. MEMPELAI (GROOM & BRIDE - Desktop 3-column with '&' Seal, Mobile Stacked) */}
        <section id="mempelai-nikah" data-nikah-reveal className="nikah-reveal py-12 sm:py-20 px-4 sm:px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <span className="inline-block text-xs font-bold tracking-widest text-amber-900 uppercase px-3.5 py-1 bg-amber-100 rounded-full border-2 border-stone-800 doodle-shadow">
                Pasangan Bahagia
              </span>
              <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl mb-2 text-[#b45309] mt-3">
                Kami Yang Berbahagia
              </h2>
              <p className="text-stone-600 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed glass-text-wrap px-4 py-2 inline-block">
                {weddingData?.coupleSectionIntro || 'Dua jiwa, satu hati, memulai perjalanan indah bersama-sama atas restu keluarga kami.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-7 sm:gap-8 lg:gap-10 items-stretch">
              {/* GROOM */}
              <div className="theme-card p-6 sm:p-8 flex flex-col items-center justify-between text-center md:-rotate-1 hover:rotate-0 transition-transform">
                <div className="w-full flex flex-col items-center">
                  {badgePosition === 'top-pill' && (
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black border-2 border-stone-800 doodle-shadow mb-4">
                      {groomBadge}
                    </span>
                  )}

                  <div className={`relative flex justify-center ${badgePosition === 'bottom-overlap' ? 'mb-6' : 'mb-4'}`}>
                    <div
                      onClick={() =>
                        setSinglePreviewPhoto({
                          url: weddingData?.couple?.groom?.photo || '/uploads/nikah/dinda2.jpeg',
                          caption: weddingData?.couple?.groom?.fullName || 'Mardonius Riel',
                        })
                      }
                      style={enableHoverZoom ? { '--hd-polaroid-scale': hoverZoomScale } : undefined}
                      className={`image-frame !p-2.5 sm:!p-3 rotate-1 cursor-zoom-in ${
                        enableHoverZoom ? 'laptop-hd-polaroid-zoom' : ''
                      }`}
                    >
                      <div className="washi-tape" />
                      <div className="w-48 h-60 sm:w-56 sm:h-68 mx-auto rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                        <img
                          src={weddingData?.couple?.groom?.photo || '/uploads/nikah/dinda2.jpeg'}
                          alt={weddingData?.couple?.groom?.fullName || 'Mardonius Riel'}
                          decoding="sync"
                          style={{
                            objectPosition: `${groomPosX}% ${groomPosY}%`,
                            transform: `scale(${groomScale})`,
                          }}
                          className="hd-photo-crisp w-full h-full object-cover transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {badgePosition === 'bottom-overlap' && (
                      <span className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black border-2 border-stone-800 doodle-shadow">
                        {groomBadge}
                      </span>
                    )}
                  </div>

                  {badgePosition === 'above-name' && (
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black border-2 border-stone-800 doodle-shadow mb-2.5">
                      {groomBadge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-heading text-3xl sm:text-4xl mb-1 text-[#b45309] font-bold">
                    {weddingData?.couple?.groom?.fullName || 'Mardonius Riel'}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 font-semibold font-mono leading-relaxed">
                    Putra dari: {weddingData?.couple?.groom?.father || 'Bapak Haha'} &amp; {weddingData?.couple?.groom?.mother || 'Ibu Hihi'}
                  </p>
                </div>
              </div>

              {/* CENTER MEDALLION */}
              <div className="flex items-center justify-center my-1 md:my-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-stone-800 doodle-shadow flex items-center justify-center font-heading text-3xl sm:text-4xl font-bold text-rose-500 animate-pulse">
                  &amp;
                </div>
              </div>

              {/* BRIDE */}
              <div className="theme-card p-6 sm:p-8 flex flex-col items-center justify-between text-center md:rotate-1 hover:rotate-0 transition-transform">
                <div className="w-full flex flex-col items-center">
                  {badgePosition === 'top-pill' && (
                    <span className="inline-block px-3.5 py-1 rounded-full bg-rose-100 text-rose-950 text-xs font-black border-2 border-stone-800 doodle-shadow mb-4">
                      {brideBadge}
                    </span>
                  )}

                  <div className={`relative flex justify-center ${badgePosition === 'bottom-overlap' ? 'mb-6' : 'mb-4'}`}>
                    <div
                      onClick={() =>
                        setSinglePreviewPhoto({
                          url: weddingData?.couple?.bride?.photo || '/uploads/nikah/dinda1.jpeg',
                          caption: weddingData?.couple?.bride?.fullName || 'Adinda Permatasiwi',
                        })
                      }
                      style={enableHoverZoom ? { '--hd-polaroid-scale': hoverZoomScale } : undefined}
                      className={`image-frame !p-2.5 sm:!p-3 -rotate-1 cursor-zoom-in ${
                        enableHoverZoom ? 'laptop-hd-polaroid-zoom' : ''
                      }`}
                    >
                      <div className="washi-tape" />
                      <div className="w-48 h-60 sm:w-56 sm:h-68 mx-auto rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                        <img
                          src={weddingData?.couple?.bride?.photo || '/uploads/nikah/dinda1.jpeg'}
                          alt={weddingData?.couple?.bride?.fullName || 'Adinda Permatasiwi'}
                          decoding="sync"
                          style={{
                            objectPosition: `${bridePosX}% ${bridePosY}%`,
                            transform: `scale(${brideScale})`,
                          }}
                          className="hd-photo-crisp w-full h-full object-cover transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {badgePosition === 'bottom-overlap' && (
                      <span className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3.5 py-1 rounded-full bg-rose-100 text-rose-950 text-xs font-black border-2 border-stone-800 doodle-shadow">
                        {brideBadge}
                      </span>
                    )}
                  </div>

                  {badgePosition === 'above-name' && (
                    <span className="inline-block px-3.5 py-1 rounded-full bg-rose-100 text-rose-950 text-xs font-black border-2 border-stone-800 doodle-shadow mb-2.5">
                      {brideBadge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-heading text-3xl sm:text-4xl mb-1 text-[#b45309] font-bold">
                    {weddingData?.couple?.bride?.fullName || 'Adinda Permatasiwi'}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 font-semibold font-mono leading-relaxed">
                    Putri dari: {weddingData?.couple?.bride?.father || 'Bapak Haha'} &amp; {weddingData?.couple?.bride?.mother || 'Ibu Hihi'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WAKTU & TEMPAT (COUNTDOWN & ACARA) */}
        <section id="acara-nikah" data-nikah-reveal className="nikah-reveal py-12 sm:py-20 px-4 sm:px-6 relative">
          <div className="max-w-5xl mx-auto text-center">
            <span className="inline-block text-xs font-bold tracking-widest text-amber-900 uppercase px-3.5 py-1 bg-amber-100 rounded-full border-2 border-stone-800 doodle-shadow">
              Save The Date
            </span>
            <h2 className="font-heading text-5xl sm:text-6xl mb-5 text-[#b45309] mt-3">
              Waktu &amp; Tempat
            </h2>

            {/* Countdown Boxes: 4 columns side by side */}
            {countdown.finished ? (
              <div className="theme-card p-5 max-w-md mx-auto mb-10 sm:mb-12">
                <p className="font-heading text-3xl sm:text-4xl font-bold text-[#b45309]">
                  🎉 Hari Bahagia Telah Tiba!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto mb-10 sm:mb-14">
                {[
                  { label: 'Hari', val: countdown.days },
                  { label: 'Jam', val: countdown.hours },
                  { label: 'Menit', val: countdown.minutes },
                  { label: 'Detik', val: countdown.seconds }
                ].map((item, idx) => (
                  <div key={idx} className="theme-card p-3 sm:p-5 text-center">
                    <div className="text-2xl sm:text-4xl md:text-5xl font-black text-stone-900 font-mono tabular-nums">
                      {item.val}
                    </div>
                    <div className="text-[10px] sm:text-xs font-bold text-[#b45309] uppercase tracking-wider mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Event Cards (Pemberkatan & Resepsi) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
              {/* Pemberkatan */}
              <div className="theme-card p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="washi-tape" />
                  <div className="flex items-center justify-between mb-3 pt-2">
                    <span className="text-3xl">🕊️</span>
                    <span className="px-3 py-1 rounded-full bg-amber-100 border border-stone-800 text-xs font-extrabold text-amber-900">
                      {weddingData?.events?.pemberkatan?.time || '15:00 WIB'}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#b45309] mb-2">
                    {weddingData?.events?.pemberkatan?.title || 'Pemberkatan'}
                  </h3>
                  <p className="text-base sm:text-lg font-extrabold text-stone-800 mb-1">
                    {weddingData?.events?.pemberkatan?.date || 'Kamis, 31 Desember 2026'}
                  </p>
                  <p className="font-bold text-sm sm:text-base text-stone-900 mt-3">
                    {weddingData?.events?.pemberkatan?.venue || 'Gereja / Lokasi Pemberkatan'}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 mb-5 leading-relaxed">
                    {weddingData?.events?.pemberkatan?.address || 'Jl. Harapan Jaya No.18 3, Bekasi'}
                  </p>
                </div>
                {weddingData?.events?.pemberkatan?.mapUrl && (
                  <a
                    href={weddingData.events.pemberkatan.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-[#b45309] text-amber-200 hover:text-white text-xs sm:text-sm font-bold doodle-shadow transition-colors w-full sm:w-auto"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Petunjuk Arah (Maps)</span>
                  </a>
                )}
              </div>

              {/* Resepsi */}
              <div className="theme-card p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="washi-tape" />
                  <div className="flex items-center justify-between mb-3 pt-2">
                    <span className="text-3xl">🥂</span>
                    <span className="px-3 py-1 rounded-full bg-rose-100 border border-stone-800 text-xs font-extrabold text-rose-900">
                      {weddingData?.events?.resepsi?.time || '18:00 WIB - Selesai'}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#b45309] mb-2">
                    {weddingData?.events?.resepsi?.title || 'Resepsi'}
                  </h3>
                  <p className="text-base sm:text-lg font-extrabold text-stone-800 mb-1">
                    {weddingData?.events?.resepsi?.date || 'Kamis, 31 Desember 2026'}
                  </p>
                  <p className="font-bold text-sm sm:text-base text-stone-900 mt-3">
                    {weddingData?.events?.resepsi?.venue || 'Gedung Resepsi'}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 mb-5 leading-relaxed">
                    {weddingData?.events?.resepsi?.address || 'Jl. Harapan Jaya No.18 3, Bekasi'}
                  </p>
                </div>
                {weddingData?.events?.resepsi?.mapUrl && (
                  <a
                    href={weddingData.events.resepsi.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-[#b45309] text-amber-200 hover:text-white text-xs sm:text-sm font-bold doodle-shadow transition-colors w-full sm:w-auto"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Petunjuk Arah (Maps)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 5. GALERI FOTO (TRUE MASONRY BENTO POLAROIDS WITH WASHI TAPE + LIGHTBOX) */}
        <section id="galeri-nikah" data-nikah-reveal className="nikah-reveal py-12 sm:py-20 px-4 sm:px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <span className="inline-block text-xs font-bold tracking-widest text-amber-900 uppercase px-3.5 py-1 bg-amber-100 rounded-full border-2 border-stone-800 doodle-shadow">
                Momen Indah
              </span>
              <h2 className="font-heading text-5xl sm:text-6xl mb-2 text-[#b45309] mt-3">
                {weddingData?.gallery?.title || 'Galeri Foto Kami'}
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm md:text-base">
                {weddingData?.gallery?.subtitle || 'Momen-momen manis perjalanan cinta kami berdua.'}
              </p>
            </div>

            <div className="gallery-bento">
              {galleryPhotos.map((photo, idx) => (
                <div
                  key={photo.id || idx}
                  onClick={() => setLightboxIdx(idx)}
                  style={enableHoverZoom ? { '--hd-polaroid-scale': hoverZoomScale } : undefined}
                  className={`image-frame cursor-zoom-in group ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'} ${
                    enableHoverZoom ? 'laptop-hd-polaroid-zoom' : 'hover:rotate-0 hover:scale-[1.02]'
                  }`}
                >
                  <div className="washi-tape" />
                  <div className="overflow-hidden rounded-xl bg-stone-100">
                    <img
                      src={photo.url}
                      alt={photo.caption || `Momen ${idx + 1}`}
                      loading="lazy"
                      className="hd-photo-crisp w-full h-auto block object-cover transition-transform duration-500"
                    />
                  </div>
                  {photo.caption && (
                    <p className="font-heading text-base sm:text-lg text-center font-bold text-stone-700 mt-2 px-1">
                      {photo.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CUSTOM SECTIONS (DIBUAT OLEH ADMIN CMS) */}
        {(weddingData?.customSections || []).map((sec) => (
          <section key={sec.id} data-nikah-reveal className="nikah-reveal py-12 sm:py-16 px-4 sm:px-6 border-t border-stone-800/10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                {sec.badge && (
                  <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border-2 border-stone-800 doodle-shadow mb-2">
                    {sec.badge}
                  </span>
                )}
                <h2 className="font-heading text-4xl sm:text-6xl text-[#b45309] mb-2">{sec.title}</h2>
                {sec.subtitle && <p className="text-stone-600 text-xs sm:text-sm">{sec.subtitle}</p>}
              </div>

              {sec.layout === 'timeline' ? (
                <div className="relative pl-6 sm:pl-8 border-l-2 border-stone-800 space-y-6 ml-2 sm:ml-4">
                  {(sec.items || []).map((item, idx) => (
                    <div key={item.id || idx} className="relative group theme-card p-5 sm:p-6">
                      <div className="absolute -left-[33px] sm:-left-[41px] top-5 w-4 h-4 rounded-full border-2 border-stone-900 bg-amber-400 doodle-shadow" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <h3 className="font-bold text-stone-900 text-base sm:text-lg">{item.title}</h3>
                        {item.date && <span className="text-xs font-bold text-stone-500 font-mono">{item.date}</span>}
                      </div>
                      {item.subtitle && <p className="text-xs sm:text-sm font-semibold text-amber-900 mb-2">{item.subtitle}</p>}
                      {item.image && (
                        <div className="mb-3 rounded-xl overflow-hidden border border-stone-300 max-h-64">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                      {item.description && <p className="text-xs sm:text-sm text-stone-700 whitespace-pre-line leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  {(sec.items || []).map((item, idx) => (
                    <div key={item.id || idx} className="theme-card p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        {item.image && (
                          <div className="mb-3 rounded-xl overflow-hidden border border-stone-300 h-44">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-stone-900 text-base">{item.title}</h3>
                          {item.date && <span className="text-[10px] sm:text-xs font-bold text-stone-500 font-mono">{item.date}</span>}
                        </div>
                        {item.subtitle && <p className="text-xs font-bold text-amber-900 mb-2">{item.subtitle}</p>}
                        {item.description && <p className="text-xs sm:text-sm text-stone-700 whitespace-pre-line leading-relaxed mb-3">{item.description}</p>}
                      </div>
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-amber-800 hover:underline flex items-center gap-1 mt-2">
                          <span>Buka Tautan</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        {/* 7. AMPLOP DIGITAL & KADO */}
        {weddingData?.gifts?.enabled && (
          <section id="amplop-nikah" data-nikah-reveal className="nikah-reveal py-12 sm:py-20 px-4 sm:px-6 relative">
            <div className="max-w-xl mx-auto text-center theme-card p-6 sm:p-10 relative">
              <div className="washi-tape" />
              <span className="inline-block text-xs font-bold tracking-widest text-amber-900 uppercase px-3.5 py-1 bg-amber-100 rounded-full border-2 border-stone-800 mt-1">
                🎁 Tanda Kasih
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl mb-2 text-[#b45309] mt-2">
                {weddingData?.gifts?.title || 'Amplop Digital'}
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm mb-6 sm:mb-8 leading-relaxed">
                {weddingData?.gifts?.subtitle || 'Doa restu Anda merupakan karunia terindah bagi kami. Namun jika hendak memberikan tanda kasih, dapat melalui rekening berikut:'}
              </p>

              <div className="space-y-4">
                {(weddingData?.gifts?.accounts || []).map((acc) => (
                  <div key={acc.id} className="p-4 rounded-2xl bg-stone-50/90 border-2 border-stone-800 doodle-shadow flex items-center justify-between gap-3 text-left">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-stone-900 text-amber-200 text-xs font-black">{acc.bank}</span>
                      <p className="font-mono text-base sm:text-lg font-black text-stone-900 mt-1.5">{acc.accNumber}</p>
                      <p className="text-xs text-stone-600 font-bold">a.n {acc.holder}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyBank(acc.accNumber, acc.bank)}
                      className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-900 text-xs font-black border-2 border-stone-900 doodle-shadow transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      {copiedBank === acc.bank ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedBank === acc.bank ? 'Tersalin!' : 'Salin'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 8. RSVP WHATSAPP */}
        <section id="rsvp-nikah" data-nikah-reveal className="nikah-reveal py-12 sm:py-20 px-4 sm:px-6 relative">
          <div className="max-w-xl mx-auto text-center theme-card p-6 sm:p-10 relative">
            <div className="washi-tape" />
            <span className="inline-block text-xs font-bold tracking-widest text-amber-900 uppercase px-3.5 py-1 bg-amber-100 rounded-full border-2 border-stone-800 mt-1">
              💌 Buku Tamu &amp; RSVP
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl mb-2 text-[#b45309] mt-2">
              {weddingData?.rsvp?.title || 'Konfirmasi Kehadiran'}
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mb-6 leading-relaxed">
              {weddingData?.rsvp?.subtitle || 'Mohon konfirmasi kehadiran Anda melalui WhatsApp.'}
            </p>

            <form onSubmit={sendWhatsAppRSVP} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nama Tamu / Undangan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso & Keluarga"
                  value={rsvpForm.name}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Kehadiran</label>
                  <select
                    value={rsvpForm.attendance}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, attendance: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-stone-800 text-xs sm:text-sm font-bold bg-white"
                  >
                    <option value="yes">✨ Hadir</option>
                    <option value="no">🙏 Berhalangan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Jumlah Tamu</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={rsvpForm.guests}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, guests: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Ucapan &amp; Doa Restu</label>
                <textarea
                  rows="3"
                  placeholder={`Tuliskan ucapan dan doa restu untuk ${groomShort} & ${brideShort}...`}
                  value={rsvpForm.message}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm border-2 border-stone-900 doodle-shadow transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <span>Kirim Konfirmasi via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>

        {/* 9. THANK YOU / FOOTER */}
        <section data-nikah-reveal className="nikah-reveal py-16 sm:py-24 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-2">
              <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl text-[#b45309]">
                {weddingData?.thankYou?.title || 'Terima Kasih'}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
                {weddingData?.thankYou?.message || 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.'}
              </p>
            </div>

            {/* Featured Large Couple Polaroid Showcase */}
            <div className="max-w-[340px] sm:max-w-[460px] md:max-w-[540px] w-full mx-auto pt-4 pb-2">
              <div
                onClick={() =>
                  setSinglePreviewPhoto({
                    url: weddingData?.thankYou?.photo || '/uploads/nikah/fotobawahsendiri.jpeg',
                    caption: weddingData?.thankYou?.closingText || 'Kami yang berbahagia,',
                  })
                }
                style={enableHoverZoom ? { '--hd-polaroid-scale': hoverZoomScale } : undefined}
                className={`image-frame cursor-zoom-in -rotate-1 ${
                  enableHoverZoom ? 'laptop-hd-polaroid-zoom' : 'hover:rotate-0 transition-transform duration-500'
                }`}
              >
                <div className="washi-tape" />
                <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                  <img
                    src={weddingData?.thankYou?.photo || '/uploads/nikah/fotobawahsendiri.jpeg'}
                    alt={`${groomShort} & ${brideShort}`}
                    decoding="sync"
                    style={{
                      objectPosition: `${thankPosX}% ${thankPosY}%`,
                      transform: `scale(${thankScale})`,
                    }}
                    className="hd-photo-crisp w-full h-auto max-h-[560px] object-cover block mx-auto transition-transform duration-500"
                  />
                </div>
                <p className="font-heading text-xl sm:text-2xl text-stone-700 font-bold pt-3 pb-1">
                  {weddingData?.thankYou?.closingText || 'Kami yang berbahagia,'}
                </p>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <p className="font-heading text-4xl sm:text-5xl md:text-6xl text-[#b45309] font-bold">
                {weddingData?.thankYou?.signature || `${groomShort} & ${brideShort}`}
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* ENHANCED LIGHTBOX MODAL WITH PREV / NEXT & KEYBOARD SHORTCUTS */}
      {activeLightboxPhoto && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[20000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white p-3 sm:p-4 rounded-2xl border-2 border-stone-900 doodle-shadow cursor-default"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-stone-900 text-white flex items-center justify-center border-2 border-stone-900 doodle-shadow cursor-pointer hover:bg-rose-600 transition-colors"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative flex items-center justify-center bg-stone-950/5 rounded-xl overflow-hidden">
              <img
                src={activeLightboxPhoto.url}
                alt={activeLightboxPhoto.caption || ''}
                className="max-h-[75vh] w-auto mx-auto object-contain rounded-xl"
              />
              {galleryPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border-2 border-stone-900 text-stone-900 flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                    aria-label="Foto Sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((prev) => (prev + 1) % galleryPhotos.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border-2 border-stone-900 text-stone-900 flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                    aria-label="Foto Selanjutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 mt-2.5 px-1">
              <p className="font-heading text-lg sm:text-xl font-bold text-stone-800 truncate">
                {activeLightboxPhoto.caption || 'Momen Bahagia'}
              </p>
              <span className="text-xs font-mono font-bold text-stone-500 shrink-0">
                {lightboxIdx + 1} / {galleryPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SINGLE PHOTO FULL-HD LIGHTBOX MODAL (FOR COVER, MEMPELAI & PENUTUP) */}
      {singlePreviewPhoto && (
        <div
          onClick={() => setSinglePreviewPhoto(null)}
          className="fixed inset-0 z-[20000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white p-3 sm:p-4 rounded-2xl border-2 border-stone-900 doodle-shadow cursor-default"
          >
            <button
              type="button"
              onClick={() => setSinglePreviewPhoto(null)}
              className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-stone-900 text-white flex items-center justify-center border-2 border-stone-900 doodle-shadow cursor-pointer hover:bg-rose-600 transition-colors"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative flex items-center justify-center bg-stone-950/5 rounded-xl overflow-hidden">
              <img
                src={singlePreviewPhoto.url}
                alt={singlePreviewPhoto.caption || ''}
                decoding="sync"
                className="hd-photo-crisp max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
              />
            </div>
            {singlePreviewPhoto.caption && (
              <p className="font-heading text-lg sm:text-2xl font-bold text-stone-800 text-center mt-2.5">
                {singlePreviewPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Scoped Artisanal Sketchbook Doodle CSS */}
      <style>{`
        .wedding-scope {
          --bg-main: #fdfbf7;
          --text-main: #292524;
          --text-accent: #b45309;
          --font-head: 'Caveat', cursive;
          --font-body: 'Kalam', cursive;
          --card-bg: rgba(255, 255, 255, 0.92);
          --card-border: 2px solid #44403c;
          --card-br: 255px 15px 225px 15px / 15px 225px 15px 255px;
          --card-br-hover: 15px 225px 15px 255px / 255px 15px 225px 15px;
          --card-shadow: 6px 6px 0px rgba(68, 64, 60, 0.14);
          --glass-wrap: rgba(255, 255, 255, 0.80);
        }
        .wedding-scope .paper-noise-layer {
          background-image:
            radial-gradient(rgba(180, 83, 9, 0.05) 1px, transparent 0),
            radial-gradient(rgba(68, 64, 60, 0.04) 1px, transparent 0);
          background-size: 28px 28px;
          background-position: 0 0, 14px 14px;
        }
        .wedding-scope .font-heading {
          font-family: var(--font-head);
        }
        .wedding-scope .theme-card {
          background: var(--card-bg);
          border: var(--card-border);
          border-radius: var(--card-br);
          box-shadow: var(--card-shadow);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: border-radius 0.5s ease, transform 0.35s ease, box-shadow 0.35s ease;
          position: relative;
        }
        .wedding-scope .theme-card:hover {
          border-radius: var(--card-br-hover);
        }
        .wedding-scope .glass-text-wrap {
          background: var(--glass-wrap);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-radius: 1.25rem;
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }
        .wedding-scope .image-frame {
          position: relative;
          padding: 9px 9px 12px 9px;
          background: #ffffff;
          border: var(--card-border);
          border-radius: var(--card-br);
          box-shadow: var(--card-shadow);
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.45s ease, box-shadow 0.38s ease;
        }
        @media (min-width: 640px) {
          .wedding-scope .image-frame {
            padding: 12px 12px 15px 12px;
          }
        }
        .wedding-scope .image-frame:hover {
          border-radius: var(--card-br-hover);
        }
        .wedding-scope .washi-tape {
          position: absolute;
          top: -11px;
          left: 50%;
          transform: translateX(-50%) rotate(-3.5deg);
          width: 96px;
          height: 24px;
          background: linear-gradient(135deg, rgba(245, 232, 204, 0.92), rgba(226, 232, 240, 0.88));
          z-index: 15;
          border: 1px dashed rgba(120, 113, 108, 0.45);
          box-shadow: 1px 2px 4px rgba(0, 0, 0, 0.08);
          pointer-events: none;
        }
        @media (min-width: 640px) {
          .wedding-scope .washi-tape {
            top: -13px;
            width: 118px;
            height: 28px;
          }
        }
        .wedding-scope .gallery-bento {
          column-count: 2;
          column-gap: 0.9rem;
          width: 100%;
        }
        @media (min-width: 640px) {
          .wedding-scope .gallery-bento {
            column-gap: 1.35rem;
          }
        }
        @media (min-width: 768px) {
          .wedding-scope .gallery-bento {
            column-count: 3;
            column-gap: 1.65rem;
          }
        }
        .wedding-scope .gallery-bento .image-frame {
          break-inside: avoid;
          margin-bottom: 1rem;
          display: inline-block;
          width: 100%;
        }
        @media (min-width: 640px) {
          .wedding-scope .gallery-bento .image-frame {
            margin-bottom: 1.5rem;
          }
        }
        .wedding-scope .nikah-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.65s ease-out, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wedding-scope .nikah-reveal.nikah-in-view {
          opacity: 1;
          transform: translateY(0);
        }
        .wedding-scope .orchid-spinner {
          animation: spin-orchid 9s linear infinite;
        }
        @keyframes spin-orchid {
          100% { transform: rotate(360deg); }
        }
        .wedding-scope .eq-bars {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 14px;
        }
        .wedding-scope .eq-bars i {
          display: block;
          width: 2.5px;
          background: currentColor;
          border-radius: 2px;
          animation: eq-bounce 0.8s ease-in-out infinite alternate;
        }
        .wedding-scope .eq-bars i:nth-child(1) { height: 6px; animation-delay: 0s; }
        .wedding-scope .eq-bars i:nth-child(2) { height: 13px; animation-delay: 0.2s; }
        .wedding-scope .eq-bars i:nth-child(3) { height: 9px; animation-delay: 0.4s; }
        @keyframes eq-bounce {
          0% { transform: scaleY(0.4); }
          100% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}

// WEDDING ADMIN CMS COMPONENT (<WeddingAdminCMS />)
// Dedicated CMS Tab in /admin for /nikah
