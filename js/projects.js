/**
 * Catálogo de projetos do portfólio Tallys Nato.
 *
 * Para adicionar, editar ou reordenar vídeos:
 * basta alterar os itens abaixo — o site atualiza o grid,
 * os contadores, os filtros e o player modal automaticamente.
 */

window.TALLYS_CONFIG = {
  whatsappNumber: '5561995529589',
  email: 'natosocialmidia@gmail.com',
  instagram: 'https://www.instagram.com/tallysnato.editor',
};

window.TALLYS_PROJECTS = [
  // =========================================================
  // 01. VÍDEOS DINÂMICOS — VERTICAIS (9:16)
  // =========================================================
  {
    id: 'corpo-humano',
    title: 'Corpo Humano & F1',
    tag: 'Motion & Recortes',
    description:
      'Edição dinâmica em 9:16 combinando recortes visuais, analogia narrativa e ritmo ágil para máxima retenção.',
    category: 'dinamicos',
    format: 'vertical',
    ratioLabel: '9:16',
    platform: 'youtube',
    videoId: 'mY8vNbJjUPo',
    thumbnail: 'https://i.ytimg.com/vi_webp/mY8vNbJjUPo/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/mY8vNbJjUPo/hqdefault.jpg',
    cropCenterVertical: true,
  },
  {
    id: 'identificar-crises',
    title: 'Identificar as Crises',
    tag: 'Retenção & Motion',
    description:
      'Reel educativo com foco em clareza visual, elementos gráficos animados e legendas de alto contraste.',
    category: 'dinamicos',
    format: 'vertical',
    ratioLabel: '9:16',
    platform: 'youtube',
    videoId: 'cAQWNKYMbuE',
    thumbnail: 'https://i.ytimg.com/vi_webp/cAQWNKYMbuE/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/cAQWNKYMbuE/hqdefault.jpg',
    cropCenterVertical: true,
  },
  {
    id: 'reel-produto',
    title: 'Reel Comercial & Social',
    tag: 'Ritmo & Legendas',
    description:
      'Edição dinâmica voltada para produto e social media, com cortes limpos e tipografia expressiva acompanhando a fala.',
    category: 'dinamicos',
    format: 'vertical',
    ratioLabel: '9:16',
    platform: 'youtube',
    videoId: '07gBK8Zz2mw',
    thumbnail: 'https://i.ytimg.com/vi_webp/07gBK8Zz2mw/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/07gBK8Zz2mw/hqdefault.jpg',
    cropCenterVertical: true,
  },
  {
    id: 'autoridade-institucional',
    title: 'Conteúdo de Autoridade',
    tag: 'Reels · Posicionamento',
    description:
      'Edição ágil para posicionamento pessoal e comunicação direta com a audiência no formato vertical.',
    category: 'dinamicos',
    format: 'vertical',
    ratioLabel: '9:16',
    platform: 'youtube',
    videoId: '-7Xr533H9AM',
    thumbnail: 'https://i.ytimg.com/vi_webp/-7Xr533H9AM/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/-7Xr533H9AM/hqdefault.jpg',
    cropCenterVertical: true,
  },
  {
    id: 'assembleia-geral',
    title: 'Assembleia Geral',
    tag: 'Dinâmico · Evento & Ritmo',
    description:
      'Edição dinâmica de evento em formato widescreen, com ritmo acelerado, energia visual e cortes sincronizados.',
    category: 'dinamicos',
    format: 'horizontal',
    featuredWide: true,
    ratioLabel: '16:9',
    platform: 'drive',
    videoId: '1DREZDCVz6xHZIhVsG_eRT0-zWBQEyMpn',
    thumbnail: 'assets/assembleia-geral-thumb.jpg',
    thumbnailFallback: 'https://tallysnatoportfolio.carrd.co/assets/videos/video06_thumbnail.jpg?v=4be472ec',
  },

  // =========================================================
  // 02. VÍDEOS LONGOS (16:9)
  // =========================================================
  {
    id: 'voce-nao-esta-louco',
    title: 'Você Não Está Ficando Louco',
    tag: 'Vídeo Longo · Narrativa',
    description:
      'Edição em 16:9 com estética editorial, marcações visuais em destaque e ritmo pensado para segurar o watch time.',
    category: 'longos',
    format: 'horizontal',
    ratioLabel: '16:9',
    platform: 'youtube',
    videoId: 'AROcXh_z5-s',
    thumbnail: 'https://i.ytimg.com/vi_webp/AROcXh_z5-s/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/AROcXh_z5-s/hqdefault.jpg',
  },
  {
    id: 'corte-podcast-flow',
    title: 'Corte Editorial — Podcast',
    tag: 'Estudo de Edição · Podcast',
    description:
      'Peça produzida como estudo/teste de direção para cliente — foco em dinamismo, ênfase visual e ritmo de corte.',
    category: 'longos',
    format: 'horizontal',
    ratioLabel: '16:9',
    platform: 'youtube',
    videoId: '0jYXnjj38gI',
    thumbnail: 'https://i.ytimg.com/vi_webp/0jYXnjj38gI/maxresdefault.webp',
    thumbnailFallback: 'https://i.ytimg.com/vi/0jYXnjj38gI/hqdefault.jpg',
  },
];
