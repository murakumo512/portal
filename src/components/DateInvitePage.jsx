import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_DATE_DATA } from '../data/dateInitialData';

function mergeDateData(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    ask: { ...INITIAL_DATE_DATA.ask, ...(src.ask || {}) },
    form: { ...INITIAL_DATE_DATA.form, ...(src.form || {}) },
    ticket: { ...INITIAL_DATE_DATA.ticket, ...(src.ticket || {}) },
    seo: { ...INITIAL_DATE_DATA.seo, ...(src.seo || {}) },
  };
}

function getIsoDateForPreset(presetLabel) {
  const now = new Date();
  const lower = String(presetLabel || '').toLowerCase();
  const target = new Date(now);
  if (lower.includes('besok')) {
    target.setDate(now.getDate() + 1);
  } else if (lower.includes('sabtu')) {
    const day = now.getDay();
    const diff = (6 - day + 7) % 7 || 7;
    target.setDate(now.getDate() + diff);
  } else if (lower.includes('minggu')) {
    const day = now.getDay();
    const diff = (0 - day + 7) % 7 || 7;
    target.setDate(now.getDate() + diff);
  } else {
    target.setDate(now.getDate() + 1);
  }
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(dateStr) {
  if (!dateStr) return '-';
  try {
    const dt = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(dt.getTime())) return dateStr;
    return dt.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch (_) {
    return dateStr;
  }
}

const DOODLE_ITEMS = [
  { top: '8%', left: '6%', r: '-14deg', delay: '0s', type: 'heart' },
  { top: '14%', right: '8%', r: '18deg', delay: '0.6s', type: 'star' },
  { top: '34%', left: '4%', r: '10deg', delay: '1.1s', type: 'spark' },
  { top: '42%', right: '5%', r: '-12deg', delay: '1.5s', type: 'cloud' },
  { top: '72%', left: '8%', r: '-8deg', delay: '0.4s', type: 'star' },
  { top: '78%', right: '9%', r: '15deg', delay: '0.9s', type: 'heart' },
  { top: '88%', left: '24%', r: '6deg', delay: '1.8s', type: 'spark' },
  { top: '10%', left: '38%', r: '-10deg', delay: '1.3s', type: 'cloud' },
];

function DoodleSvg({ type }) {
  if (type === 'heart') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36">
        <path d="M18 30 C18 30 5 21 5 12 C5 7.5 8.5 5 12 5 C15 5 17 7 18 9 C19 7 21 5 24 5 C27.5 5 31 7.5 31 12 C31 21 18 30 18 30 Z" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg width="32" height="32" viewBox="0 0 36 36">
        <path d="M18 4 L21 14 L31 14 L23 20 L26 30 L18 24 L10 30 L13 20 L5 14 L15 14 Z" />
      </svg>
    );
  }
  if (type === 'cloud') {
    return (
      <svg width="42" height="30" viewBox="0 0 48 32">
        <path d="M12 26 H36 C41 26 44 22.5 44 18.5 C44 14.8 41.2 12 37.5 11.6 C36.2 6.8 31.8 4 27 4 C21.5 4 17.3 7.8 16.5 12.8 C12.5 12.8 8 15.6 8 20 C8 23.4 10 26 12 26 Z" />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 32 32">
      <path d="M16 3 V29 M3 16 H29 M7 7 L25 25 M25 7 L7 25" />
    </svg>
  );
}

export function DateInvitePage({ dateData, fallbackWaPhone = '' }) {
  const cfg = mergeDateData(dateData);
  const [screen, setScreen] = useState('ask'); // 'ask' | 'form' | 'done'
  const [noFleePos, setNoFleePos] = useState(null);
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [shakeForm, setShakeForm] = useState(false);

  const [selectedDate, setSelectedDate] = useState(() => getIsoDateForPreset('Besok'));
  const [selectedDatePreset, setSelectedDatePreset] = useState('Besok');
  const [selectedTime, setSelectedTime] = useState('18:30');
  const [placeInput, setPlaceInput] = useState('');
  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [noteInput, setNoteInput] = useState('');

  const [toastMsg, setToastMsg] = useState('');
  const [flyingHearts, setFlyingHearts] = useState([]);
  const toastTimerRef = useRef(null);
  const noBtnRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const spawnHearts = (e) => {
    const cx = e?.clientX || window.innerWidth / 2;
    const cy = e?.clientY || window.innerHeight / 2;
    const emojis = ['💙', '✨', '🐻', '💫', '💌'];
    const batch = Array.from({ length: 12 }).map((_, i) => ({
      id: `${Date.now()}_${i}`,
      x: cx,
      y: cy,
      dx: `${(Math.random() - 0.5) * 220}px`,
      dy: `${-60 - Math.random() * 170}px`,
      rot: `${(Math.random() - 0.5) * 90}deg`,
      emoji: emojis[i % emojis.length],
    }));
    setFlyingHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setFlyingHearts((prev) => prev.filter((item) => !batch.some((b) => b.id === item.id)));
    }, 1850);
  };

  const fleeNoButton = () => {
    const btnW = noBtnRef.current?.offsetWidth || 120;
    const btnH = noBtnRef.current?.offsetHeight || 52;
    const pad = 20;
    const maxX = Math.max(pad, window.innerWidth - btnW - pad);
    const maxY = Math.max(pad, window.innerHeight - btnH - pad);
    const nextX = Math.floor(pad + Math.random() * (maxX - pad));
    const nextY = Math.floor(pad + Math.random() * (maxY - pad));
    const rot = Math.floor((Math.random() - 0.5) * 18);
    setNoFleePos({ left: nextX, top: nextY, rot });
    setNoCount((c) => c + 1);
    setYesScale((s) => Math.min(1.55, Number((s + 0.1).toFixed(2))));
  };

  const handleYesClick = (e) => {
    spawnHearts(e);
    setNoFleePos(null);
    setScreen('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const togglePlaceChip = (place) => {
    setSelectedPlaces((prev) =>
      prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place]
    );
  };

  const combinedActivity = [...selectedPlaces, placeInput.trim()].filter(Boolean).join(' • ');

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !combinedActivity) {
      setShakeForm(true);
      setTimeout(() => setShakeForm(false), 450);
      showToast('Isi tanggal, jam, dan mau ke mana dulu yaa 💙');
      return;
    }
    spawnHearts(e);
    setScreen('done');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Save response silently to backend so admin can see it in /admin
    try {
      await fetch('/api/date-responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate,
          dateReadable: formatReadableDate(selectedDate),
          time: selectedTime,
          activity: combinedActivity,
          note: noteInput.trim(),
        }),
      });
    } catch (_) {}
  };

  const buildSummaryText = () => {
    const tpl =
      cfg.ticket.whatsappTemplate ||
      INITIAL_DATE_DATA.ticket.whatsappTemplate;
    return tpl
      .replace(/\{tanggal\}/gi, formatReadableDate(selectedDate))
      .replace(/\{jam\}/gi, selectedTime || '-')
      .replace(/\{aktivitas\}/gi, combinedActivity || '-')
      .replace(/\{catatan\}/gi, noteInput.trim() || '-');
  };

  const handleSendWhatsApp = () => {
    const rawWa = (cfg.ticket.whatsappNumber || fallbackWaPhone || '').replace(/[^0-9]/g, '');
    const text = encodeURIComponent(buildSummaryText());
    const url = rawWa ? `https://wa.me/${rawWa}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyTicket = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText().replace(/\*/g, ''));
      showToast('Tiket berhasil disalin! Tinggal paste 📋💙');
    } catch (_) {
      showToast('Gagal menyalin otomatis, screenshot aja yaa 📸');
    }
  };

  const hintsList = Array.isArray(cfg.ask.hints) && cfg.ask.hints.length > 0
    ? cfg.ask.hints
    : INITIAL_DATE_DATA.ask.hints;
  const currentHint = noCount > 0 ? hintsList[(noCount - 1) % hintsList.length] : '';

  return (
    <div className="date-invite-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Patrick+Hand&display=swap');
        .date-invite-root {
          --cream:#FFF7E8; --paper:#FFFDF7; --cream2:#FCEFD6;
          --blue:#4A7BD0; --blue-d:#3463B3; --blue-l:#CFE0F7; --blue-xl:#EAF2FC;
          --ink:#24406E; --pink:#F7B6C2;
          --wobble:255px 15px 225px 15px / 15px 225px 15px 255px;
          --wobble2:15px 255px 15px 225px / 225px 15px 255px 15px;
          font-family:'Patrick Hand', 'Comic Sans MS', cursive;
          color:var(--ink);
          background-color:var(--cream);
          background-image:radial-gradient(var(--blue-l) 1.3px, transparent 1.4px);
          background-size:22px 22px;
          min-height:100dvh;
          display:grid;
          place-items:center;
          padding:28px 0 calc(28px + env(safe-area-inset-bottom));
          overflow-x:hidden;
          position:relative;
        }
        .date-invite-root * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
        .date-doodles { position:fixed; inset:0; pointer-events:none; z-index:0; }
        .date-doodles-item { position:absolute; animation:date-wiggle 4s ease-in-out infinite; }
        .date-doodles-item svg { fill:none; stroke:var(--blue); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; opacity:.55; }
        @keyframes date-wiggle {
          0%,100% { transform:rotate(var(--r)) translateY(0); }
          50% { transform:rotate(calc(var(--r) + 8deg)) translateY(-6px); }
        }
        .date-screen { position:relative; z-index:1; width:min(92vw, 440px); animation:date-pop .55s cubic-bezier(.2,1.4,.4,1); }
        @keyframes date-pop { from { opacity:0; transform:scale(.85) rotate(-2deg); } to { opacity:1; transform:none; } }
        .date-card {
          position:relative; background:var(--paper);
          border:3px solid var(--ink); border-radius:var(--wobble);
          box-shadow:6px 7px 0 var(--ink);
          padding:clamp(22px, 6vw, 34px) clamp(18px, 5.5vw, 30px) clamp(24px, 6vw, 32px);
          text-align:center;
        }
        .date-tape {
          position:absolute; top:-16px; left:50%; width:110px; height:30px;
          transform:translateX(-50%) rotate(-4deg);
          background:rgba(74,123,208,.35);
          border-left:2px dashed rgba(36,64,110,.35);
          border-right:2px dashed rgba(36,64,110,.35);
        }
        .date-invite-root h1, .date-invite-root h2 {
          font-family:'Gaegu', cursive; font-weight:700; margin:.2em 0 .1em; line-height:1.08; color:var(--ink);
        }
        .date-invite-root h1 { font-size:clamp(32px, 9vw, 44px); }
        .date-invite-root h2 { font-size:clamp(27px, 7.5vw, 36px); }
        .date-sub { font-size:clamp(18px, 4.8vw, 21px); margin:.35em 0 1em; opacity:.85; line-height:1.3; }
        .date-squiggle { display:block; margin:4px auto 8px; width:140px; height:14px; stroke:var(--blue); stroke-width:3; fill:none; stroke-linecap:round; }
        .date-bear { width:min(52vw, 190px); height:auto; margin:0 auto 4px; animation:date-bob 2.4s ease-in-out infinite; }
        @keyframes date-bob { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-8px) rotate(2deg)} }
        .date-btn {
          font-family:'Gaegu', cursive; font-weight:700; font-size:clamp(21px, 5.8vw, 25px);
          padding:.45em 1.25em; color:var(--ink); background:#fff; cursor:pointer;
          border:3px solid var(--ink); border-radius:var(--wobble2);
          box-shadow:4px 4px 0 var(--ink); touch-action:manipulation;
          transition:transform .18s cubic-bezier(.2,1.6,.4,1), box-shadow .15s, background .2s;
        }
        .date-btn:active { transform:translate(4px,4px); box-shadow:0 0 0 var(--ink); }
        .date-btn-primary { background:var(--blue); color:#fff; }
        .date-btn-primary:hover { background:var(--blue-d); }
        .date-btn-ghost { background:transparent; box-shadow:none; border-style:dashed; font-size:19px; }
        .date-btn-block { width:100%; }
        .date-btn-row { display:flex; gap:18px; justify-content:center; align-items:center; min-height:74px; margin-top:8px; flex-wrap:wrap; }
        .date-btn-no { background:var(--cream2); z-index:50; white-space:nowrap; }
        .date-btn-no.flee {
          position:fixed; margin:0;
          transition:left .28s cubic-bezier(.2,1.3,.4,1), top .28s cubic-bezier(.2,1.3,.4,1), transform .25s;
        }
        .date-hint { min-height:1.4em; font-size:19px; margin:14px 0 0; color:var(--blue-d); font-weight:600; }
        .date-field { text-align:left; margin:0 0 18px; }
        .date-label { display:flex; align-items:center; gap:8px; font-family:'Gaegu',cursive; font-weight:700; font-size:23px; margin-bottom:8px; }
        .date-num {
          display:inline-grid; place-items:center; width:30px; height:30px; font-size:18px;
          background:var(--blue-l); border:2.5px solid var(--ink); border-radius:50% 45% 55% 48%; flex-shrink:0;
        }
        .date-invite-root input[type=date],
        .date-invite-root input[type=time],
        .date-invite-root input[type=text],
        .date-invite-root textarea {
          width:100%; font-family:'Patrick Hand', cursive; font-size:19px; color:var(--ink);
          padding:.55rem .85rem; background:var(--blue-xl);
          border:2.5px solid var(--ink); border-radius:var(--wobble2); outline:none;
          -webkit-appearance:none; appearance:none; min-height:48px;
        }
        .date-invite-root input:focus, .date-invite-root textarea:focus { background:#fff; box-shadow:3px 3px 0 var(--blue); }
        .date-invite-root textarea { resize:vertical; min-height:110px; line-height:1.35; font-size:18px; }
        .date-chips { display:flex; flex-wrap:wrap; gap:9px; margin-top:10px; }
        .date-chip {
          font-family:'Patrick Hand', cursive; font-size:17px; color:var(--ink); cursor:pointer;
          padding:.35rem .8rem; background:#fff; touch-action:manipulation;
          border:2.5px solid var(--ink); border-radius:18px 6px 16px 8px / 8px 16px 6px 18px;
          box-shadow:3px 3px 0 var(--ink);
          transition:transform .12s, box-shadow .12s, background .15s, color .15s;
          user-select:none;
        }
        .date-chip[aria-pressed="true"] {
          background:var(--blue); color:#fff; transform:translate(3px,3px); box-shadow:0 0 0 var(--ink);
        }
        .date-shake { animation:date-shake .4s; }
        @keyframes date-shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }
        .date-ticket {
          text-align:left; background:var(--blue-xl); border:2.5px dashed var(--ink);
          border-radius:14px; padding:14px 16px; margin:10px 0 18px; font-size:19px;
        }
        .date-ticket-row { display:flex; gap:10px; padding:6px 0; align-items:flex-start; }
        .date-ticket-row + .date-ticket-row { border-top:1.5px dotted rgba(36,64,110,.35); }
        .date-ticket-row b { font-family:'Gaegu',cursive; font-size:21px; min-width:86px; flex-shrink:0; }
        .date-stack { display:flex; flex-direction:column; gap:12px; }
        .date-heart-fly { position:fixed; z-index:100; pointer-events:none; font-size:24px; animation:date-fly 1.8s ease-out forwards; }
        @keyframes date-fly {
          0% { transform:translate(0,0) scale(.4) rotate(0); opacity:1; }
          100% { transform:translate(var(--dx), var(--dy)) scale(1.25) rotate(var(--rot)); opacity:0; }
        }
        .date-toast {
          position:fixed; left:50%; bottom:calc(24px + env(safe-area-inset-bottom));
          transform:translate(-50%, 140%);
          background:var(--ink); color:var(--cream); padding:10px 18px;
          border-radius:var(--wobble2); font-size:18px; z-index:200;
          transition:transform .3s cubic-bezier(.2,1.4,.4,1), opacity .2s;
          max-width:90vw; text-align:center; opacity:0; visibility:hidden;
        }
        .date-toast.show { transform:translate(-50%, 0); opacity:1; visibility:visible; }
      `}</style>

      {/* Background floating doodles */}
      <div className="date-doodles" aria-hidden="true">
        {DOODLE_ITEMS.map((d, idx) => (
          <div
            key={idx}
            className="date-doodles-item"
            style={{
              top: d.top,
              left: d.left,
              right: d.right,
              '--r': d.r,
              animationDelay: d.delay,
            }}
          >
            <DoodleSvg type={d.type} />
          </div>
        ))}
      </div>

      {/* Flying hearts */}
      {flyingHearts.map((h) => (
        <span
          key={h.id}
          className="date-heart-fly"
          style={{
            left: h.x,
            top: h.y,
            '--dx': h.dx,
            '--dy': h.dy,
            '--rot': h.rot,
          }}
        >
          {h.emoji}
        </span>
      ))}

      {/* SCREEN 1: ASK */}
      {screen === 'ask' && (
        <section className="date-screen">
          <div className="date-card">
            <span className="date-tape" />
            {(cfg.ask.illustrationMode || 'bear') === 'bear' && (
              <svg className="date-bear" viewBox="0 0 160 140" aria-hidden="true">
                <g stroke="#24406E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="48" cy="36" r="16" fill="#FCEFD6" />
                  <circle cx="112" cy="36" r="16" fill="#FCEFD6" />
                  <circle cx="48" cy="36" r="7" fill="#F7B6C2" stroke="none" />
                  <circle cx="112" cy="36" r="7" fill="#F7B6C2" stroke="none" />
                  <ellipse cx="80" cy="70" rx="48" ry="42" fill="#FCEFD6" />
                  <circle cx="63" cy="64" r="4.5" fill="#24406E" />
                  <circle cx="97" cy="64" r="4.5" fill="#24406E" />
                  <circle cx="64.5" cy="62.5" r="1.4" fill="#fff" stroke="none" />
                  <circle cx="98.5" cy="62.5" r="1.4" fill="#fff" stroke="none" />
                  <ellipse cx="52" cy="74" rx="7" ry="4.5" fill="#F7B6C2" stroke="none" opacity=".8" />
                  <ellipse cx="108" cy="74" rx="7" ry="4.5" fill="#F7B6C2" stroke="none" opacity=".8" />
                  <ellipse cx="80" cy="76" rx="14" ry="11" fill="#FFFDF7" stroke="none" />
                  <path d="M76 72 Q80 69 84 72 Q80 77 76 72 Z" fill="#24406E" />
                  <path d="M73 81 Q80 87 87 81" fill="none" />
                  {/* Cute blue heart held by bear */}
                  <path
                    d="M80 126 C80 126 60 113 60 100 C60 93.5 65 90 70 90 C74 90 78 93 80 96 C82 93 86 90 90 90 C95 90 100 93.5 100 100 C100 113 80 126 80 126 Z"
                    fill="#4A7BD0"
                  />
                  <ellipse cx="56" cy="108" rx="10" ry="8" fill="#FCEFD6" />
                  <ellipse cx="104" cy="108" rx="10" ry="8" fill="#FCEFD6" />
                </g>
              </svg>
            )}

            {cfg.ask.illustrationMode === 'custom' && cfg.ask.customImageUrl && (
              <div style={{ margin: '6px auto 12px', display: 'flex', justifyContent: 'center' }}>
                <img
                  src={cfg.ask.customImageUrl}
                  alt="Date illustration"
                  className="date-bear"
                  style={{
                    width: 'min(52vw, 180px)',
                    maxHeight: '180px',
                    objectFit: 'cover',
                    borderRadius: '18px',
                    border: '3px solid var(--ink)',
                    boxShadow: '4px 4px 0 var(--ink)',
                  }}
                />
              </div>
            )}

            <h1>{cfg.ask.title}</h1>
            <svg className="date-squiggle" viewBox="0 0 140 14">
              <path d="M4 8 Q20 2 36 8 T68 8 T100 8 T136 8" />
            </svg>
            <p className="date-sub">{cfg.ask.subtitle}</p>

            <div className="date-btn-row">
              <button
                type="button"
                className="date-btn date-btn-primary"
                style={{ transform: `scale(${yesScale})` }}
                onClick={handleYesClick}
              >
                {cfg.ask.yesLabel}
              </button>
              <button
                ref={noBtnRef}
                type="button"
                className={`date-btn date-btn-no ${noFleePos ? 'flee' : ''}`}
                style={
                  noFleePos
                    ? {
                        left: `${noFleePos.left}px`,
                        top: `${noFleePos.top}px`,
                        transform: `rotate(${noFleePos.rot}deg)`,
                      }
                    : undefined
                }
                onMouseEnter={fleeNoButton}
                onClick={fleeNoButton}
                onTouchStart={(e) => {
                  e.preventDefault();
                  fleeNoButton();
                }}
              >
                {cfg.ask.noLabel}
              </button>
            </div>
            <p className="date-hint">{currentHint}</p>
          </div>
        </section>
      )}

      {/* SCREEN 2: FORM */}
      {screen === 'form' && (
        <section className="date-screen">
          <form className={`date-card ${shakeForm ? 'date-shake' : ''}`} onSubmit={handleSubmitForm}>
            <span className="date-tape" />
            <h2>{cfg.form.title}</h2>
            <svg className="date-squiggle" viewBox="0 0 140 14">
              <path d="M4 8 Q20 2 36 8 T68 8 T100 8 T136 8" />
            </svg>
            <p className="date-sub">{cfg.form.subtitle}</p>

            {/* 1. Tanggal */}
            <div className="date-field">
              <div className="date-label">
                <span className="date-num">1</span>
                <span>{cfg.form.dateLabel}</span>
              </div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedDatePreset('');
                }}
              />
              <div className="date-chips">
                {(cfg.form.datePresets || []).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="date-chip"
                    aria-pressed={selectedDatePreset === preset}
                    onClick={() => {
                      setSelectedDatePreset(preset);
                      setSelectedDate(getIsoDateForPreset(preset));
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Jam */}
            <div className="date-field">
              <div className="date-label">
                <span className="date-num">2</span>
                <span>{cfg.form.timeLabel}</span>
              </div>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              />
              <div className="date-chips">
                {(cfg.form.timePresets || []).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="date-chip"
                    aria-pressed={selectedTime === t}
                    onClick={() => setSelectedTime(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Ngapain / Ke mana */}
            <div className="date-field">
              <div className="date-label">
                <span className="date-num">3</span>
                <span>{cfg.form.placeLabel}</span>
              </div>
              <div className="date-chips" style={{ marginBottom: 10 }}>
                {(cfg.form.placePresets || []).map((place) => (
                  <button
                    key={place}
                    type="button"
                    className="date-chip"
                    aria-pressed={selectedPlaces.includes(place)}
                    onClick={() => togglePlaceChip(place)}
                  >
                    {place}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={placeInput}
                onChange={(e) => setPlaceInput(e.target.value)}
                placeholder={cfg.form.placePlaceholder}
              />
            </div>

            {/* 4. Catatan */}
            <div className="date-field">
              <div className="date-label">
                <span className="date-num">4</span>
                <span>{cfg.form.noteLabel}</span>
              </div>
              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder={cfg.form.notePlaceholder}
              />
            </div>

            <button type="submit" className="date-btn date-btn-primary date-btn-block">
              {cfg.form.submitLabel}
            </button>
          </form>
        </section>
      )}

      {/* SCREEN 3: TICKET SUMMARY */}
      {screen === 'done' && (
        <section className="date-screen">
          <div className="date-card">
            <span className="date-tape" />
            <h2>{cfg.ticket.title}</h2>
            <svg className="date-squiggle" viewBox="0 0 140 14">
              <path d="M4 8 Q20 2 36 8 T68 8 T100 8 T136 8" />
            </svg>
            <p className="date-sub">{cfg.ticket.subtitle}</p>

            <div className="date-ticket">
              <div className="date-ticket-row">
                <b>Tanggal</b>
                <span>{formatReadableDate(selectedDate)}</span>
              </div>
              <div className="date-ticket-row">
                <b>Jam</b>
                <span>{selectedTime}</span>
              </div>
              <div className="date-ticket-row">
                <b>Aktivitas</b>
                <span>{combinedActivity || '-'}</span>
              </div>
              {noteInput.trim() && (
                <div className="date-ticket-row">
                  <b>Catatan</b>
                  <span>{noteInput.trim()}</span>
                </div>
              )}
            </div>

            <div className="date-stack">
              <button type="button" className="date-btn date-btn-primary date-btn-block" onClick={handleSendWhatsApp}>
                {cfg.ticket.whatsappLabel}
              </button>
              <button
                type="button"
                className="date-btn date-btn-ghost date-btn-block"
                onClick={() => setScreen('form')}
              >
                {cfg.ticket.backLabel}
              </button>
            </div>
          </div>
        </section>
      )}

      <div className={`date-toast ${toastMsg ? 'show' : ''}`}>{toastMsg}</div>
    </div>
  );
}
