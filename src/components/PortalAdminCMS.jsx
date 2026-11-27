import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  ExternalLink,
  Eye,
  Heart,
  Home,
  Layers,
  LayoutGrid,
  Link2,
  Plus,
  Sparkles,
  Trash2,
  Upload
} from 'lucide-react';
import { INITIAL_PORTAL_DATA } from '../data/portalInitialData';

const CROP_CLASS_MAP = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

function mergePortalData(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    avatars: { ...INITIAL_PORTAL_DATA.avatars, ...(src.avatars || {}) },
    hero: { ...INITIAL_PORTAL_DATA.hero, ...(src.hero || {}) },
    cards: Array.isArray(src.cards) && src.cards.length > 0 ? src.cards : INITIAL_PORTAL_DATA.cards,
    shortcuts: Array.isArray(src.shortcuts) ? src.shortcuts : INITIAL_PORTAL_DATA.shortcuts,
    customSections: Array.isArray(src.customSections) ? src.customSections : [],
    background: { ...INITIAL_PORTAL_DATA.background, ...(src.background || {}) },
    seo: { ...INITIAL_PORTAL_DATA.seo, ...(src.seo || {}) },
  };
}

export function PortalAdminCMS({
  portalData,
  setPortalData,
  savePortalToBackend,
  rielData,
  adindaData,
  weddingData,
  showToast,
}) {
  const [subTab, setSubTab] = useState('hero');
  const [isUploading, setIsUploading] = useState(false);

  const p = mergePortalData(portalData);

  const updatePortal = (updater) => {
    const base = mergePortalData(portalData);
    const next = typeof updater === 'function' ? updater(base) : updater;
    setPortalData(next);
    return next;
  };

  const handleField = (section, key, val) => {
    updatePortal((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: val,
      },
    }));
  };

  const handleUploadImage = async (e, section, key) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    showToast('Mengupload gambar ke server...', 'info');
    const formData = new FormData();
    formData.append('photos', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (res.ok) {
        const result = await res.json();
        if (result.uploaded && result.uploaded.length > 0) {
          const url = result.uploaded[0].url;
          const next = updatePortal((prev) => ({
            ...prev,
            [section]: { ...(prev[section] || {}), [key]: url },
          }));
          if (savePortalToBackend) {
            await savePortalToBackend(next);
          }
          showToast('Gambar portal berhasil diupload & disimpan!');
        }
      } else {
        showToast('Gagal mengupload gambar ke server.', 'error');
      }
    } catch (_) {
      showToast('Gagal mengupload gambar.', 'error');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleCardChange = (idx, field, val) => {
    updatePortal((prev) => {
      const nextCards = [...prev.cards];
      nextCards[idx] = { ...nextCards[idx], [field]: val };
      return { ...prev, cards: nextCards };
    });
  };

  const handleShortcutChange = (idx, field, val) => {
    updatePortal((prev) => {
      const next = [...prev.shortcuts];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, shortcuts: next };
    });
  };

  const handleAddShortcut = () => {
    updatePortal((prev) => ({
      ...prev,
      shortcuts: [
        ...prev.shortcuts,
        {
          id: `shortcut_${Date.now()}`,
          label: '✨ Tautan Baru',
          path: '/nikah',
          style: 'white',
        },
      ],
    }));
  };

  const handleRemoveShortcut = (idx) => {
    updatePortal((prev) => ({
      ...prev,
      shortcuts: prev.shortcuts.filter((_, i) => i !== idx),
    }));
  };

  const moveShortcut = (idx, dir) => {
    updatePortal((prev) => {
      const arr = [...prev.shortcuts];
      const target = idx + dir;
      if (target < 0 || target >= arr.length) return prev;
      const [moved] = arr.splice(idx, 1);
      arr.splice(target, 0, moved);
      return { ...prev, shortcuts: arr };
    });
  };

  const handleAddCustomSection = () => {
    updatePortal((prev) => ({
      ...prev,
      customSections: [
        ...prev.customSections,
        {
          id: `portal_sec_${Date.now()}`,
          visible: true,
          badge: '✨ Info Spesial',
          title: 'Pengumuman atau Tautan Baru',
          content: 'Tambahkan catatan singkat, pengumuman jadwal, atau cerita seru di halaman portal.',
          ctaLabel: 'Lihat Detail',
          ctaPath: '/nikah',
        },
      ],
    }));
  };

  const handleUpdateCustomSection = (idx, field, val) => {
    updatePortal((prev) => {
      const next = [...prev.customSections];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, customSections: next };
    });
  };

  const handleDeleteCustomSection = (idx) => {
    updatePortal((prev) => ({
      ...prev,
      customSections: prev.customSections.filter((_, i) => i !== idx),
    }));
  };

  const effectiveGroomPhoto =
    p.avatars.groomPhoto || rielData?.profile?.avatarUrl || weddingData?.couple?.groom?.photo || '/uploads/riel-avatar.jpg';
  const effectiveBridePhoto =
    p.avatars.bridePhoto || adindaData?.profile?.avatarUrl || weddingData?.couple?.bride?.photo || '/uploads/adinda-avatar.jpg';

  const tabs = [
    { id: 'hero', label: '📸 Foto & Sambutan' },
    { id: 'cards', label: '🃏 2 Kartu Utama' },
    { id: 'shortcuts', label: '⚡ Shortcut & Footer' },
    { id: 'sections', label: '✨ Section Kustom' },
    { id: 'seo', label: '🎨 Background & Preview WA' },
  ];

  return (
    <div className="space-y-6">
      {/* Sub-Tabs Navigation */}
      <div className="flex flex-wrap gap-2 bg-white p-2.5 rounded-2xl border-2 border-stone-800 doodle-shadow">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              subTab === t.id
                ? 'bg-stone-900 text-amber-200 border-2 border-stone-900 doodle-shadow'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border-2 border-transparent'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: FOTO & SAMBUTAN */}
      {subTab === 'hero' && (
        <div className="space-y-6">
          {/* Couple Avatars + Dynamic Enable/Disable + Precision Framing & HD Hover Zoom */}
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-stone-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-rose-500" />
                  <span>Foto Kita di Portal (Tampil/Sembunyi, Geser Posisi & Hover Zoom HD)</span>
                </h3>
                <p className="text-xs text-stone-500">
                  Bisa di-disable/enable kapan saja, digeser kiri-kanan/atas-bawah agar pas di kotak, dan zoom HD saat di-hover di laptop.
                </p>
              </div>
              {isUploading && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-400">
                  Sedang mengupload...
                </span>
              )}
            </div>

            {/* DYNAMIC SHOW / HIDE + HD HOVER ZOOM CONTROL BAR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-amber-50/70 border-2 border-stone-800">
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-stone-300">
                <div>
                  <div className="text-xs font-black text-stone-900">📸 Foto Kita di Portal</div>
                  <div className="text-[10px] text-stone-500">Tampilkan / sembunyikan foto berdua</div>
                </div>
                <button
                  type="button"
                  data-testid="toggle-portal-avatars"
                  onClick={async () => {
                    const nextVal = !(p.avatars.showAvatars !== false);
                    const next = updatePortal((prev) => ({
                      ...prev,
                      avatars: { ...(prev.avatars || {}), showAvatars: nextVal },
                    }));
                    if (savePortalToBackend) await savePortalToBackend(next);
                    showToast(nextVal ? 'Foto pasangan di Portal DIAKTIFKAN ✅' : 'Foto pasangan di Portal DISEMBUNYIKAN ⛔');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-colors ${
                    p.avatars.showAvatars !== false
                      ? 'bg-emerald-600 text-white border-stone-900'
                      : 'bg-rose-600 text-white border-rose-900'
                  }`}
                >
                  {p.avatars.showAvatars !== false ? 'MUNCUL (ON)' : 'DISEMBUNYIKAN (OFF)'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-stone-300">
                <div>
                  <div className="text-xs font-black text-stone-900">🔍 Hover Zoom HD (Laptop)</div>
                  <div className="text-[10px] text-stone-500">Foto membesar tajam saat kursor diarahkan</div>
                </div>
                <input
                  type="checkbox"
                  checked={p.avatars.enableHoverZoom !== false}
                  onChange={(e) => handleField('avatars', 'enableHoverZoom', e.target.checked)}
                  className="w-5 h-5 accent-stone-900 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-white border border-stone-300">
                <label className="block text-[10px] font-black uppercase text-stone-600 mb-1">
                  Ukuran Zoom Saat Hover Laptop
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { val: 1.18, label: 'Halus' },
                    { val: 1.32, label: 'Sedang HD' },
                    { val: 1.48, label: 'Besar HD' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => handleField('avatars', 'hoverZoomScale', opt.val)}
                      className={`py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        Number(p.avatars.hoverZoomScale || 1.32) === opt.val
                          ? 'bg-stone-900 text-amber-200 border-stone-900'
                          : 'bg-stone-50 text-stone-700 border-stone-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity ${p.avatars.showAvatars === false ? 'opacity-50' : ''}`}>
              {/* Groom / Ado Box */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border-2 border-stone-800 space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                  <span className="text-xs font-black uppercase text-emerald-950">⚡ Kotak Foto Pria (Kiri)</span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={p.avatars.showGroom !== false}
                      onChange={(e) => handleField('avatars', 'showGroom', e.target.checked)}
                      className="w-4 h-4 accent-emerald-700"
                    />
                    <span>Tampilkan Pria</span>
                  </label>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 p-1 rounded-2xl bg-white border-2 border-stone-900 doodle-shadow shrink-0 overflow-hidden">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-emerald-100">
                      <img
                        src={effectiveGroomPhoto}
                        alt="Preview Ado"
                        style={{
                          objectPosition: `${typeof p.avatars.groomPosX === 'number' ? p.avatars.groomPosX : 50}% ${typeof p.avatars.groomPosY === 'number' ? p.avatars.groomPosY : 42}%`,
                          transform: `scale(${typeof p.avatars.groomScale === 'number' ? p.avatars.groomScale : 1.04})`,
                        }}
                        className="hd-photo-crisp w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="text-sm font-black text-stone-900">Foto Pihak Pria (Kiri)</div>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 text-amber-200 text-xs font-bold cursor-pointer hover:bg-stone-800">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Foto HD Portal</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadImage(e, 'avatars', 'groomPhoto')} />
                    </label>
                    {p.avatars.groomPhoto && (
                      <button
                        type="button"
                        onClick={() => handleField('avatars', 'groomPhoto', '')}
                        className="block text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                      >
                        Pakai foto default profil Ado
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Nama Tampil</label>
                    <input
                      type="text"
                      value={p.avatars.groomName}
                      onChange={(e) => handleField('avatars', 'groomName', e.target.value)}
                      placeholder={weddingData?.couple?.groom?.shortName || rielData?.profile?.shortName || 'Ado'}
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Emoji</label>
                    <input
                      type="text"
                      value={p.avatars.groomEmoji}
                      onChange={(e) => handleField('avatars', 'groomEmoji', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">URL Foto Custom (Opsional)</label>
                  <input
                    type="text"
                    value={p.avatars.groomPhoto}
                    onChange={(e) => handleField('avatars', 'groomPhoto', e.target.value)}
                    placeholder="Otomatis dari profil /ado"
                    className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-mono"
                  />
                </div>

                {/* Precision Framing Sliders for Groom */}
                <div className="p-3 rounded-xl bg-white border border-stone-300 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-stone-800">🎯 Geser & Pas-in Foto Pria di Box</span>
                    <button
                      type="button"
                      onClick={() =>
                        updatePortal((prev) => ({
                          ...prev,
                          avatars: { ...(prev.avatars || {}), groomPosX: 50, groomPosY: 42, groomScale: 1.04 },
                        }))
                      }
                      className="text-[10px] font-bold text-emerald-700 hover:underline cursor-pointer"
                    >
                      Reset Pas Ideal
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Geser Kiri ↔ Kanan</span>
                      <span>{typeof p.avatars.groomPosX === 'number' ? p.avatars.groomPosX : 50}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={typeof p.avatars.groomPosX === 'number' ? p.avatars.groomPosX : 50}
                      onChange={(e) => handleField('avatars', 'groomPosX', Number(e.target.value))}
                      className="w-full accent-stone-900 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Geser Atas ↕ Bawah</span>
                      <span>{typeof p.avatars.groomPosY === 'number' ? p.avatars.groomPosY : 42}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={typeof p.avatars.groomPosY === 'number' ? p.avatars.groomPosY : 42}
                      onChange={(e) => handleField('avatars', 'groomPosY', Number(e.target.value))}
                      className="w-full accent-stone-900 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Perbesar Pas Box (Zoom Dasar)</span>
                      <span>{Math.round((typeof p.avatars.groomScale === 'number' ? p.avatars.groomScale : 1.04) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="165"
                      value={Math.round((typeof p.avatars.groomScale === 'number' ? p.avatars.groomScale : 1.04) * 100)}
                      onChange={(e) => handleField('avatars', 'groomScale', Number(e.target.value) / 100)}
                      className="w-full accent-stone-900 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Bride / Dinda Box */}
              <div className="p-4 rounded-2xl bg-rose-50/60 border-2 border-stone-800 space-y-3">
                <div className="flex items-center justify-between border-b border-rose-200/80 pb-2">
                  <span className="text-xs font-black uppercase text-rose-950">🌸 Kotak Foto Wanita (Kanan)</span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={p.avatars.showBride !== false}
                      onChange={(e) => handleField('avatars', 'showBride', e.target.checked)}
                      className="w-4 h-4 accent-rose-600"
                    />
                    <span>Tampilkan Wanita</span>
                  </label>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 p-1 rounded-2xl bg-white border-2 border-stone-900 doodle-shadow shrink-0 overflow-hidden">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-rose-100">
                      <img
                        src={effectiveBridePhoto}
                        alt="Preview Dinda"
                        style={{
                          objectPosition: `${typeof p.avatars.bridePosX === 'number' ? p.avatars.bridePosX : 50}% ${typeof p.avatars.bridePosY === 'number' ? p.avatars.bridePosY : 16}%`,
                          transform: `scale(${typeof p.avatars.brideScale === 'number' ? p.avatars.brideScale : 1.28})`,
                        }}
                        className="hd-photo-crisp w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="text-sm font-black text-stone-900">Foto Pihak Wanita (Kanan)</div>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer hover:bg-rose-700">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Foto HD Portal</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadImage(e, 'avatars', 'bridePhoto')} />
                    </label>
                    {p.avatars.bridePhoto && (
                      <button
                        type="button"
                        onClick={() => handleField('avatars', 'bridePhoto', '')}
                        className="block text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                      >
                        Pakai foto default profil Dinda
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Nama Tampil</label>
                    <input
                      type="text"
                      value={p.avatars.brideName}
                      onChange={(e) => handleField('avatars', 'brideName', e.target.value)}
                      placeholder={weddingData?.couple?.bride?.shortName || adindaData?.profile?.shortName || 'Adinda'}
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Emoji</label>
                    <input
                      type="text"
                      value={p.avatars.brideEmoji}
                      onChange={(e) => handleField('avatars', 'brideEmoji', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">URL Foto Custom (Opsional)</label>
                  <input
                    type="text"
                    value={p.avatars.bridePhoto}
                    onChange={(e) => handleField('avatars', 'bridePhoto', e.target.value)}
                    placeholder="Otomatis dari profil /adin"
                    className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-mono"
                  />
                </div>

                {/* Precision Framing Sliders for Bride */}
                <div className="p-3 rounded-xl bg-white border border-stone-300 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-stone-800">🎯 Geser & Pas-in Foto Wanita di Box</span>
                    <button
                      type="button"
                      onClick={() =>
                        updatePortal((prev) => ({
                          ...prev,
                          avatars: { ...(prev.avatars || {}), bridePosX: 50, bridePosY: 16, brideScale: 1.28 },
                        }))
                      }
                      className="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Reset Pas Ideal
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Geser Kiri ↔ Kanan</span>
                      <span>{typeof p.avatars.bridePosX === 'number' ? p.avatars.bridePosX : 50}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={typeof p.avatars.bridePosX === 'number' ? p.avatars.bridePosX : 50}
                      onChange={(e) => handleField('avatars', 'bridePosX', Number(e.target.value))}
                      className="w-full accent-rose-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Geser Atas ↕ Bawah</span>
                      <span>{typeof p.avatars.bridePosY === 'number' ? p.avatars.bridePosY : 16}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={typeof p.avatars.bridePosY === 'number' ? p.avatars.bridePosY : 16}
                      onChange={(e) => handleField('avatars', 'bridePosY', Number(e.target.value))}
                      className="w-full accent-rose-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-stone-600">
                      <span>Perbesar Pas Box (Zoom Dasar)</span>
                      <span>{Math.round((typeof p.avatars.brideScale === 'number' ? p.avatars.brideScale : 1.28) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="165"
                      value={Math.round((typeof p.avatars.brideScale === 'number' ? p.avatars.brideScale : 1.28) * 100)}
                      onChange={(e) => handleField('avatars', 'brideScale', Number(e.target.value) / 100)}
                      className="w-full accent-rose-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER LOGO / CONNECTOR SELECTOR (HIDDEN BY DEFAULT OR CUSTOM LOGO/SYMBOL) */}
            <div className="p-4 rounded-2xl bg-stone-50 border-2 border-stone-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs sm:text-sm font-black text-stone-900">
                    🎯 Ikon / Logo di Tengah Antara Foto Kita
                  </div>
                  <div className="text-[11px] text-stone-500">
                    Pilih "Hilangkan" jika tanpa ikon tengah, atau ganti dengan Logo Gambar Custom / Simbol (&amp;, ✨, ⚡, dll).
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'none', label: '🚫 Hilangkan (Tanpa Ikon)' },
                  { id: 'logo', label: '🖼️ Upload Logo Gambar' },
                  { id: 'symbol', label: '✨ Simbol / Emoji / Teks' },
                  { id: 'heart', label: '❤️ Ikon Love' },
                ].map((opt) => {
                  const activeMode = portalData?.avatars?.connectorMode || 'none';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleField('avatars', 'connectorMode', opt.id)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer transition-all ${
                        activeMode === opt.id
                          ? 'bg-stone-900 text-amber-200 border-stone-900 doodle-shadow'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {(portalData?.avatars?.connectorMode === 'logo') && (
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  {p.avatars.connectorLogoUrl && (
                    <div className="w-14 h-14 p-1.5 rounded-2xl bg-white border-2 border-stone-900 doodle-shadow shrink-0 flex items-center justify-center">
                      <img src={p.avatars.connectorLogoUrl} alt="Logo Tengah" className="w-full h-full object-contain" />
                    </div>
                  )}
                  <div className="flex-1 w-full space-y-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 text-amber-200 text-xs font-bold cursor-pointer hover:bg-stone-800">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload File Logo (PNG/SVG/JPG)</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleUploadImage(e, 'avatars', 'connectorLogoUrl')}
                      />
                    </label>
                    <input
                      type="text"
                      value={p.avatars.connectorLogoUrl || ''}
                      onChange={(e) => handleField('avatars', 'connectorLogoUrl', e.target.value)}
                      placeholder="Atau tempel URL logo gambar di sini..."
                      className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              {(portalData?.avatars?.connectorMode === 'symbol') && (
                <div className="pt-2 space-y-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Ketik Simbol / Emoji / Inisial Tengah (atau klik preset cepat):
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={p.avatars.connectorSymbol || ''}
                      onChange={(e) => handleField('avatars', 'connectorSymbol', e.target.value)}
                      placeholder="✨"
                      className="w-28 px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-sm font-black text-center"
                    />
                    {['&', '✨', '⚡', '🤝', '🚀', '☕', '💍', '×'].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => handleField('avatars', 'connectorSymbol', sym)}
                        className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 border border-stone-400 text-sm font-black cursor-pointer"
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Speech Bubble & Headline */}
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
            <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Teks Sambutan & Judul Lucu</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Emoji Kiri</label>
                <input
                  type="text"
                  value={p.hero.speechEmojiLeft}
                  onChange={(e) => handleField('hero', 'speechEmojiLeft', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm text-center font-bold"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-stone-700 mb-1">Teks Balon Ucapan (Tulisan Tangan Lucu)</label>
                <input
                  type="text"
                  value={p.hero.speechBubble}
                  onChange={(e) => handleField('hero', 'speechBubble', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Emoji Kanan</label>
                <input
                  type="text"
                  value={p.hero.speechEmojiRight}
                  onChange={(e) => handleField('hero', 'speechEmojiRight', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm text-center font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Judul Awal</label>
                <input
                  type="text"
                  value={p.hero.headlinePrefix}
                  onChange={(e) => handleField('hero', 'headlinePrefix', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-rose-700 mb-1">Kata Highlight (Tulisan Tangan + Garis Kuning)</label>
                <input
                  type="text"
                  value={p.hero.headlineHighlight}
                  onChange={(e) => handleField('hero', 'headlineHighlight', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-rose-50 border-2 border-rose-500 text-sm font-bold text-rose-800"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Judul Akhir</label>
                <input
                  type="text"
                  value={p.hero.headlineSuffix}
                  onChange={(e) => handleField('hero', 'headlineSuffix', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Subjudul / Kalimat Ajakan</label>
              <textarea
                rows={2}
                value={p.hero.subtitle}
                onChange={(e) => handleField('hero', 'subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 2 KARTU UTAMA */}
      {subTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {p.cards.map((card, idx) => (
            <div key={card.id || idx} className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-3.5">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
                <h3 className="font-black text-base text-stone-900">
                  {idx === 0 ? 'Kartu Kiri (Utama 1)' : 'Kartu Kanan (Utama 2)'}
                </h3>
                <select
                  value={card.colorTheme || (idx === 0 ? 'rose' : 'emerald')}
                  onChange={(e) => handleCardChange(idx, 'colorTheme', e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-400 text-xs font-bold"
                >
                  <option value="rose">Tema Rose / Amber</option>
                  <option value="emerald">Tema Emerald / Teal</option>
                  <option value="sky">Tema Sky / Pastel</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">Ikon Emoji</label>
                  <input
                    type="text"
                    value={card.icon}
                    onChange={(e) => handleCardChange(idx, 'icon', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-base text-center"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">Stiker Pojok Atas</label>
                  <input
                    type="text"
                    value={card.badge}
                    onChange={(e) => handleCardChange(idx, 'badge', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">Judul Kartu</label>
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => handleCardChange(idx, 'title', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-black"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">Subjudul Kartu</label>
                <input
                  type="text"
                  value={card.subtitle}
                  onChange={(e) => handleCardChange(idx, 'subtitle', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">Deskripsi Kartu</label>
                <textarea
                  rows={3}
                  value={card.description}
                  onChange={(e) => handleCardChange(idx, 'description', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">Label Path</label>
                  <input
                    type="text"
                    value={card.pathLabel}
                    onChange={(e) => handleCardChange(idx, 'pathLabel', e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">Teks Tombol</label>
                  <input
                    type="text"
                    value={card.ctaLabel}
                    onChange={(e) => handleCardChange(idx, 'ctaLabel', e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">Tujuan Klik</label>
                  <input
                    type="text"
                    value={card.targetRoute}
                    onChange={(e) => handleCardChange(idx, 'targetRoute', e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: SHORTCUT PILLS & FOOTER */}
      {subTab === 'shortcuts' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3">
              <div>
                <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-emerald-600" />
                  <span>Tombol Shortcut Cepat di Bawah Kartu</span>
                </h3>
                <p className="text-xs text-stone-500">Tambah, ubah, urutkan, atau sembunyikan tombol cepat di bawah 2 kartu utama.</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 border border-stone-300 text-xs font-bold text-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={p.background.showShortcuts === true}
                    onChange={(e) => handleField('background', 'showShortcuts', e.target.checked)}
                    className="w-4 h-4 accent-stone-900 cursor-pointer"
                  />
                  <span>Tampilkan di Portal</span>
                </label>
                <button
                  type="button"
                  onClick={handleAddShortcut}
                  className="px-3.5 py-2 rounded-xl bg-stone-900 text-amber-200 text-xs font-black flex items-center gap-1.5 cursor-pointer hover:bg-stone-800"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Tombol</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {p.shortcuts.map((sc, idx) => (
                <div key={sc.id || idx} className="p-3 rounded-2xl bg-stone-50 border-2 border-stone-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                  <div className="sm:col-span-5">
                    <label className="block text-[10px] font-bold text-stone-500 uppercase">Label Tombol</label>
                    <input
                      type="text"
                      value={sc.label}
                      onChange={(e) => handleShortcutChange(idx, 'label', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-bold"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-bold text-stone-500 uppercase">Tujuan (/path atau URL)</label>
                    <input
                      type="text"
                      value={sc.path}
                      onChange={(e) => handleShortcutChange(idx, 'path', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-500 uppercase">Warna Pill</label>
                    <select
                      value={sc.style || 'white'}
                      onChange={(e) => handleShortcutChange(idx, 'style', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-bold"
                    >
                      <option value="white">Putih</option>
                      <option value="amber">Amber Kuning</option>
                      <option value="rose">Pink Rose</option>
                      <option value="emerald">Hijau Emerald</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 flex items-center justify-end gap-1 pt-3 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => moveShortcut(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-white border border-stone-300 disabled:opacity-40 cursor-pointer"
                      title="Naik"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveShortcut(idx, 1)}
                      disabled={idx === p.shortcuts.length - 1}
                      className="p-1.5 rounded-lg bg-white border border-stone-300 disabled:opacity-40 cursor-pointer"
                      title="Turun"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveShortcut(idx)}
                      className="p-1.5 rounded-lg bg-rose-100 text-rose-700 border border-rose-300 cursor-pointer hover:bg-rose-200"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer text */}
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-2">
            <label className="block text-sm font-black text-stone-900">Teks Footer Bawah Portal</label>
            <input
              type="text"
              value={p.background.footerText}
              onChange={(e) => handleField('background', 'footerText', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
            />
          </div>
        </div>
      )}

      {/* TAB 4: SECTION KUSTOM PORTAL */}
      {subTab === 'sections' && (
        <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-stone-200 pb-3">
            <div>
              <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-600" />
                <span>Section Kustom di Halaman Portal (/)</span>
              </h3>
              <p className="text-xs text-stone-500">
                Tambahkan kartu pengumuman tambahan, link album bersama, atau info penting lain di bawah tombol shortcut Portal.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddCustomSection}
              className="px-4 py-2 rounded-xl bg-stone-900 text-amber-200 text-xs font-black flex items-center gap-1.5 cursor-pointer hover:bg-stone-800"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Section Kustom</span>
            </button>
          </div>

          {p.customSections.length === 0 ? (
            <div className="p-6 rounded-2xl bg-stone-50 border-2 border-dashed border-stone-300 text-center text-xs font-bold text-stone-500">
              Belum ada section kustom di Portal. Klik "Tambah Section Kustom" jika ingin menambahkan kartu/info ekstra di halaman `/`.
            </div>
          ) : (
            <div className="space-y-4">
              {p.customSections.map((sec, idx) => (
                <div key={sec.id || idx} className="p-4 rounded-2xl bg-amber-50/50 border-2 border-stone-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-xs font-extrabold text-stone-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sec.visible !== false}
                        onChange={(e) => handleUpdateCustomSection(idx, 'visible', e.target.checked)}
                        className="w-4 h-4 accent-stone-900"
                      />
                      <span>Tampilkan Section #{idx + 1}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomSection(idx)}
                      className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-bold border border-rose-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">Badge Kecil</label>
                      <input
                        type="text"
                        value={sec.badge || ''}
                        onChange={(e) => handleUpdateCustomSection(idx, 'badge', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">Judul Section</label>
                      <input
                        type="text"
                        value={sec.title || ''}
                        onChange={(e) => handleUpdateCustomSection(idx, 'title', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Isi / Deskripsi</label>
                    <textarea
                      rows={2}
                      value={sec.content || ''}
                      onChange={(e) => handleUpdateCustomSection(idx, 'content', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">Teks Tombol Link (Opsional)</label>
                      <input
                        type="text"
                        value={sec.ctaLabel || ''}
                        onChange={(e) => handleUpdateCustomSection(idx, 'ctaLabel', e.target.value)}
                        placeholder="Contoh: Buka Album"
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">Tujuan Path / URL (Opsional)</label>
                      <input
                        type="text"
                        value={sec.ctaPath || ''}
                        onChange={(e) => handleUpdateCustomSection(idx, 'ctaPath', e.target.value)}
                        placeholder="/nikah atau https://..."
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-400 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: BACKGROUND ART & PREVIEW WHATSAPP / SEO */}
      {subTab === 'seo' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Background Art Settings */}
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
            <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
              <LayoutGrid className="w-5 h-5 text-emerald-600" />
              <span>Pengaturan Art Background & Animasi</span>
            </h3>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-300 cursor-pointer">
              <div>
                <div className="text-xs font-black text-stone-900">Aktifkan Animasi Doodle Background</div>
                <div className="text-[11px] text-stone-500">Pesawat kertas, bintang berkilau, stiker melayang & blob pastel ringan</div>
              </div>
              <input
                type="checkbox"
                checked={p.background.showAnimatedArt !== false}
                onChange={(e) => handleField('background', 'showAnimatedArt', e.target.checked)}
                className="w-5 h-5 accent-stone-900"
              />
            </label>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">Keramaian Art Background Doodle</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'super_ramai', label: 'Super Ramai 🎉' },
                  { id: 'ramai', label: 'Ramai ✨' },
                  { id: 'sedang', label: 'Sedang' },
                  { id: 'minimal', label: 'Minimalis' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleField('background', 'artDensity', opt.id)}
                    className={`py-2 rounded-xl text-xs font-bold border-2 cursor-pointer ${
                      (p.background.artDensity || 'super_ramai') === opt.id
                        ? 'bg-stone-900 text-amber-200 border-stone-900'
                        : 'bg-stone-50 text-stone-700 border-stone-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">Kecepatan Animasi Doodle</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'santai', label: 'Santai ☁️' },
                  { id: 'normal', label: 'Normal ✨' },
                  { id: 'lincah', label: 'Lincah ⚡' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleField('background', 'artSpeed', opt.id)}
                    className={`py-2 rounded-xl text-xs font-bold border-2 cursor-pointer ${
                      (p.background.artSpeed || 'normal') === opt.id
                        ? 'bg-emerald-700 text-white border-stone-900'
                        : 'bg-stone-50 text-stone-700 border-stone-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-300 cursor-pointer">
              <div>
                <div className="text-xs font-black text-stone-900">Tampilkan Pola Titik Sketchbook (Dot Grid)</div>
                <div className="text-[11px] text-stone-500">Tekstur kertas gambar lembut di belakang konten</div>
              </div>
              <input
                type="checkbox"
                checked={p.background.showDotGrid !== false}
                onChange={(e) => handleField('background', 'showDotGrid', e.target.checked)}
                className="w-5 h-5 accent-stone-900"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-300 cursor-pointer">
              <div>
                <div className="text-xs font-black text-stone-900">Tampilkan Stiker Love di Background Portal</div>
                <div className="text-[11px] text-stone-500">Default OFF (diganti planet, mahkota & bintang kreatif)</div>
              </div>
              <input
                type="checkbox"
                checked={p.background.showLoveDoodles === true}
                onChange={(e) => handleField('background', 'showLoveDoodles', e.target.checked)}
                className="w-5 h-5 accent-rose-600"
              />
            </label>
          </div>

          {/* OpenGraph / WhatsApp Preview Settings */}
          <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
            <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
              <Eye className="w-5 h-5 text-rose-500" />
              <span>Preview Link WhatsApp & Judul Tab (/)</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Tab Browser</label>
              <input
                type="text"
                value={p.seo.tabTitle}
                onChange={(e) => handleField('seo', 'tabTitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Preview Link WhatsApp (og:title)</label>
              <input
                type="text"
                value={p.seo.ogTitle}
                onChange={(e) => handleField('seo', 'ogTitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Deskripsi Preview WhatsApp (og:description)</label>
              <textarea
                rows={2}
                value={p.seo.ogDescription}
                onChange={(e) => handleField('seo', 'ogDescription', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-stone-700">Gambar Thumbnail Preview WA (Opsional)</label>
                <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-900 text-amber-200 text-[11px] font-bold cursor-pointer">
                  <Upload className="w-3 h-3" />
                  <span>Upload Thumbnail</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadImage(e, 'seo', 'ogImage')} />
                </label>
              </div>
              <input
                type="text"
                value={p.seo.ogImage}
                onChange={(e) => handleField('seo', 'ogImage', e.target.value)}
                placeholder="Kosong = pakai avatar Ado otomatis"
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-xs font-mono"
              />
            </div>

            {/* Mini WhatsApp Preview Card */}
            <div className="p-3 rounded-2xl bg-[#efeae2] border border-stone-300">
              <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Simulasi Kartu Preview WhatsApp</div>
              <div className="bg-white rounded-xl p-2.5 flex items-center gap-3 border border-stone-200">
                <img
                  src={p.seo.ogImage || effectiveGroomPhoto}
                  alt="OG Thumb"
                  className="w-14 h-14 rounded-lg object-cover shrink-0 bg-stone-100"
                />
                <div className="min-w-0">
                  <div className="text-xs font-black text-stone-900 truncate">{p.seo.ogTitle || 'Portal — Ado & Dinda'}</div>
                  <div className="text-[11px] text-stone-600 line-clamp-2 leading-snug">{p.seo.ogDescription}</div>
                  <div className="text-[10px] text-stone-400 font-mono mt-0.5">{typeof window !== 'undefined' ? window.location.host : 'luhulima.my.id'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
