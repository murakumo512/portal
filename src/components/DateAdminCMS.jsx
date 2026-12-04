import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Copy, ExternalLink, Heart, MessageCircle, RefreshCw, Sparkles, Trash2, Upload } from 'lucide-react';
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


// Input list yang menyimpan teks mentah (Enter / koma tetap bisa diketik),
// lalu hanya mengirim array bersih ke parent.
function ListField({ value, onChange, separator = 'newline', rows = 4, className = '' }) {
  const joiner = separator === 'comma' ? ', ' : '\n';
  const [text, setText] = useState(() => (Array.isArray(value) ? value : []).join(joiner));
  const lastEmitted = useRef(null);

  useEffect(() => {
    const incoming = JSON.stringify(Array.isArray(value) ? value : []);
    if (incoming !== lastEmitted.current) {
      setText((Array.isArray(value) ? value : []).join(joiner));
    }
  }, [value]);

  const parse = (raw) =>
    raw
      .split(separator === 'comma' ? ',' : '\n')
      .map((x) => x.trim())
      .filter(Boolean);

  const handle = (e) => {
    const raw = e.target.value;
    setText(raw);
    const arr = parse(raw);
    lastEmitted.current = JSON.stringify(arr);
    onChange(arr);
  };

  if (separator === 'comma') {
    return <input type="text" value={text} onChange={handle} className={className} />;
  }
  return <textarea rows={rows} value={text} onChange={handle} className={className} />;
}

export function DateAdminCMS({ dateData, setDateData, saveDateToBackend, showToast }) {
  const [subTab, setSubTab] = useState('ask');
  const [responses, setResponses] = useState([]);
  const [loadingResponses, setLoadingResponses] = useState(false);
  const [isUploadingImg, setIsUploadingImg] = useState(false);

  const d = mergeDateData(dateData);

  const handleUploadCustomImage = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setIsUploadingImg(true);
    showToast('Mengupload gambar ke server...', 'info');
    const formData = new FormData();
    formData.append('photos', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      if (res.ok) {
        const result = await res.json();
        if (result.uploaded && result.uploaded.length > 0) {
          const url = result.uploaded[0].url;
          const next = updateDate((prev) => ({
            ...prev,
            ask: { ...(prev.ask || {}), illustrationMode: 'custom', customImageUrl: url },
          }));
          if (saveDateToBackend) await saveDateToBackend(next);
          showToast('Gambar berhasil diupload & disimpan! 💙');
        }
      } else {
        showToast('Gagal mengupload gambar.', 'error');
      }
    } catch (_) {
      showToast('Gagal mengupload gambar.', 'error');
    } finally {
      setIsUploadingImg(false);
      e.target.value = '';
    }
  };

  const updateDate = (updater) => {
    const base = mergeDateData(dateData);
    const next = typeof updater === 'function' ? updater(base) : updater;
    setDateData(next);
    return next;
  };

  const handleField = (section, key, val) => {
    updateDate((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: val,
      },
    }));
  };

  const loadResponses = async () => {
    setLoadingResponses(true);
    try {
      const res = await fetch('/api/date-responses', { credentials: 'same-origin' });
      if (res.ok) {
        const list = await res.json();
        setResponses(Array.isArray(list) ? list : []);
      }
    } catch (_) {}
    setLoadingResponses(false);
  };

  useEffect(() => {
    if (subTab === 'responses') {
      loadResponses();
    }
  }, [subTab]);

  const handleDeleteResponse = async (id) => {
    try {
      const res = await fetch(`/api/date-responses/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      if (res.ok) {
        setResponses((prev) => prev.filter((item) => item.id !== id));
        showToast('Jawaban dihapus.');
      }
    } catch (_) {
      showToast('Gagal menghapus jawaban.', 'error');
    }
  };

  const tabs = [
    { id: 'ask', label: '🐻 Layar Tanya' },
    { id: 'form', label: '📝 Form & Pilihan' },
    { id: 'ticket', label: '🎫 Tiket, WA & Preview' },
    { id: 'responses', label: '💌 Jawaban Masuk' },
  ];

  const secretUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/date`
    : 'https://luhulima.my.id/date';

  return (
    <div className="space-y-6">
      {/* Secret Link Banner */}
      <div className="bg-sky-50 rounded-3xl border-2 border-stone-800 p-4 sm:p-5 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-black uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-sky-600" />
            <span>Halaman Rahasia /date (Tidak Ditampilkan di Portal Utama)</span>
          </div>
          <p className="text-xs text-stone-600 mt-1">
            Hanya orang yang kamu kirimi link <span className="font-mono font-bold text-stone-900">{secretUrl}</span> yang bisa membuka halaman ini.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(secretUrl);
              showToast('Link /date disalin! Siap dikirim 💙');
            }}
            className="px-3 py-2 rounded-xl bg-white hover:bg-stone-100 text-stone-900 border-2 border-stone-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Salin Link</span>
          </button>
          <button
            type="button"
            onClick={() => window.open('/date', '_blank')}
            className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white border-2 border-stone-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Buka /date ↗</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2.5 rounded-2xl border-2 border-stone-800 doodle-shadow">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              subTab === t.id
                ? 'bg-sky-700 text-white border-2 border-stone-900 doodle-shadow'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border-2 border-transparent'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: LAYAR TANYA */}
      {subTab === 'ask' && (
        <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
          <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
            <Sparkles className="w-5 h-5 text-sky-600" />
            <span>Layar Pertama: Pertanyaan Beruang & Tombol Kabur</span>
          </h3>

          {/* Gambar di atas pertanyaan (Beruang / Custom / Hilangkan) */}
          <div className="p-4 rounded-2xl bg-sky-50/70 border-2 border-stone-800 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <div className="text-xs sm:text-sm font-black text-stone-900">
                  🐻 Gambar di Atas Pertanyaan
                </div>
                <div className="text-[11px] text-stone-500">
                  Pilih pakai beruang default, upload foto/gambar sendiri, atau hilangkan tanpa gambar.
                </div>
              </div>
              {isUploadingImg && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-400">
                  Mengupload...
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'bear', label: '🐻 Beruang Lucu (Default)' },
                { id: 'custom', label: '🖼️ Gambar / Foto Custom' },
                { id: 'none', label: '🚫 Hilangkan Gambar' },
              ].map((opt) => {
                const active = (d.ask.illustrationMode || 'bear') === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleField('ask', 'illustrationMode', opt.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold border-2 cursor-pointer transition-all ${
                      active
                        ? 'bg-sky-700 text-white border-stone-900 doodle-shadow'
                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {d.ask.illustrationMode === 'custom' && (
              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                {d.ask.customImageUrl && (
                  <img
                    src={d.ask.customImageUrl}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded-2xl border-2 border-stone-900 bg-white shrink-0"
                  />
                )}
                <div className="flex-1 w-full space-y-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 text-amber-200 text-xs font-bold cursor-pointer hover:bg-stone-800">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Gambar / Foto</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleUploadCustomImage} />
                  </label>
                  <input
                    type="text"
                    value={d.ask.customImageUrl || ''}
                    onChange={(e) => handleField('ask', 'customImageUrl', e.target.value)}
                    placeholder="Atau tempel URL gambar di sini..."
                    className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-800 text-xs font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Pertanyaan</label>
              <input
                type="text"
                value={d.ask.title}
                onChange={(e) => handleField('ask', 'title', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Subjudul Lucu</label>
              <input
                type="text"
                value={d.ask.subtitle}
                onChange={(e) => handleField('ask', 'subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Teks Tombol Iya (Membesar)</label>
              <input
                type="text"
                value={d.ask.yesLabel}
                onChange={(e) => handleField('ask', 'yesLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-sky-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Teks Tombol Tidak (Kabur-kabur)</label>
              <input
                type="text"
                value={d.ask.noLabel}
                onChange={(e) => handleField('ask', 'noLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-amber-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Teks Hint Saat Tombol Tidak Kabur (pisahkan per baris)
            </label>
            <ListField rows={4} value={d.ask.hints} onChange={(arr) => handleField('ask', 'hints', arr)} className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium" />
          </div>
        </div>
      )}

      {/* TAB 2: FORM & PILIHAN */}
      {subTab === 'form' && (
        <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
          <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
            <Calendar className="w-5 h-5 text-sky-600" />
            <span>Layar Kedua: Form Jadwal & Pilihan Chips</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Form</label>
              <input
                type="text"
                value={d.form.title}
                onChange={(e) => handleField('form', 'title', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Subjudul Form</label>
              <input
                type="text"
                value={d.form.subtitle}
                onChange={(e) => handleField('form', 'subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Preset Tanggal (pisahkan dengan koma)</label>
              <ListField separator="comma" value={d.form.datePresets} onChange={(arr) => handleField('form', 'datePresets', arr)} className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium" />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Preset Jam (pisahkan dengan koma)</label>
              <ListField separator="comma" value={d.form.timePresets} onChange={(arr) => handleField('form', 'timePresets', arr)} className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Pilihan Aktivitas / Tempat (pisahkan per baris)
            </label>
            <ListField rows={4} value={d.form.placePresets} onChange={(arr) => handleField('form', 'placePresets', arr)} className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Placeholder Catatan</label>
              <input
                type="text"
                value={d.form.notePlaceholder}
                onChange={(e) => handleField('form', 'notePlaceholder', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Teks Tombol Submit</label>
              <input
                type="text"
                value={d.form.submitLabel}
                onChange={(e) => handleField('form', 'submitLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-sky-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TIKET, WA & PREVIEW */}
      {subTab === 'ticket' && (
        <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
          <h3 className="text-lg font-black text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            <span>Tiket Ringkasan, Nomor WhatsApp & Preview Link</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Tiket</label>
              <input
                type="text"
                value={d.ticket.title}
                onChange={(e) => handleField('ticket', 'title', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Nomor WhatsApp Tujuan (format 628xxx)</label>
              <input
                type="text"
                value={d.ticket.whatsappNumber}
                onChange={(e) => handleField('ticket', 'whatsappNumber', e.target.value)}
                placeholder="6281234567890"
                className="w-full px-3 py-2 rounded-xl bg-emerald-50 border-2 border-stone-800 text-sm font-mono font-bold"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-stone-700 mb-1">Subjudul Tiket</label>
              <input
                type="text"
                value={d.ticket.subtitle}
                onChange={(e) => handleField('ticket', 'subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Teks Tombol Kirim WhatsApp</label>
              <input
                type="text"
                value={d.ticket.whatsappLabel}
                onChange={(e) => handleField('ticket', 'whatsappLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-emerald-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Teks Tombol Ubah Jawaban</label>
              <input
                type="text"
                value={d.ticket.backLabel}
                onChange={(e) => handleField('ticket', 'backLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center justify-between gap-2 mb-1">
                <label className="block text-xs font-bold text-stone-700">
                  Template Pesan WhatsApp (bisa pakai Enter)
                </label>
                <button
                  type="button"
                  onClick={() => handleField('ticket', 'whatsappTemplate', INITIAL_DATE_DATA.ticket.whatsappTemplate)}
                  className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
                >
                  Reset Template Default
                </button>
              </div>
              <textarea
                rows={6}
                value={d.ticket.whatsappTemplate || ''}
                onChange={(e) => handleField('ticket', 'whatsappTemplate', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-emerald-50/60 border-2 border-stone-800 text-sm font-mono"
              />
              <p className="text-[11px] text-stone-500 mt-1">
                Placeholder otomatis: <code className="px-1 bg-stone-100 rounded">{'{tanggal}'}</code>{' '}
                <code className="px-1 bg-stone-100 rounded">{'{jam}'}</code>{' '}
                <code className="px-1 bg-stone-100 rounded">{'{aktivitas}'}</code>{' '}
                <code className="px-1 bg-stone-100 rounded">{'{catatan}'}</code>
              </p>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Judul Tab & Preview WhatsApp (OG Title)</label>
              <input
                type="text"
                value={d.seo.ogTitle}
                onChange={(e) => {
                  updateDate((prev) => ({
                    ...prev,
                    seo: { ...(prev.seo || {}), ogTitle: e.target.value, tabTitle: e.target.value },
                  }));
                }}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Deskripsi Preview WhatsApp (OG Description)</label>
              <input
                type="text"
                value={d.seo.ogDescription}
                onChange={(e) => handleField('seo', 'ogDescription', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-medium"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: JAWABAN MASUK */}
      {subTab === 'responses' && (
        <div className="bg-white rounded-3xl border-2 border-stone-800 p-5 sm:p-6 doodle-shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <h3 className="text-lg font-black text-stone-900">💌 Jawaban Masuk dari /date</h3>
              <p className="text-xs text-stone-500">Setiap kali tiket date di-submit di halaman /date, otomatis tercatat di sini.</p>
            </div>
            <button
              type="button"
              onClick={loadResponses}
              className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-400 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingResponses ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {responses.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500">
              Belum ada jawaban yang masuk. Coba tes isi form di <span className="font-mono font-bold">/date</span> ya!
            </div>
          ) : (
            <div className="space-y-3">
              {responses.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-sky-50/70 border-2 border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 text-xs sm:text-sm">
                    <div className="font-black text-stone-900">
                      📅 {item.dateReadable || item.date} • ⏰ {item.time}
                    </div>
                    <div className="font-bold text-sky-900">📍 {item.activity}</div>
                    {item.note && <div className="text-stone-700 italic">“{item.note}”</div>}
                    <div className="text-[10px] text-stone-400 font-mono">
                      Dikirim: {item.createdAt ? new Date(item.createdAt).toLocaleString('id-ID') : '-'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteResponse(item.id)}
                    className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs font-bold flex items-center gap-1 self-start sm:self-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Save CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => saveDateToBackend && saveDateToBackend(d)}
          className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow text-sm font-black cursor-pointer"
        >
          Simpan Pengaturan /date ke MongoDB
        </button>
      </div>
    </div>
  );
}
