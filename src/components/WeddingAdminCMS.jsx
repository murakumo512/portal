import React, { useState } from 'react';
import {
  Award,
  Calendar,
  Camera,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Heart,
  Layers,
  Phone,
  Plus,
  Radio,
  Send,
  Trash2,
  Upload
} from 'lucide-react';

export function WeddingAdminCMS({
  weddingData,
  setWeddingData,
  saveWeddingToBackend,
  showToast,
  navigateTo
}) {
  const [subTab, setSubTab] = useState('couple');
  const [isUploading, setIsUploading] = useState(false);
  const [guestNameInput, setGuestNameInput] = useState('');
  const [copiedGuestLink, setCopiedGuestLink] = useState(false);

  const handleFieldChange = (path, value) => {
    const keys = path.split('.');
    const next = JSON.parse(JSON.stringify(weddingData));
    let cur = next;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!cur[keys[i]]) cur[keys[i]] = {};
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = value;
    setWeddingData(next);
  };

  const handleFileUpload = async (e, path) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    showToast('Mengupload foto ke server...', 'info');
    const formData = new FormData();
    formData.append('photos', file);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const result = await res.json();
        if (result.uploaded && result.uploaded.length > 0) {
          const url = result.uploaded[0].url;
          handleFieldChange(path, url);
          showToast('Foto berhasil diupload dan diperbarui!');
        }
      }
    } catch (err) {
      showToast('Gagal upload foto', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddGalleryPhoto = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploading(true);
    showToast('Mengupload foto galeri...', 'info');
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('photos', files[i]);
    }
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const result = await res.json();
        if (result.uploaded && result.uploaded.length > 0) {
          const currentPhotos = weddingData.gallery?.photos || [];
          const newPhotos = result.uploaded.map((u, idx) => ({
            id: String(Date.now() + idx),
            url: u.url,
            caption: u.caption || `Momen ${currentPhotos.length + idx + 1}`,
            rotation: (idx % 2 === 0 ? 1.5 : -1.5)
          }));
          const next = {
            ...weddingData,
            gallery: {
              ...weddingData.gallery,
              photos: [...currentPhotos, ...newPhotos]
            }
          };
          setWeddingData(next);
          showToast(`${newPhotos.length} foto berhasil ditambahkan ke galeri!`);
        }
      }
    } catch (err) {
      showToast('Gagal upload foto galeri', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteGalleryPhoto = (id) => {
    const currentPhotos = weddingData.gallery?.photos || [];
    const nextPhotos = currentPhotos.filter(p => p.id !== id);
    const next = {
      ...weddingData,
      gallery: {
        ...weddingData.gallery,
        photos: nextPhotos
      }
    };
    setWeddingData(next);
    showToast('Foto galeri dihapus!');
  };

  const handleAddBankAccount = () => {
    const current = weddingData.gifts?.accounts || [];
    const newAcc = {
      id: String(Date.now()),
      bank: 'BCA',
      accNumber: '',
      holder: 'Mardonius Riel / Adinda Permatasiwi'
    };
    const next = {
      ...weddingData,
      gifts: {
        ...weddingData.gifts,
        accounts: [...current, newAcc]
      }
    };
    setWeddingData(next);
    showToast('Rekening bank baru ditambahkan!');
  };

  const handleDeleteBankAccount = (id) => {
    const current = weddingData.gifts?.accounts || [];
    const next = {
      ...weddingData,
      gifts: {
        ...weddingData.gifts,
        accounts: current.filter(a => a.id !== id)
      }
    };
    setWeddingData(next);
    showToast('Rekening bank dihapus!');
  };

  return (
    <div className="space-y-6">
      {/* Sub-Tabs Navigation for Wedding CMS */}
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-stone-200 pb-3">
        {[
          { id: 'couple', label: '💍 Info Pasangan & Cover', icon: Heart },
          { id: 'events', label: '📅 Waktu & Acara', icon: Calendar },
          { id: 'quote', label: '📜 Quote & Pesan', icon: FileText },
          { id: 'gallery', label: '📸 Galeri Foto', icon: Camera },
          { id: 'gifts', label: '🎁 Amplop & Kado', icon: Award },
          { id: 'settings', label: '⚙️ Musik, Tema & RSVP', icon: Radio },
          { id: 'custom', label: '✨ Section Kustom', icon: Layers },
          { id: 'share', label: '📨 Sebar Undangan', icon: Send }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 border-stone-800 transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-amber-500 text-stone-900 doodle-shadow'
                  : 'bg-white text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. INFO PASANGAN & COVER */}
      {subTab === 'couple' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
              <Camera className="w-4 h-4 text-amber-600" />
              <span>Foto Cover & Salam Pembuka</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <label className="block text-xs font-bold text-stone-700">Preview Foto Cover</label>
                <div className="w-full h-44 rounded-2xl border-2 border-dashed border-stone-400 overflow-hidden bg-stone-50 flex items-center justify-center relative">
                  {weddingData.coverPhoto ? (
                    <img
                      src={weddingData.coverPhoto}
                      alt="Cover"
                      style={{
                        objectPosition: `${typeof weddingData.coverPhotoPosX === 'number' ? weddingData.coverPhotoPosX : 50}% ${typeof weddingData.coverPhotoPosY === 'number' ? weddingData.coverPhotoPosY : 30}%`,
                        transform: `scale(${typeof weddingData.coverPhotoScale === 'number' ? weddingData.coverPhotoScale : 1.0})`,
                      }}
                      className="hd-photo-crisp w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-stone-400">Belum ada foto</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    id="cover-upload"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, 'coverPhoto')}
                  />
                  <label
                    htmlFor="cover-upload"
                    className="flex-1 py-2 px-3 rounded-xl bg-stone-900 text-white text-xs font-bold text-center cursor-pointer hover:bg-stone-800 flex items-center justify-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Foto Cover HD</span>
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="Atau masukkan URL foto cover..."
                  value={weddingData.coverPhoto || ''}
                  onChange={(e) => handleFieldChange('coverPhoto', e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs"
                />
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-300 space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-stone-600">
                    <span>Geser Kiri ↔ Kanan ({typeof weddingData.coverPhotoPosX === 'number' ? weddingData.coverPhotoPosX : 50}%)</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...weddingData, coverPhotoPosX: 50, coverPhotoPosY: 30, coverPhotoScale: 1.0 };
                        setWeddingData(next);
                      }}
                      className="text-amber-700 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={typeof weddingData.coverPhotoPosX === 'number' ? weddingData.coverPhotoPosX : 50}
                    onChange={(e) => handleFieldChange('coverPhotoPosX', Number(e.target.value))}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-stone-600">
                    <span>Geser Atas ↕ Bawah</span>
                    <span>{typeof weddingData.coverPhotoPosY === 'number' ? weddingData.coverPhotoPosY : 30}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={typeof weddingData.coverPhotoPosY === 'number' ? weddingData.coverPhotoPosY : 30}
                    onChange={(e) => handleFieldChange('coverPhotoPosY', Number(e.target.value))}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-stone-600">
                    <span>Perbesar Pas Box</span>
                    <span>{Math.round((typeof weddingData.coverPhotoScale === 'number' ? weddingData.coverPhotoScale : 1.0) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="155"
                    value={Math.round((typeof weddingData.coverPhotoScale === 'number' ? weddingData.coverPhotoScale : 1.0) * 100)}
                    onChange={(e) => handleFieldChange('coverPhotoScale', Number(e.target.value) / 100)}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Ucapan Manis / Salam Pembuka (Tampil di Doodle Mode)
                  </label>
                  <textarea
                    rows="3"
                    value={weddingData.greetingText || ''}
                    onChange={(e) => handleFieldChange('greetingText', e.target.value)}
                    className="w-full p-3 rounded-xl border-2 border-stone-800 text-sm font-medium"
                    placeholder="Contoh: Selamat Pagi Cintaku, Semangat for tudei ❤️..."
                  />
                </div>



                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Label Tanggal di Hero
                    </label>
                    <input
                      type="text"
                      value={weddingData.eventDateText || ''}
                      onChange={(e) => handleFieldChange('eventDateText', e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-medium"
                      placeholder="Contoh: December 31, 2026"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Waktu Target Countdown (ISO Format)
                    </label>
                    <input
                      type="datetime-local"
                      value={(weddingData.targetCountdownDate || '').substring(0, 16)}
                      onChange={(e) => handleFieldChange('targetCountdownDate', e.target.value)}
                      className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GLOBAL PHOTO BOX LAYOUT, BADGE POSITION & HD HOVER ZOOM CONTROLS */}
          <div className="p-5 rounded-3xl bg-amber-50/75 border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
              <span>🖼️ Tata Letak Kotak Foto Mempelai & Efek Hover Zoom HD</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Posisi Label "Mempelai Pria / Wanita"
                </label>
                <select
                  value={weddingData.photoSettings?.badgePosition || 'bottom-overlap'}
                  onChange={(e) => handleFieldChange('photoSettings.badgePosition', e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-xs font-extrabold bg-white"
                >
                  <option value="bottom-overlap">✨ Menempel di Bawah Tengah Foto (Rapi)</option>
                  <option value="top-pill">🎀 Di Atas Bingkai Foto</option>
                  <option value="above-name">📝 Di Atas Nama Mempelai</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border-2 border-stone-800">
                <div>
                  <div className="text-xs font-black text-stone-900">🔍 Hover Zoom HD di Laptop</div>
                  <div className="text-[11px] text-stone-500">Foto polaroid membesar jernih saat di-hover</div>
                </div>
                <input
                  type="checkbox"
                  checked={weddingData.photoSettings?.enableHoverZoom !== false}
                  onChange={(e) => handleFieldChange('photoSettings.enableHoverZoom', e.target.checked)}
                  className="w-5 h-5 accent-stone-900 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Skala Zoom Saat Hover Laptop
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: 1.05, label: 'Halus' },
                    { val: 1.09, label: 'Sedang HD' },
                    { val: 1.15, label: 'Besar HD' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => handleFieldChange('photoSettings.hoverZoomScale', opt.val)}
                      className={`py-2 rounded-xl text-xs font-bold border-2 cursor-pointer ${
                        Number(weddingData.photoSettings?.hoverZoomScale || 1.09) === opt.val
                          ? 'bg-stone-900 text-amber-200 border-stone-900'
                          : 'bg-white text-stone-700 border-stone-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* DUA MEMPELAI (ADO & ADINDA) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* MEMPELAI PRIA (ADO) */}
            <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
              <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
                <span>🤵 Mempelai Pria (Groom)</span>
              </h3>
              <div className="flex gap-4 items-center">
                <div className="w-28 h-36 rounded-xl border-2 border-stone-800 overflow-hidden bg-stone-50 shrink-0">
                  <img
                    src={weddingData.couple?.groom?.photo || '/uploads/nikah/dinda2.jpeg'}
                    alt="Ado"
                    style={{
                      objectPosition: `${typeof weddingData.couple?.groom?.posX === 'number' ? weddingData.couple.groom.posX : 50}% ${typeof weddingData.couple?.groom?.posY === 'number' ? weddingData.couple.groom.posY : 34}%`,
                      transform: `scale(${typeof weddingData.couple?.groom?.scale === 'number' ? weddingData.couple.groom.scale : 1.04})`,
                    }}
                    className="hd-photo-crisp w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2 flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    id="groom-upload"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, 'couple.groom.photo')}
                  />
                  <label
                    htmlFor="groom-upload"
                    className="inline-flex py-1.5 px-3 rounded-lg bg-stone-900 text-white text-xs font-bold cursor-pointer hover:bg-stone-800 items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Ganti Foto Pria (HD)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="URL Foto Pria..."
                    value={weddingData.couple?.groom?.photo || ''}
                    onChange={(e) => handleFieldChange('couple.groom.photo', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Label Badge (cth: 🤵 Mempelai Pria)"
                    value={weddingData.couple?.groom?.badgeLabel || '🤵 Mempelai Pria'}
                    onChange={(e) => handleFieldChange('couple.groom.badgeLabel', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs font-bold"
                  />
                </div>
              </div>

              {/* Framing Sliders Groom */}
              <div className="p-3 rounded-2xl bg-emerald-50/60 border border-stone-300 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-stone-800">🎯 Geser Posisi Foto Pria Agar Pas di Box</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = JSON.parse(JSON.stringify(weddingData));
                      if (!next.couple) next.couple = {};
                      next.couple.groom = { ...(next.couple.groom || {}), posX: 50, posY: 34, scale: 1.04 };
                      setWeddingData(next);
                    }}
                    className="text-[10px] font-bold text-emerald-700 hover:underline cursor-pointer"
                  >
                    Reset Ideal
                  </button>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Geser Kiri ↔ Kanan</span>
                  <span>{typeof weddingData.couple?.groom?.posX === 'number' ? weddingData.couple.groom.posX : 50}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={typeof weddingData.couple?.groom?.posX === 'number' ? weddingData.couple.groom.posX : 50}
                  onChange={(e) => handleFieldChange('couple.groom.posX', Number(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Geser Atas ↕ Bawah</span>
                  <span>{typeof weddingData.couple?.groom?.posY === 'number' ? weddingData.couple.groom.posY : 34}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={typeof weddingData.couple?.groom?.posY === 'number' ? weddingData.couple.groom.posY : 34}
                  onChange={(e) => handleFieldChange('couple.groom.posY', Number(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Perbesar Pas Box</span>
                  <span>{Math.round((typeof weddingData.couple?.groom?.scale === 'number' ? weddingData.couple.groom.scale : 1.04) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="165"
                  value={Math.round((typeof weddingData.couple?.groom?.scale === 'number' ? weddingData.couple.groom.scale : 1.04) * 100)}
                  onChange={(e) => handleFieldChange('couple.groom.scale', Number(e.target.value) / 100)}
                  className="w-full accent-stone-900 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={weddingData.couple?.groom?.fullName || ''}
                  onChange={(e) => handleFieldChange('couple.groom.fullName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
                  placeholder="Mardonius Riel"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nama Panggilan</label>
                <input
                  type="text"
                  value={weddingData.couple?.groom?.shortName || ''}
                  onChange={(e) => handleFieldChange('couple.groom.shortName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
                  placeholder="Ado"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nama Ayah</label>
                  <input
                    type="text"
                    value={weddingData.couple?.groom?.father || ''}
                    onChange={(e) => handleFieldChange('couple.groom.father', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                    placeholder="Bapak Haha"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nama Ibu</label>
                  <input
                    type="text"
                    value={weddingData.couple?.groom?.mother || ''}
                    onChange={(e) => handleFieldChange('couple.groom.mother', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                    placeholder="Ibu Hihi"
                  />
                </div>
              </div>
            </div>

            {/* MEMPELAI WANITA (ADINDA) */}
            <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
              <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
                <span>👰 Mempelai Wanita (Bride)</span>
              </h3>
              <div className="flex gap-4 items-center">
                <div className="w-28 h-36 rounded-xl border-2 border-stone-800 overflow-hidden bg-stone-50 shrink-0">
                  <img
                    src={weddingData.couple?.bride?.photo || '/uploads/nikah/dinda1.jpeg'}
                    alt="Adinda"
                    style={{
                      objectPosition: `${typeof weddingData.couple?.bride?.posX === 'number' ? weddingData.couple.bride.posX : 50}% ${typeof weddingData.couple?.bride?.posY === 'number' ? weddingData.couple.bride.posY : 66}%`,
                      transform: `scale(${typeof weddingData.couple?.bride?.scale === 'number' ? weddingData.couple.bride.scale : 1.08})`,
                    }}
                    className="hd-photo-crisp w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2 flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    id="bride-upload"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, 'couple.bride.photo')}
                  />
                  <label
                    htmlFor="bride-upload"
                    className="inline-flex py-1.5 px-3 rounded-lg bg-stone-900 text-white text-xs font-bold cursor-pointer hover:bg-stone-800 items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Ganti Foto Wanita (HD)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="URL Foto Wanita..."
                    value={weddingData.couple?.bride?.photo || ''}
                    onChange={(e) => handleFieldChange('couple.bride.photo', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Label Badge (cth: 👰 Mempelai Wanita)"
                    value={weddingData.couple?.bride?.badgeLabel || '👰 Mempelai Wanita'}
                    onChange={(e) => handleFieldChange('couple.bride.badgeLabel', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs font-bold"
                  />
                </div>
              </div>

              {/* Framing Sliders Bride */}
              <div className="p-3 rounded-2xl bg-rose-50/60 border border-stone-300 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-stone-800">🎯 Geser Posisi Foto Wanita Agar Pas di Box</span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = JSON.parse(JSON.stringify(weddingData));
                      if (!next.couple) next.couple = {};
                      next.couple.bride = { ...(next.couple.bride || {}), posX: 50, posY: 66, scale: 1.08 };
                      setWeddingData(next);
                    }}
                    className="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    Reset Ideal
                  </button>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Geser Kiri ↔ Kanan</span>
                  <span>{typeof weddingData.couple?.bride?.posX === 'number' ? weddingData.couple.bride.posX : 50}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={typeof weddingData.couple?.bride?.posX === 'number' ? weddingData.couple.bride.posX : 50}
                  onChange={(e) => handleFieldChange('couple.bride.posX', Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Geser Atas ↕ Bawah</span>
                  <span>{typeof weddingData.couple?.bride?.posY === 'number' ? weddingData.couple.bride.posY : 66}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={typeof weddingData.couple?.bride?.posY === 'number' ? weddingData.couple.bride.posY : 66}
                  onChange={(e) => handleFieldChange('couple.bride.posY', Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-stone-600">
                  <span>Perbesar Pas Box</span>
                  <span>{Math.round((typeof weddingData.couple?.bride?.scale === 'number' ? weddingData.couple.bride.scale : 1.08) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="165"
                  value={Math.round((typeof weddingData.couple?.bride?.scale === 'number' ? weddingData.couple.bride.scale : 1.08) * 100)}
                  onChange={(e) => handleFieldChange('couple.bride.scale', Number(e.target.value) / 100)}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={weddingData.couple?.bride?.fullName || ''}
                  onChange={(e) => handleFieldChange('couple.bride.fullName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
                  placeholder="Adinda Permatasiwi"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Nama Panggilan</label>
                <input
                  type="text"
                  value={weddingData.couple?.bride?.shortName || ''}
                  onChange={(e) => handleFieldChange('couple.bride.shortName', e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
                  placeholder="Adinda"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nama Ayah</label>
                  <input
                    type="text"
                    value={weddingData.couple?.bride?.father || ''}
                    onChange={(e) => handleFieldChange('couple.bride.father', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                    placeholder="Bapak Haha"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Nama Ibu</label>
                  <input
                    type="text"
                    value={weddingData.couple?.bride?.mother || ''}
                    onChange={(e) => handleFieldChange('couple.bride.mother', e.target.value)}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                    placeholder="Ibu Hihi"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. WAKTU & ACARA */}
      {subTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PEMBERKATAN */}
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
              <Calendar className="w-4 h-4 text-amber-600" />
              <span>Acara 1: Pemberkatan</span>
            </h3>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Acara</label>
              <input
                type="text"
                value={weddingData.events?.pemberkatan?.title || ''}
                onChange={(e) => handleFieldChange('events.pemberkatan.title', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Hari & Tanggal</label>
                <input
                  type="text"
                  value={weddingData.events?.pemberkatan?.date || ''}
                  onChange={(e) => handleFieldChange('events.pemberkatan.date', e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Jam / Waktu</label>
                <input
                  type="text"
                  value={weddingData.events?.pemberkatan?.time || ''}
                  onChange={(e) => handleFieldChange('events.pemberkatan.time', e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300 text-xs font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Nama Tempat / Venue</label>
              <input
                type="text"
                value={weddingData.events?.pemberkatan?.venue || ''}
                onChange={(e) => handleFieldChange('events.pemberkatan.venue', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Alamat Lengkap</label>
              <textarea
                rows="3"
                value={weddingData.events?.pemberkatan?.address || ''}
                onChange={(e) => handleFieldChange('events.pemberkatan.address', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Link Google Maps</label>
              <input
                type="text"
                value={weddingData.events?.pemberkatan?.mapUrl || ''}
                onChange={(e) => handleFieldChange('events.pemberkatan.mapUrl', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium text-blue-600"
              />
            </div>
          </div>

          {/* RESEPSI */}
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
              <Calendar className="w-4 h-4 text-amber-600" />
              <span>Acara 2: Resepsi</span>
            </h3>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Acara</label>
              <input
                type="text"
                value={weddingData.events?.resepsi?.title || ''}
                onChange={(e) => handleFieldChange('events.resepsi.title', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Hari & Tanggal</label>
                <input
                  type="text"
                  value={weddingData.events?.resepsi?.date || ''}
                  onChange={(e) => handleFieldChange('events.resepsi.date', e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Jam / Waktu</label>
                <input
                  type="text"
                  value={weddingData.events?.resepsi?.time || ''}
                  onChange={(e) => handleFieldChange('events.resepsi.time', e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300 text-xs font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Nama Tempat / Venue</label>
              <input
                type="text"
                value={weddingData.events?.resepsi?.venue || ''}
                onChange={(e) => handleFieldChange('events.resepsi.venue', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Alamat Lengkap</label>
              <textarea
                rows="3"
                value={weddingData.events?.resepsi?.address || ''}
                onChange={(e) => handleFieldChange('events.resepsi.address', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Link Google Maps</label>
              <input
                type="text"
                value={weddingData.events?.resepsi?.mapUrl || ''}
                onChange={(e) => handleFieldChange('events.resepsi.mapUrl', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium text-blue-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. QUOTE & PESAN PENUTUP */}
      {subTab === 'quote' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Quote Pembuka & Pengantar Pasangan</span>
            </h3>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Teks Quote / Ayat Cinta
              </label>
              <textarea
                rows="3"
                value={weddingData.quote?.text || ''}
                onChange={(e) => handleFieldChange('quote.text', e.target.value)}
                className="w-full p-3 rounded-xl border-2 border-stone-800 text-sm font-medium"
                placeholder="Contoh: May we never lose the courage..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Sumber / Referensi Quote (Opsional)
              </label>
              <input
                type="text"
                value={weddingData.quote?.source || ''}
                onChange={(e) => handleFieldChange('quote.source', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium"
                placeholder="Contoh: 1 Korintus 13:4-7 / Anonim"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Pengantar Section Pasangan ("Kami Yang Berbahagia")
              </label>
              <textarea
                rows="2"
                value={weddingData.coupleSectionIntro || ''}
                onChange={(e) => handleFieldChange('coupleSectionIntro', e.target.value)}
                className="w-full p-3 rounded-xl border-2 border-stone-800 text-sm font-medium"
              />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
              <Heart className="w-4 h-4 text-amber-600" />
              <span>Pesan Penutup & Terima Kasih</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <label className="block text-xs font-bold text-stone-700">Foto Penutup Bawah</label>
                <div className="w-full h-40 rounded-2xl border-2 border-dashed border-stone-400 overflow-hidden bg-stone-50 flex items-center justify-center">
                  {weddingData.thankYou?.photo ? (
                    <img
                      src={weddingData.thankYou.photo}
                      alt="Thank You"
                      style={{
                        objectPosition: `${typeof weddingData.thankYou?.posX === 'number' ? weddingData.thankYou.posX : 50}% ${typeof weddingData.thankYou?.posY === 'number' ? weddingData.thankYou.posY : 38}%`,
                        transform: `scale(${typeof weddingData.thankYou?.scale === 'number' ? weddingData.thankYou.scale : 1.0})`,
                      }}
                      className="hd-photo-crisp w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-stone-400">Belum ada foto</span>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  id="thankyou-upload"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, 'thankYou.photo')}
                />
                <label
                  htmlFor="thankyou-upload"
                  className="w-full py-2 px-3 rounded-xl bg-stone-900 text-white text-xs font-bold text-center cursor-pointer hover:bg-stone-800 flex items-center justify-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Foto Penutup HD</span>
                </label>
                <input
                  type="text"
                  placeholder="URL Foto..."
                  value={weddingData.thankYou?.photo || ''}
                  onChange={(e) => handleFieldChange('thankYou.photo', e.target.value)}
                  className="w-full p-2 rounded-lg border border-stone-300 text-xs"
                />
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-300 space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-stone-600">
                    <span>Geser Atas ↕ Bawah ({typeof weddingData.thankYou?.posY === 'number' ? weddingData.thankYou.posY : 38}%)</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={typeof weddingData.thankYou?.posY === 'number' ? weddingData.thankYou.posY : 38}
                    onChange={(e) => handleFieldChange('thankYou.posY', Number(e.target.value))}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-stone-600">
                    <span>Perbesar ({Math.round((typeof weddingData.thankYou?.scale === 'number' ? weddingData.thankYou.scale : 1.0) * 100)}%)</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="155"
                    value={Math.round((typeof weddingData.thankYou?.scale === 'number' ? weddingData.thankYou.scale : 1.0) * 100)}
                    onChange={(e) => handleFieldChange('thankYou.scale', Number(e.target.value) / 100)}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Judul Penutup</label>
                  <input
                    type="text"
                    value={weddingData.thankYou?.title || ''}
                    onChange={(e) => handleFieldChange('thankYou.title', e.target.value)}
                    className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Pesan Terima Kasih</label>
                  <textarea
                    rows="3"
                    value={weddingData.thankYou?.message || ''}
                    onChange={(e) => handleFieldChange('thankYou.message', e.target.value)}
                    className="w-full p-3 rounded-xl border-2 border-stone-800 text-sm font-medium"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Kalimat Pengantar Nama</label>
                    <input
                      type="text"
                      value={weddingData.thankYou?.closingText || ''}
                      onChange={(e) => handleFieldChange('thankYou.closingText', e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Tanda Tangan Nama</label>
                    <input
                      type="text"
                      value={weddingData.thankYou?.signature || ''}
                      onChange={(e) => handleFieldChange('thankYou.signature', e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. GALERI FOTO */}
      {subTab === 'gallery' && (
        <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-stone-200 pb-4">
            <div>
              <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
                <Camera className="w-4 h-4 text-amber-600" />
                <span>Galeri Foto Undangan</span>
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">Kelola foto-foto manis yang tampil di section Galeri</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="file"
                multiple
                accept="image/*"
                id="gallery-multi-upload"
                className="hidden"
                onChange={handleAddGalleryPhoto}
              />
              <label
                htmlFor="gallery-multi-upload"
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Upload Foto Baru</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Section Galeri</label>
              <input
                type="text"
                value={weddingData.gallery?.title || ''}
                onChange={(e) => handleFieldChange('gallery.title', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Sub-judul Galeri</label>
              <input
                type="text"
                value={weddingData.gallery?.subtitle || ''}
                onChange={(e) => handleFieldChange('gallery.subtitle', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-medium"
              />
            </div>
          </div>

          {/* FOTO LIST */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {(weddingData.gallery?.photos || []).map((photo, idx) => (
              <div key={photo.id || idx} className="p-3 rounded-2xl border-2 border-stone-800 bg-stone-50 space-y-2 relative">
                <div className="w-full h-36 rounded-xl overflow-hidden bg-stone-200">
                  <img src={photo.url} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Caption foto..."
                    value={photo.caption || ''}
                    onChange={(e) => {
                      const nextPhotos = [...weddingData.gallery.photos];
                      nextPhotos[idx] = { ...nextPhotos[idx], caption: e.target.value };
                      setWeddingData({ ...weddingData, gallery: { ...weddingData.gallery, photos: nextPhotos } });
                    }}
                    className="w-full p-1.5 rounded-lg border border-stone-300 text-xs font-medium"
                  />
                  <input
                    type="text"
                    placeholder="URL foto..."
                    value={photo.url || ''}
                    onChange={(e) => {
                      const nextPhotos = [...weddingData.gallery.photos];
                      nextPhotos[idx] = { ...nextPhotos[idx], url: e.target.value };
                      setWeddingData({ ...weddingData, gallery: { ...weddingData.gallery, photos: nextPhotos } });
                    }}
                    className="w-full p-1.5 rounded-lg border border-stone-300 text-[11px]"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-bold text-stone-500">#{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteGalleryPhoto(photo.id)}
                    className="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. REKENING AMPLOP DIGITAL */}
      {subTab === 'gifts' && (
        <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-stone-200 pb-4">
            <div>
              <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Amplop Digital & Rekening Hadiah</span>
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">Berikan opsi kemudahan tanda kasih secara digital untuk tamu</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={weddingData.gifts?.enabled ?? true}
                  onChange={(e) => handleFieldChange('gifts.enabled', e.target.checked)}
                  className="w-4 h-4 rounded text-amber-600 cursor-pointer"
                />
                <span className="text-xs font-bold text-stone-800">Tampilkan Section Amplop</span>
              </label>
              <button
                type="button"
                onClick={handleAddBankAccount}
                className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Tambah Bank</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Section Amplop</label>
              <input
                type="text"
                value={weddingData.gifts?.title || ''}
                onChange={(e) => handleFieldChange('gifts.title', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Keterangan / Sub-judul</label>
              <input
                type="text"
                value={weddingData.gifts?.subtitle || ''}
                onChange={(e) => handleFieldChange('gifts.subtitle', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-medium"
              />
            </div>
          </div>

          {/* BANK LIST */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {(weddingData.gifts?.accounts || []).map((acc, idx) => (
              <div key={acc.id || idx} className="p-4 rounded-2xl border-2 border-stone-800 bg-stone-50 space-y-3 relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-amber-700">Rekening #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteBankAccount(acc.id)}
                    className="p-1 rounded-lg text-rose-600 hover:bg-rose-100 cursor-pointer"
                    title="Hapus Rekening"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-600">Bank</label>
                    <input
                      type="text"
                      value={acc.bank || ''}
                      onChange={(e) => {
                        const next = [...weddingData.gifts.accounts];
                        next[idx] = { ...next[idx], bank: e.target.value };
                        setWeddingData({ ...weddingData, gifts: { ...weddingData.gifts, accounts: next } });
                      }}
                      className="w-full p-2 rounded-lg border border-stone-300 text-xs font-bold"
                      placeholder="BCA"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-stone-600">Nomor Rekening</label>
                    <input
                      type="text"
                      value={acc.accNumber || ''}
                      onChange={(e) => {
                        const next = [...weddingData.gifts.accounts];
                        next[idx] = { ...next[idx], accNumber: e.target.value };
                        setWeddingData({ ...weddingData, gifts: { ...weddingData.gifts, accounts: next } });
                      }}
                      className="w-full p-2 rounded-lg border border-stone-300 text-xs font-mono font-bold"
                      placeholder="1234567890"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600">Atas Nama (Owner)</label>
                  <input
                    type="text"
                    value={acc.holder || ''}
                    onChange={(e) => {
                      const next = [...weddingData.gifts.accounts];
                      next[idx] = { ...next[idx], holder: e.target.value };
                      setWeddingData({ ...weddingData, gifts: { ...weddingData.gifts, accounts: next } });
                    }}
                    className="w-full p-2 rounded-lg border border-stone-300 text-xs font-medium"
                    placeholder="Mardonius Riel / Adinda Permatasiwi"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. MUSIK, TEMA & RSVP */}
      {subTab === 'settings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* MUSIK & TEMA DEFAULT */}
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
              <Radio className="w-4 h-4 text-amber-600" />
              <span>Musik Latar & Tema Default</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Tema Desain</label>
              <div className="p-3 rounded-xl border-2 border-stone-800 bg-amber-100 text-stone-900 doodle-shadow flex items-center gap-2 text-xs font-extrabold">
                <span>✏️ Doodle Sketchbook Mode (Aktif)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                URL Lagu Latar (Background Music)
              </label>
              <input
                type="text"
                value={weddingData.musicUrl || ''}
                onChange={(e) => handleFieldChange('musicUrl', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-xs font-mono font-medium"
                placeholder="/uploads/nikah/flowers.mp3"
              />
              <p className="text-[11px] text-stone-500 mt-1">Default file lagu: <code>flowers.mp3</code></p>
            </div>

            <div className="pt-3 border-t-2 border-stone-200 space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-300 cursor-pointer">
                <div>
                  <div className="text-xs font-black text-stone-900">✨ Animasi Doodle Background (/nikah)</div>
                  <div className="text-[11px] text-stone-500">Pesawat kertas, cincin, surat cinta, bintang & bunga berputar</div>
                </div>
                <input
                  type="checkbox"
                  checked={weddingData.doodleSettings?.showAnimatedDoodles !== false}
                  onChange={(e) => handleFieldChange('doodleSettings.showAnimatedDoodles', e.target.checked)}
                  className="w-5 h-5 accent-stone-900 cursor-pointer"
                />
              </label>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Keramaian Doodle Undangan</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    { id: 'super_ramai', label: 'Super Ramai 🎉' },
                    { id: 'ramai', label: 'Ramai ✨' },
                    { id: 'sedang', label: 'Sedang' },
                    { id: 'minimal', label: 'Minimalis' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFieldChange('doodleSettings.density', opt.id)}
                      className={`py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        (weddingData.doodleSettings?.density || 'super_ramai') === opt.id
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
                <label className="block text-xs font-bold text-stone-700 mb-1">Kecepatan Animasi Doodle</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'santai', label: 'Santai ☁️' },
                    { id: 'normal', label: 'Normal ✨' },
                    { id: 'lincah', label: 'Lincah ⚡' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFieldChange('doodleSettings.speed', opt.id)}
                      className={`py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        (weddingData.doodleSettings?.speed || 'normal') === opt.id
                          ? 'bg-amber-500 text-stone-900 border-stone-900'
                          : 'bg-stone-50 text-stone-700 border-stone-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RSVP FORM SETTINGS */}
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
            <h3 className="text-sm font-black uppercase text-stone-900 flex items-center gap-2 border-b-2 border-stone-200 pb-2">
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Pengaturan RSVP WhatsApp</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Nomor WhatsApp Tujuan Konfirmasi
              </label>
              <input
                type="text"
                value={weddingData.rsvp?.whatsappNumber || ''}
                onChange={(e) => handleFieldChange('rsvp.whatsappNumber', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-mono font-bold text-emerald-700"
                placeholder="6285162790669"
              />
              <p className="text-[11px] text-stone-500 mt-1">Format dengan kode negara tanpa simbol +, contoh: 6285162790669</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Form RSVP</label>
              <input
                type="text"
                value={weddingData.rsvp?.title || ''}
                onChange={(e) => handleFieldChange('rsvp.title', e.target.value)}
                className="w-full p-2.5 rounded-xl border-2 border-stone-800 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Sub-judul Form RSVP</label>
              <input
                type="text"
                value={weddingData.rsvp?.subtitle || ''}
                onChange={(e) => handleFieldChange('rsvp.subtitle', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-medium"
              />
            </div>
          </div>
        </div>
      )}
      {/* 7. CUSTOM SECTIONS EDITOR (/nikah) */}
      {subTab === 'custom' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-stone-200 pb-4 mb-6">
              <div>
                <h3 className="text-base font-black uppercase text-stone-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-600" />
                  <span>Section Kustom Undangan Nikah</span>
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Buat judul & section baru sesuka hati (misal: Dresscode, Cerita Cinta, Akomodasi, Live Streaming).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newId = `wed_custom_${Date.now()}`;
                  const customSecs = weddingData.customSections || [];
                  const newSec = {
                    id: newId,
                    title: `Section Kustom #${customSecs.length + 1}`,
                    subtitle: 'Keterangan atau sub-judul section kustom',
                    badge: 'INFO TAMBAHAN',
                    layout: 'grid',
                    items: [
                      {
                        id: `item_${Date.now()}_1`,
                        title: 'Item Pertama',
                        subtitle: 'Kategori / Detail',
                        date: '31 Des 2026',
                        description: 'Tuliskan informasi lengkap di sini.',
                        image: '',
                        link: ''
                      }
                    ]
                  };
                  setWeddingData({ ...weddingData, customSections: [...customSecs, newSec] });
                  showToast('Section kustom baru berhasil ditambahkan!');
                }}
                className="px-4 py-2 rounded-xl text-xs font-black bg-stone-900 hover:bg-black text-amber-200 border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>+ Tambah Section Baru</span>
              </button>
            </div>

            {(!weddingData.customSections || weddingData.customSections.length === 0) ? (
              <div className="text-center py-12 border-2 border-dashed border-stone-300 rounded-2xl bg-stone-50 text-stone-500 text-xs">
                Belum ada section kustom di website undangan nikah. Klik tombol <b>+ Tambah Section Baru</b> di atas untuk membuat section baru!
              </div>
            ) : (
              <div className="space-y-6">
                {weddingData.customSections.map((sec, secIdx) => (
                  <div key={sec.id} className="p-5 rounded-2xl border-2 border-stone-800 bg-stone-50 doodle-shadow space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-stone-900 text-white text-xs font-black flex items-center justify-center font-mono">
                          #{secIdx + 1}
                        </span>
                        <input
                          type="text"
                          value={sec.title || ''}
                          onChange={(e) => {
                            const next = [...weddingData.customSections];
                            next[secIdx] = { ...next[secIdx], title: e.target.value };
                            setWeddingData({ ...weddingData, customSections: next });
                          }}
                          className="px-3 py-1.5 rounded-lg border border-stone-400 font-bold text-sm bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                          placeholder="Judul Section"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-white rounded-lg border border-stone-300 p-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...weddingData.customSections];
                              next[secIdx] = { ...next[secIdx], layout: 'grid' };
                              setWeddingData({ ...weddingData, customSections: next });
                            }}
                            className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                              sec.layout !== 'timeline' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                            }`}
                          >
                            Model Kotak
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...weddingData.customSections];
                              next[secIdx] = { ...next[secIdx], layout: 'timeline' };
                              setWeddingData({ ...weddingData, customSections: next });
                            }}
                            className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                              sec.layout === 'timeline' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                            }`}
                          >
                            Model Timeline
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Hapus section "${sec.title}"?`)) {
                              const next = weddingData.customSections.filter((_, i) => i !== secIdx);
                              setWeddingData({ ...weddingData, customSections: next });
                              showToast('Section dihapus.');
                            }
                          }}
                          className="p-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 cursor-pointer"
                          title="Hapus Section"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1">Sub-judul Section</label>
                        <input
                          type="text"
                          value={sec.subtitle || ''}
                          onChange={(e) => {
                            const next = [...weddingData.customSections];
                            next[secIdx] = { ...next[secIdx], subtitle: e.target.value };
                            setWeddingData({ ...weddingData, customSections: next });
                          }}
                          className="w-full p-2 rounded-lg border border-stone-300 text-xs bg-white"
                          placeholder="Sub-judul penjelas"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-600 mb-1">Badge Teks (Stiker)</label>
                        <input
                          type="text"
                          value={sec.badge || ''}
                          onChange={(e) => {
                            const next = [...weddingData.customSections];
                            next[secIdx] = { ...next[secIdx], badge: e.target.value };
                            setWeddingData({ ...weddingData, customSections: next });
                          }}
                          className="w-full p-2 rounded-lg border border-stone-300 text-xs bg-white uppercase font-bold"
                          placeholder="Contoh: DRESSCODE"
                        />
                      </div>
                    </div>

                    {/* ITEMS LIST */}
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-stone-800 uppercase tracking-wide">
                          Daftar Kartu / Item ({(sec.items || []).length})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...weddingData.customSections];
                            const curItems = next[secIdx].items || [];
                            next[secIdx] = {
                              ...next[secIdx],
                              items: [
                                ...curItems,
                                {
                                  id: `item_${Date.now()}_${curItems.length + 1}`,
                                  title: `Item Baru #${curItems.length + 1}`,
                                  subtitle: '',
                                  date: '',
                                  description: '',
                                  image: '',
                                  link: ''
                                }
                              ]
                            };
                            setWeddingData({ ...weddingData, customSections: next });
                          }}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-400 hover:bg-amber-500 text-stone-900 border border-stone-800 flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>+ Tambah Item</span>
                        </button>
                      </div>

                      {(sec.items || []).map((item, itemIdx) => (
                        <div key={item.id || itemIdx} className="p-3.5 rounded-xl border border-stone-300 bg-white space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-stone-500 font-mono">Item #{itemIdx + 1}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items = next[secIdx].items.filter((_, i) => i !== itemIdx);
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="text-stone-400 hover:text-rose-600 p-1"
                              title="Hapus Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={item.title || ''}
                              onChange={(e) => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items[itemIdx].title = e.target.value;
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="p-2 rounded border border-stone-300 text-xs font-bold"
                              placeholder="Judul Item"
                            />
                            <input
                              type="text"
                              value={item.subtitle || ''}
                              onChange={(e) => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items[itemIdx].subtitle = e.target.value;
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="p-2 rounded border border-stone-300 text-xs"
                              placeholder="Sub-judul / Peran"
                            />
                            <input
                              type="text"
                              value={item.date || ''}
                              onChange={(e) => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items[itemIdx].date = e.target.value;
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="p-2 rounded border border-stone-300 text-xs font-mono"
                              placeholder="Tanggal / Waktu"
                            />
                          </div>

                          <textarea
                            rows="2"
                            value={item.description || ''}
                            onChange={(e) => {
                              const next = [...weddingData.customSections];
                              next[secIdx].items[itemIdx].description = e.target.value;
                              setWeddingData({ ...weddingData, customSections: next });
                            }}
                            className="w-full p-2 rounded border border-stone-300 text-xs"
                            placeholder="Deskripsi penjelasan item..."
                          />

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={item.image || ''}
                              onChange={(e) => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items[itemIdx].image = e.target.value;
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="p-1.5 rounded border border-stone-300 text-[11px] font-mono"
                              placeholder="URL Foto (opsional)"
                            />
                            <input
                              type="text"
                              value={item.link || ''}
                              onChange={(e) => {
                                const next = [...weddingData.customSections];
                                next[secIdx].items[itemIdx].link = e.target.value;
                                setWeddingData({ ...weddingData, customSections: next });
                              }}
                              className="p-1.5 rounded border border-stone-300 text-[11px] font-mono"
                              placeholder="Tautan Link Web (opsional)"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 8: SEBAR UNDANGAN WHATSAPP (LINK PERSONAL TAMU + PREVIEW OG) */}
      {subTab === 'share' && (() => {
        const origin = typeof window !== 'undefined' ? window.location.origin : 'https://luhulima.my.id';
        const cleanGuest = guestNameInput.trim();
        const personalUrl = cleanGuest
          ? `${origin}/nikah?to=${encodeURIComponent(cleanGuest)}`
          : `${origin}/nikah`;
        const groomName = weddingData?.couple?.groom?.shortName || 'Ado';
        const brideName = weddingData?.couple?.bride?.shortName || 'Adinda';
        const dateStr = weddingData?.eventDateText || '31 Desember 2026';
        const waMessage = cleanGuest
          ? `Kepada Yth. *${cleanGuest}*,\n\nTanpa mengurangi rasa hormat, kami *${groomName} & ${brideName}* bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami pada *${dateStr}*.\n\nBuka undangan digital & konfirmasi kehadiran melalui tautan berikut:\n${personalUrl}\n\nMerupakan suatu kehormatan bagi kami apabila berkenan hadir dan memberikan doa restu. Terima kasih 🙏❤️`
          : `Halo! Kami *${groomName} & ${brideName}* mengundang Bapak/Ibu/Saudara/i ke hari bahagia kami pada *${dateStr}*.\n\nBuka undangan digital kami:\n${personalUrl}`;
        const waShareHref = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

        return (
          <div className="bg-amber-50/70 p-4 sm:p-6 rounded-2xl border-2 border-stone-800 doodle-shadow space-y-5">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-stone-900">
                📨 Generator Link Undangan Personal Tamu
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Buat tautan khusus berisi nama tamu agar saat dibagikan di WhatsApp muncul kartu pratinjau bertuliskan nama tamu, sapaan khusus di layar sampul, dan form RSVP otomatis terisi namanya.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-xs font-extrabold text-stone-700 mb-1.5">
                  Nama Tamu Undangan
                </label>
                <input
                  type="text"
                  value={guestNameInput}
                  onChange={(e) => setGuestNameInput(e.target.value)}
                  placeholder="Contoh: Budi Santoso & Keluarga"
                  className="w-full p-3 rounded-xl border-2 border-stone-800 bg-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    try { navigator.clipboard.writeText(personalUrl); } catch (e) {}
                    setCopiedGuestLink(true);
                    showToast('Link undangan personal berhasil disalin!');
                    setTimeout(() => setCopiedGuestLink(false), 2500);
                  }}
                  className="px-4 py-3 rounded-xl bg-white hover:bg-stone-100 text-stone-900 text-xs font-extrabold border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedGuestLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedGuestLink ? 'Tersalin!' : 'Salin Link'}</span>
                </button>

                <a
                  href={personalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-amber-300 hover:bg-amber-400 text-stone-900 text-xs font-extrabold border-2 border-stone-800 doodle-shadow flex items-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Preview</span>
                </a>

                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold border-2 border-stone-900 doodle-shadow flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-stone-300 space-y-2">
              <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Link Aktif:</div>
              <div className="font-mono text-xs sm:text-sm font-bold text-amber-900 break-all">{personalUrl}</div>
              <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider pt-2">Pratinjau Pesan WhatsApp:</div>
              <pre className="text-xs text-stone-700 whitespace-pre-wrap font-sans bg-stone-50 p-3 rounded-lg border border-stone-200">{waMessage}</pre>
            </div>
          </div>
        );
      })()}

    </div>
  );
}
