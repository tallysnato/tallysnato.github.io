(() => {
  const projects = window.TALLYS_PROJECTS || [];
  const config = window.TALLYS_CONFIG || {
    whatsappNumber: '5561995529589',
    email: 'natosocialmidia@gmail.com',
  };

  const dynamicVerticalGrid = document.getElementById('dynamicVerticalGrid');
  const dynamicWideGrid = document.getElementById('dynamicWideGrid');
  const longGrid = document.getElementById('longGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioGroups = document.querySelectorAll('.portfolio-group');

  const modal = document.getElementById('videoModal');
  const modalShell = document.getElementById('modalShell');
  const modalStage = document.getElementById('modalStage');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalDesc = document.getElementById('modalDesc');
  const modalWhatsappCta = document.getElementById('modalWhatsappCta');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  let activeProjectIndex = -1;
  let lastFocusedEl = null;

  // Fallback seguro para imagens locais
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallback && img.src !== img.dataset.fallback) {
        img.src = img.dataset.fallback;
      }
    });
  });

  function buildWhatsappUrl(message) {
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function buildEmbedUrl(project) {
    if (project.platform === 'youtube') {
      return `https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0&modestbranding=1`;
    }
    if (project.platform === 'drive') {
      return `https://drive.google.com/file/d/${project.videoId}/preview`;
    }
    return project.embedUrl || '';
  }

  function createVideoCard(project, index) {
    const isVertical = project.format === 'vertical';
    const isFeaturedWide = Boolean(project.featuredWide);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `video-card ${isVertical ? 'is-vertical' : 'is-horizontal'}${
      isFeaturedWide ? ' is-featured-wide' : ''
    }`;
    card.setAttribute('aria-label', `Assistir ${project.title} (${project.tag})`);

    const img = document.createElement('img');
    img.className = 'video-thumb';
    img.src = project.thumbnail;
    img.alt = `${project.title} — ${project.tag}`;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      if (project.thumbnailFallback && img.src !== project.thumbnailFallback) {
        img.src = project.thumbnailFallback;
      }
    });

    const thumbBox = document.createElement('div');
    thumbBox.className = 'video-thumb-box';
    thumbBox.appendChild(img);

    const scrim = document.createElement('div');
    scrim.className = 'video-scrim';
    thumbBox.appendChild(scrim);

    const topBadges = document.createElement('div');
    topBadges.className = 'video-top-badges';
    topBadges.innerHTML = `<span class="ratio-badge">${project.ratioLabel}</span>`;
    thumbBox.appendChild(topBadges);

    const playCircle = document.createElement('div');
    playCircle.className = 'play-circle';
    playCircle.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5.14v14l11-7-11-7Z" />
      </svg>
    `;
    thumbBox.appendChild(playCircle);

    if (isVertical) {
      const overlayInfo = document.createElement('div');
      overlayInfo.className = 'video-overlay-info';
      overlayInfo.innerHTML = `
        <span class="video-tag">${project.tag}</span>
        <h4 class="video-title">${project.title}</h4>
      `;
      thumbBox.appendChild(overlayInfo);
      card.appendChild(thumbBox);
    } else {
      card.appendChild(thumbBox);
      const captionBar = document.createElement('div');
      captionBar.className = 'video-caption-bar';
      captionBar.innerHTML = `
        <span class="video-tag">${project.tag}</span>
        <h4 class="video-title">${project.title}</h4>
        <p class="video-desc">${project.description}</p>
        ${isFeaturedWide ? '<span class="video-watch-cue">Assistir edição dinâmica →</span>' : ''}
      `;
      card.appendChild(captionBar);
    }

    card.addEventListener('click', () => openModal(index, card));
    return card;
  }

  function renderPortfolio() {
    if (!dynamicVerticalGrid || !dynamicWideGrid || !longGrid) return;
    dynamicVerticalGrid.innerHTML = '';
    dynamicWideGrid.innerHTML = '';
    longGrid.innerHTML = '';

    let dynamicCount = 0;
    let longCount = 0;

    projects.forEach((project, index) => {
      const card = createVideoCard(project, index);
      const category = project.category || (project.format === 'vertical' ? 'dinamicos' : 'longos');

      if (category === 'dinamicos') {
        if (project.format === 'vertical') {
          dynamicVerticalGrid.appendChild(card);
        } else {
          dynamicWideGrid.appendChild(card);
        }
        dynamicCount += 1;
      } else {
        longGrid.appendChild(card);
        longCount += 1;
      }
    });

    const total = dynamicCount + longCount;
    const statTotal = document.getElementById('statTotal');
    if (statTotal) statTotal.textContent = String(total).padStart(2, '0');

    const countAll = document.querySelector('[data-count="all"]');
    const countDin = document.querySelector('[data-count="dinamicos"]');
    const countLong = document.querySelector('[data-count="longos"]');
    if (countAll) countAll.textContent = String(total);
    if (countDin) countDin.textContent = String(dynamicCount);
    if (countLong) countLong.textContent = String(longCount);
  }

  // Filtros em 1 clique
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      portfolioGroups.forEach((group) => {
        const type = group.dataset.group;
        group.hidden = selected !== 'all' && selected !== type;
      });
    });
  });

  // Modal de vídeo
  function openModal(index, triggerEl) {
    const project = projects[index];
    if (!project || !modal) return;

    activeProjectIndex = index;
    if (triggerEl) lastFocusedEl = triggerEl;

    const isVertical = project.format === 'vertical';
    modalShell.classList.toggle('is-vertical', isVertical);
    modalTitle.textContent = project.title;
    modalBadge.textContent = project.ratioLabel;
    modalDesc.textContent = `${project.tag} — ${project.description}`;
    modalWhatsappCta.href = buildWhatsappUrl(
      `Olá Tallys! Vi o projeto "${project.title}" no seu portfólio e quero fazer um vídeo nesse estilo.`
    );

    modalStage.innerHTML = '';
    if (project.platform === 'mp4' && project.videoSrc) {
      const video = document.createElement('video');
      video.src = project.videoSrc;
      video.poster = project.thumbnail || '';
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('controlsList', 'nodownload');
      video.setAttribute('aria-label', project.title);
      modalStage.appendChild(video);
      video.play().catch(() => {});
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = buildEmbedUrl(project);
      iframe.title = project.title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      modalStage.appendChild(iframe);
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    const activeVideo = modalStage.querySelector('video');
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('src');
      activeVideo.load();
    }
    modal.hidden = true;
    modalStage.innerHTML = '';
    document.body.classList.remove('modal-open');
    activeProjectIndex = -1;
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function stepModal(delta) {
    if (activeProjectIndex < 0 || !projects.length) return;
    const nextIdx = (activeProjectIndex + delta + projects.length) % projects.length;
    openModal(nextIdx);
  }

  modalClose?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => stepModal(-1));
  modalNext?.addEventListener('click', () => stepModal(1));
  modal?.querySelector('[data-close-modal]')?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowRight') stepModal(1);
    if (event.key === 'ArrowLeft') stepModal(-1);
  });

  // Montador prático de mensagem do WhatsApp
  const topicPills = document.querySelectorAll('.topic-pill');
  const whatsappBuilderCta = document.getElementById('whatsappBuilderCta');
  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      topicPills.forEach((p) => {
        const selected = p === pill;
        p.classList.toggle('is-selected', selected);
        p.setAttribute('aria-checked', String(selected));
      });
      const topic = pill.dataset.topic || 'edição de vídeo';
      if (whatsappBuilderCta) {
        whatsappBuilderCta.href = buildWhatsappUrl(
          `Olá Tallys! Vi seu portfólio e queria um orçamento para ${topic}.`
        );
      }
    });
  });

  // Copiar e-mail com feedback instantâneo
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || config.email;
    try {
      await navigator.clipboard.writeText(email);
      if (copyEmailLabel) {
        copyEmailLabel.textContent = 'E-mail copiado!';
        setTimeout(() => {
          copyEmailLabel.textContent = email;
        }, 2000);
      }
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Destaque discreto da seção ativa na navegação
  const navLinks = document.querySelectorAll('.nav-link');
  const observedSections = ['trabalhos', 'formatos', 'processo', 'contato']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }

  renderPortfolio();
})();
