export const INITIAL_PORTAL_DATA = {
  avatars: {
    showAvatars: true,
    showGroom: true,
    showBride: true,
    enableHoverZoom: true,
    hoverZoomScale: 1.32,
    groomName: '',
    groomEmoji: '⚡',
    groomPhoto: '',
    groomCrop: 'center',
    groomPosX: 50,
    groomPosY: 42,
    groomScale: 1.04,
    brideName: '',
    brideEmoji: '🌸',
    bridePhoto: '',
    brideCrop: 'top',
    bridePosX: 50,
    bridePosY: 16,
    brideScale: 1.28,
    connectorMode: 'none',
    connectorSymbol: '✨',
    connectorLogoUrl: '',
    connectorEmoji: '',
  },
  hero: {
    speechEmojiLeft: '👋',
    speechBubble: 'Hai halo! Selamat datang di sudut kecil kami berdua',
    speechEmojiRight: '✨',
    headlinePrefix: 'Mau mampir',
    headlineHighlight: 'ke mana',
    headlineSuffix: 'hari ini?',
    subtitle: 'Pilih salah satu yaa! Kepoin portofolio karir kami atau rayakan hari bahagia di website undangan nikah ✨',
  },
  cards: [
    {
      id: 'nikah',
      badge: '💍 Special Day',
      icon: '💍',
      title: 'Undangan Nikah',
      subtitle: 'The Wedding of Ado & Dinda',
      description: 'Jadwal pemberkatan & resepsi, galeri foto bersama, kado & amplop digital, dan konfirmasi WhatsApp.',
      pathLabel: '/nikah',
      ctaLabel: 'Buka',
      targetRoute: '/nikah',
      colorTheme: 'rose',
    },
    {
      id: 'porto',
      badge: '⚡ Creative Duo',
      icon: '💼',
      title: 'Portofolio Karir',
      subtitle: 'Mardonius Riel & Adinda',
      description: 'Riwayat karir Network Engineer (Ado) & Event Specialist (Dinda), matriks skill, dan unduh CV digital.',
      pathLabel: '/ado • /adin',
      ctaLabel: 'Lihat',
      targetRoute: '/ado',
      colorTheme: 'emerald',
    },
  ],
  shortcuts: [
    {
      id: 'shortcut_ado',
      label: '⚡ Portofolio Ado (/ado)',
      path: '/ado',
      style: 'white',
    },
    {
      id: 'shortcut_adin',
      label: '🌸 Portofolio Dinda (/adin)',
      path: '/adin',
      style: 'white',
    },
    {
      id: 'shortcut_nikah',
      label: '💍 Undangan Nikah (/nikah)',
      path: '/nikah',
      style: 'amber',
    },
  ],
  customSections: [],
  background: {
    showShortcuts: false,
    showAnimatedArt: true,
    artDensity: 'super_ramai',
    artSpeed: 'normal',
    showLoveDoodles: false,
    showDotGrid: true,
    footerText: 'Dibuat dengan cinta & secangkir kopi ☕ oleh Ado & Dinda',
  },
  seo: {
    tabTitle: 'Portal — Ado & Dinda',
    ogTitle: 'Portal — Ado & Dinda (Portofolio & Undangan)',
    ogDescription: 'Portal utama menuju Portofolio Karir Ado & Dinda serta Website Undangan Pernikahan kami.',
    ogImage: '',
  },
};

export const DEFAULT_SITE_SETTINGS = {
  portal: true,
  nikah: true,
  ado: true,
  adin: true,
  date: true,
  redirectWhenPortalDisabled: false,
  disabledTitle: 'Website Sedang Dinonaktifkan',
  disabledMessage: 'Halaman ini sementara dinonaktifkan oleh pemiliknya. Silakan kunjungi website lain yang sedang aktif di bawah ini.',
};

export function isPathEnabled(targetPath, siteSettings = DEFAULT_SITE_SETTINGS) {
  const s = { ...DEFAULT_SITE_SETTINGS, ...(siteSettings || {}) };
  const raw = String(targetPath || '/').trim();
  if (/^https?:\/\//i.test(raw)) return true;
  const clean = raw.startsWith('/') ? raw.toLowerCase() : `/${raw.toLowerCase()}`;
  if (clean.startsWith('/nikah')) return s.nikah !== false;
  if (clean.startsWith('/ado')) return s.ado !== false;
  if (clean.startsWith('/adin')) return s.adin !== false;
  if (clean.startsWith('/date')) return s.date !== false;
  if (clean === '/' || clean === '') return s.portal !== false;
  return true;
}
