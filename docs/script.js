(() => {
  'use strict';

  /* ---------------- 1. RESPALDOS SVG PARA IMÁGENES ---------------- */
  function makePosterFallback(left, right, bgL, bgR, sub) {
    const textL = bgL === '#1E2165' || bgL === '#C02126' || bgL === '#121318' ? '#FFF' : '#000';
    const textR = bgR === '#1E2165' || bgR === '#C02126' || bgR === '#121318' ? '#FFF' : '#000';
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
      '<rect width="400" height="500" fill="' + bgL + '"/>' +
      '<rect x="400" width="400" height="500" fill="' + bgR + '"/>' +
      '<line x1="400" y1="0" x2="400" y2="500" stroke="#000" stroke-width="6"/>' +
      '<rect x="348" y="190" width="104" height="72" fill="#C02126" stroke="#000" stroke-width="4"/>' +
      '<text x="400" y="238" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="32" font-weight="900" fill="#FFF">VS</text>' +
      '<text x="200" y="230" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="24" font-weight="900" fill="' + textL + '">' + left + '</text>' +
      '<text x="600" y="230" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="24" font-weight="900" fill="' + textR + '">' + right + '</text>' +
      '<rect x="70" y="380" width="660" height="44" fill="#FFF" stroke="#000" stroke-width="3"/>' +
      '<text x="400" y="408" text-anchor="middle" font-family="Courier New, monospace" font-size="16" font-weight="700" fill="#000">' + sub + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeCardBadgeFallback(title, subtitle, bg, fg) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320">' +
      '<rect width="600" height="320" fill="' + bg + '"/>' +
      '<rect x="14" y="14" width="572" height="292" fill="none" stroke="#000" stroke-width="4" stroke-dasharray="10 6"/>' +
      '<text x="300" y="146" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="34" font-weight="900" fill="' + fg + '">' + title + '</text>' +
      '<text x="300" y="196" text-anchor="middle" font-family="Courier New, monospace" font-size="18" font-weight="700" fill="' + fg + '">' + subtitle + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makePortraitFallback(initials, bg, fg) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">' +
      '<rect width="220" height="220" fill="' + bg + '"/>' +
      '<circle cx="110" cy="86" r="38" fill="' + fg + '" fill-opacity="0.2" stroke="' + fg + '" stroke-width="4"/>' +
      '<path d="M48 205 C56 150 164 150 172 205" fill="' + fg + '" fill-opacity="0.2" stroke="' + fg + '" stroke-width="4"/>' +
      '<text x="110" y="100" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="32" font-weight="900" fill="' + fg + '">' + initials + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeFlagFallback(code, label, bg, fg, accent) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">' +
      '<rect width="300" height="200" fill="' + bg + '"/>' +
      '<rect x="0" y="82" width="300" height="36" fill="' + accent + '"/>' +
      '<rect x="132" y="0" width="36" height="200" fill="' + accent + '"/>' +
      '<rect x="78" y="64" width="144" height="72" fill="' + bg + '" stroke="#000" stroke-width="4"/>' +
      '<text x="150" y="108" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="28" font-weight="900" fill="' + fg + '">' + code + '</text>' +
      '<text x="150" y="182" text-anchor="middle" font-family="Courier New, monospace" font-size="15" font-weight="700" fill="' + fg + '">' + label + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const RUPTURA_FALLBACK_SVG =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540">' +
      '<defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#1E2165" fill-opacity="0.22"/></pattern></defs>' +
      '<rect width="960" height="540" fill="#EAE6DC"/>' +
      '<rect width="960" height="540" fill="url(#dots)"/>' +
      '<g fill="#1E2165" stroke="#000000" stroke-width="4">' +
      '<path d="M120 540 L145 330 Q185 270 270 270 Q355 270 390 330 L415 540 Z"/>' +
      '<circle cx="268" cy="185" r="78" fill="#F5F2EA"/>' +
      '<path d="M188 180 Q205 100 272 100 Q342 102 350 178 Q318 148 268 152 Q220 148 188 180 Z"/>' +
      '<rect x="216" y="182" width="42" height="22" rx="4" fill="#000"/>' +
      '<rect x="276" y="182" width="42" height="22" rx="4" fill="#000"/>' +
      '<line x1="258" y1="190" x2="276" y2="190" stroke="#000" stroke-width="5"/>' +
      '</g>' +
      '<g fill="#1E2165" stroke="#000000" stroke-width="4">' +
      '<path d="M545 540 L570 330 Q610 270 695 270 Q780 270 815 330 L840 540 Z"/>' +
      '<circle cx="692" cy="185" r="78" fill="#F5F2EA"/>' +
      '<path d="M612 182 Q625 98 692 98 Q760 98 772 182 Q732 146 692 150 Q648 146 612 182 Z"/>' +
      '<path d="M654 176 L682 172 M702 172 L730 176" stroke="#000" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="668" cy="194" r="6" fill="#000"/>' +
      '<circle cx="716" cy="194" r="6" fill="#000"/>' +
      '</g>' +
      '<rect x="32" y="32" width="170" height="42" fill="#FFE241" stroke="#000" stroke-width="3"/>' +
      '<text x="117" y="60" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="20" font-weight="900" fill="#000">LIAM</text>' +
      '<rect x="758" y="32" width="170" height="42" fill="#1E2165" stroke="#000" stroke-width="3"/>' +
      '<text x="843" y="60" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="20" font-weight="900" fill="#FFF">NOEL</text>' +
      '</svg>'
    );

  const LOGO_FALLBACK_SVG =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 56">' +
      '<rect x="3" y="3" width="174" height="50" rx="6" fill="#FFE241" stroke="#000" stroke-width="4"/>' +
      '<rect x="10" y="9" width="160" height="38" rx="3" fill="#1E2165"/>' +
      '<text x="90" y="36" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="24" font-weight="900" fill="#FFE241">SIDE-B</text>' +
      '</svg>'
    );

  const DISCOGRAPHY_POSTERS = [
    { band: 'BLUR', years: '1991–2024', color: '#FFE241', alt: 'DISCOGRAFÍA BLUR' },
    { band: 'OASIS', years: '1994–2025', color: '#1E2165', alt: 'DISCOGRAFÍA OASIS' },
    { band: 'GORILLAZ', years: '2000–2026', color: '#C02126', alt: 'DISCOGRAFÍA GORILLAZ' },
    { band: "NOEL GALLAGHER'S HFB", years: '2011–2023', color: '#1E2165', alt: "DISCOGRAFÍA NOEL GALLAGHER'S HIGH FLYING BIRDS" },
    { band: 'LIAM GALLAGHER', years: '2017–2024', color: '#9496A5', alt: 'DISCOGRAFÍA LIAM GALLAGHER' },
    { band: 'BEADY EYE', years: '2011–2013', color: '#121318', alt: 'DISCOGRAFÍA BEADY EYE' },
    { band: 'DAMON ALBARN (SOLISTA)', years: '1999–2024', color: '#FFE241', alt: 'DISCOGRAFÍA DAMON ALBARN' },
    { band: 'THE GOOD, THE BAD & THE QUEEN', years: '2007–2018', color: '#C02126', alt: 'DISCOGRAFÍA THE GOOD, THE BAD & THE QUEEN' }
  ];

  function applyImageFallback(img) {
    if (!img || img.dataset.fallbackApplied === '1') return;

    if (img.dataset.optionalHide === '1' || img.dataset.hideOnError === '1') {
      img.dataset.fallbackApplied = '1';
      img.style.display = 'none';
      return;
    }

    if (img.dataset.logoFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = LOGO_FALLBACK_SVG;
      return;
    }

    if (img.dataset.fallback === 'hero') {
      img.dataset.fallbackApplied = '1';
      img.src = makePosterFallback('BLUR · LONDRES', 'OASIS · MÁNCHESTER', '#FFE241', '#1E2165', 'BATALLA DEL BRITPOP · 1995');
      return;
    }

    if (img.dataset.portrait === 'albarn') {
      img.dataset.fallbackApplied = '1';
      img.src = makePortraitFallback('DA', '#FFE241', '#1E2165');
      return;
    }

    if (img.dataset.portrait === 'gallagher') {
      img.dataset.fallbackApplied = '1';
      img.src = makePortraitFallback('LG·NG', '#1E2165', '#FFE241');
      return;
    }

    if (img.dataset.signature === 'albarn') {
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback('DAMON ALBARN', 'LONDRES · ARCHIVO SIDE-B', '#FFE241', '#000000');
      return;
    }

    if (img.dataset.signature === 'gallagher') {
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback('GALLAGHER BROS', 'MÁNCHESTER · ARCHIVO SIDE-B', '#1E2165', '#FFFFFF');
      return;
    }

    if (typeof img.dataset.posterIdx !== 'undefined') {
      const idx = Number(img.dataset.posterIdx);
      const item = DISCOGRAPHY_POSTERS[idx];
      if (item) {
        img.dataset.fallbackApplied = '1';
        img.src = makePosterFallback(item.band, item.years, item.color, '#F5F2EA', item.alt);
      }
      return;
    }

    if (img.dataset.rupturaFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = RUPTURA_FALLBACK_SVG;
      return;
    }

    if (img.dataset.collageFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = makePosterFallback('SKINS · TOP GEAR', 'SHAMELESS · TED LASSO', '#1E2165', '#FFE241', 'COLLAGE DE SERIES Y TELEVISIÓN');
      return;
    }

    if (img.dataset.flag === 'uk') {
      img.dataset.fallbackApplied = '1';
      img.src = makeFlagFallback('UK', 'REINO UNIDO', '#1E2165', '#FFFFFF', '#C02126');
      return;
    }

    if (img.dataset.flag === 'usa') {
      img.dataset.fallbackApplied = '1';
      img.src = makeFlagFallback('USA', 'ESTADOS UNIDOS', '#C02126', '#FFFFFF', '#1E2165');
      return;
    }

    if (img.dataset.flag === 'canada') {
      img.dataset.fallbackApplied = '1';
      img.src = makeFlagFallback('CAN', 'CANADÁ', '#FFFFFF', '#C02126', '#C02126');
      return;
    }

    if (img.dataset.filmFallback) {
      const parts = img.dataset.filmFallback.split('|');
      const filmTitle = (parts[0] || 'PELÍCULA').toUpperCase();
      const filmYear = parts[1] ? 'FOTOGRAMA · ' + parts[1] : 'ARCHIVO CINE SIDE-B';
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback(filmTitle, filmYear, '#121318', '#FFE241');
      return;
    }

    if (img.dataset.damonFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback('GOD SAVE THE KING', 'DAMON ALBARN · LONDRES', '#C02126', '#FFE241');
      return;
    }

    if (img.dataset.farewellFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback('DAMON ALBARN', 'HASTA PRONTO · SIDE-B', '#FFE241', '#1E2165');
      return;
    }

    if (img.dataset.fortniteFallback === '1') {
      img.dataset.fallbackApplied = '1';
      img.src = makeCardBadgeFallback('GORILLAZ × FORTNITE', 'VIDEOJUEGOS · ARCHIVO SIDE-B', '#1E2165', '#FFE241');
    }
  }

  function bindImageFallback(img) {
    if (!img || img.id === 'camImg') return;
    img.addEventListener('error', () => applyImageFallback(img));
    if (img.complete && img.naturalWidth === 0) {
      applyImageFallback(img);
    }
  }

  document.querySelectorAll('img').forEach(bindImageFallback);

  /* ---------------- 2. PROGRESO DE LECTURA Y NAVEGACIÓN ACTIVA ---------------- */
  const readProgress = document.getElementById('readProgress');
  const navLinks = document.querySelectorAll('.top-nav a');
  const navTargets = Array.from(navLinks)
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href') || '') }))
    .filter((item) => item.el);

  function updateProgress() {
    const st = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (readProgress) {
      const pct = max > 0 ? Math.min(100, (st / max) * 100) : 0;
      readProgress.style.width = pct.toFixed(1) + '%';
    }

    let cur = null;
    navTargets.forEach((item) => {
      if (item.el.getBoundingClientRect().top <= 140) {
        cur = item;
      }
    });
    navTargets.forEach((item) => {
      item.link.classList.toggle('is-active', item === cur);
    });
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------------- 3. CÁMARA DIGITAL ’95 ---------------- */
  const CAM_SLIDES = [
    {
      src: 'https://archivedmusicpress.wordpress.com/files/2009/06/steve-sutherland-interviews-damon-albarn-16th-september-1995.jpg',
      fallback: makePosterFallback('BLUR: COUNTRY HOUSE', 'OASIS: ROLL WITH IT', '#FFE241', '#1E2165', '14 AGOSTO 1995 · DUELO DE SINGLES'),
      hud: 'PLAY ▶ BLUR',
      cap: ''
    },
    {
      src: 'https://i.redd.it/6yzgfbn4fo9f1.jpg',
      fallback: makePosterFallback('NME CHAMPIONSHIP', 'LONDRES VS MÁNCHESTER', '#C02126', '#1E2165', 'CAMPEONATO MEDIÁTICO DEL BRITPOP'),
      hud: 'PLAY ▶ OASIS',
      cap: ''
    },
    {
      src: 'https://www.rockaxis.com/rxidashboard/wisi_photos/1597424920_Brit%20Battle%204.jpg',
      fallback: makePosterFallback('MORNING GLORY (19x PLATINO)', 'THE GREAT ESCAPE (3x PLATINO)', '#1E2165', '#FFE241', 'EL VEREDICTO COMERCIAL DE LOS 90'),
      hud: 'PLAY ▶ BRITPOP BATTLE',
      cap: ''
    }
  ];

  let camIdx = 0;
  let camBW = false;
  const cameraScreen = document.getElementById('cameraScreen');
  const camImg = document.getElementById('camImg');
  const camHudMode = document.getElementById('camHudMode');
  const camHudCounter = document.getElementById('camHudCounter');
  const camCaption = document.getElementById('camCaption');
  const camDotsWrap = document.getElementById('camDots');

  function renderCam() {
    if (!camImg) return;
    const s = CAM_SLIDES[camIdx];
    camImg.dataset.fallbackApplied = '0';
    camImg.onerror = () => {
      if (camImg.dataset.fallbackApplied === '1') return;
      camImg.dataset.fallbackApplied = '1';
      camImg.src = s.fallback;
    };
    camImg.src = s.src;
    camImg.alt = s.cap || 'Fotografía de archivo de la Batalla del Britpop (' + (camIdx + 1) + ')';
    if (camHudMode) camHudMode.textContent = s.hud + (camBW ? ' [B/N]' : '');
    if (camHudCounter) camHudCounter.textContent = '0' + (camIdx + 1) + ' / 0' + CAM_SLIDES.length;
    if (camCaption) camCaption.textContent = s.cap;
    if (cameraScreen) cameraScreen.classList.toggle('is-bw', camBW);
    if (camDotsWrap) {
      Array.from(camDotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle('is-active', i === camIdx);
      });
    }
  }

  if (camDotsWrap) {
    CAM_SLIDES.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cam-dot' + (i === 0 ? ' is-active' : '');
      btn.setAttribute('aria-label', 'Foto ' + (i + 1));
      btn.addEventListener('click', () => {
        camIdx = i;
        renderCam();
      });
      camDotsWrap.appendChild(btn);
    });
  }

  function stepCam(dir) {
    camIdx = (camIdx + dir + CAM_SLIDES.length) % CAM_SLIDES.length;
    renderCam();
  }

  const camPrev = document.getElementById('camPrev');
  const camNext = document.getElementById('camNext');
  const camFilterBtn = document.getElementById('camFilterBtn');
  const camSnapBtn = document.getElementById('camSnapBtn');
  const dpadLeft = document.getElementById('dpadLeft');
  const dpadRight = document.getElementById('dpadRight');
  const dpadUp = document.getElementById('dpadUp');
  const dpadDown = document.getElementById('dpadDown');

  if (camPrev) camPrev.addEventListener('click', () => stepCam(-1));
  if (camNext) camNext.addEventListener('click', () => stepCam(1));
  if (dpadLeft) dpadLeft.addEventListener('click', () => stepCam(-1));
  if (dpadRight) dpadRight.addEventListener('click', () => stepCam(1));
  if (camSnapBtn) camSnapBtn.addEventListener('click', () => stepCam(1));
  if (camFilterBtn) camFilterBtn.addEventListener('click', () => { camBW = !camBW; renderCam(); });
  if (dpadUp) dpadUp.addEventListener('click', () => { camBW = true; renderCam(); });
  if (dpadDown) dpadDown.addEventListener('click', () => { camBW = false; renderCam(); });
  renderCam();

  /* ---------------- 4. TARJETAS VIP REVERSIBLES (GIRO 3D) ---------------- */
  document.querySelectorAll('.profile-card-slot').forEach((slot) => {
    const flipBtn = slot.querySelector('.profile-flip-btn');
    if (!flipBtn) return;

    flipBtn.addEventListener('click', () => {
      const willFlip = !slot.classList.contains('is-flipped');
      slot.classList.toggle('is-flipped', willFlip);
      flipBtn.setAttribute('aria-pressed', willFlip ? 'true' : 'false');
      const nextLabel = willFlip ? flipBtn.dataset.revealedLabel : flipBtn.dataset.closedLabel;
      if (nextLabel) {
        flipBtn.setAttribute('aria-label', nextLabel);
      }
    });
  });

  /* ---------------- 5. CARRUSEL DE DISCOGRAFÍAS (8 IMÁGENES) ---------------- */
  const c1Track = document.getElementById('c1Track');
  const c1Prev = document.getElementById('c1Prev');
  const c1Next = document.getElementById('c1Next');
  let c1Idx = 0;

  if (c1Track) {
    const slides = c1Track.querySelectorAll('.wide-carousel-slide');
    const stepCarousel = (dir) => {
      if (!slides.length) return;
      c1Idx = (c1Idx + dir + slides.length) % slides.length;
      c1Track.style.transform = 'translateX(-' + (c1Idx * 100) + '%)';
    };
    if (c1Prev) c1Prev.addEventListener('click', () => stepCarousel(-1));
    if (c1Next) c1Next.addEventListener('click', () => stepCarousel(1));
  }

  /* ---------------- 6. VINILO SONG 2 & PODIO DE PAÍSES ---------------- */
  const vinylShowcase = document.getElementById('vinylShowcase');
  const song2Woohoo = document.getElementById('song2Woohoo');
  const podiumItems = document.querySelectorAll('.podium-item');

  function revealSong2WithWoohoo() {
    if (!vinylShowcase) return;
    vinylShowcase.classList.add('is-revealed');
    if (song2Woohoo && !song2Woohoo.dataset.shouted) {
      song2Woohoo.dataset.shouted = '1';
      song2Woohoo.classList.add('is-shouting');
      window.setTimeout(() => {
        song2Woohoo.classList.remove('is-shouting');
      }, 1900);
    }
  }

  if ('IntersectionObserver' in window) {
    if (vinylShowcase) {
      const vinylObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealSong2WithWoohoo();
              vinylObserver.unobserve(vinylShowcase);
            }
          });
        },
        { threshold: 0.25 }
      );
      vinylObserver.observe(vinylShowcase);
    }

    if (podiumItems.length) {
      const podiumObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              podiumObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      podiumItems.forEach((item) => podiumObserver.observe(item));
    }
  } else {
    revealSong2WithWoohoo();
    podiumItems.forEach((item) => item.classList.add('visible'));
  }

  /* ---------------- 8. FOTO RASGADA CON SCROLL (#rupturaOasis) ---------------- */
  const rupturaEl = document.getElementById('rupturaOasis');
  if (rupturaEl) {
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tearingTick = false;

    const updateRupturaOasis = () => {
      tearingTick = false;
      if (reduceMotionQuery.matches) {
        rupturaEl.style.setProperty('--tear', '0');
        return;
      }
      const rect = rupturaEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const startY = vh * 0.78;
      const endY = vh * 0.24;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = clamped * clamped * (3 - 2 * clamped);
      rupturaEl.style.setProperty('--tear', eased.toFixed(4));
    };

    const requestRupturaUpdate = () => {
      if (!tearingTick) {
        tearingTick = true;
        window.requestAnimationFrame(updateRupturaOasis);
      }
    };

    window.addEventListener('scroll', requestRupturaUpdate, { passive: true });
    window.addEventListener('resize', requestRupturaUpdate, { passive: true });
    updateRupturaOasis();
  }

  /* ---------------- 9. VOTACIÓN FINAL LOCAL (1 VOTO POR APERTURA DE PÁGINA) ---------------- */
  const LOCAL_POLL_STATE_KEY = 'sideb_final_poll_v1';
  const LOCAL_VOTE_KEY = 'sideb_final_vote_v1';

  function readPollState() {
    try {
      const raw = window.localStorage.getItem(LOCAL_POLL_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const albarn = Number(parsed && parsed.counts && parsed.counts.albarn);
        const gallagher = Number(parsed && parsed.counts && parsed.counts.gallagher);
        return {
          counts: {
            albarn: Number.isFinite(albarn) && albarn >= 0 ? Math.floor(albarn) : 0,
            gallagher: Number.isFinite(gallagher) && gallagher >= 0 ? Math.floor(gallagher) : 0
          },
          userChoice: null
        };
      }
      const legacy = window.localStorage.getItem(LOCAL_VOTE_KEY);
      if (legacy === 'albarn' || legacy === 'gallagher') {
        return {
          counts: {
            albarn: legacy === 'albarn' ? 1 : 0,
            gallagher: legacy === 'gallagher' ? 1 : 0
          },
          userChoice: null
        };
      }
    } catch (_) {
      /* Si el almacenamiento local está bloqueado, usar memoria */
    }
    return { counts: { albarn: 0, gallagher: 0 }, userChoice: null };
  }

  let pollState = readPollState();

  const voteAlbarnBtn = document.getElementById('voteAlbarnBtn');
  const voteGallagherBtn = document.getElementById('voteGallagherBtn');
  const pollTotalEl = document.getElementById('pollTotal');
  const pollSegAlbarn = document.getElementById('pollSegAlbarn');
  const pollSegGallagher = document.getElementById('pollSegGallagher');
  const pollStatAlbarn = document.getElementById('pollStatAlbarn');
  const pollStatGallagher = document.getElementById('pollStatGallagher');
  const pollStatusNote = document.getElementById('pollStatusNote');

  function renderPoll() {
    const cAlb = Number(pollState.counts.albarn) || 0;
    const cGal = Number(pollState.counts.gallagher) || 0;
    const total = cAlb + cGal;
    const pctAlb = total > 0 ? Math.round((cAlb / total) * 100) : 0;
    const pctGal = total > 0 ? 100 - pctAlb : 0;
    const hasVoted = pollState.userChoice === 'albarn' || pollState.userChoice === 'gallagher';
    const pickedLabel = pollState.userChoice === 'albarn' ? 'Damon Albarn' : 'Los hermanos Gallagher';

    if (pollTotalEl) {
      pollTotalEl.textContent = total + ' ' + (total === 1 ? 'voto registrado' : 'votos registrados');
    }

    if (pollSegAlbarn) {
      pollSegAlbarn.style.width = total > 0 ? pctAlb + '%' : '0%';
      pollSegAlbarn.textContent = total > 0 && pctAlb >= 12 ? pctAlb + '%' : '';
    }

    if (pollSegGallagher) {
      pollSegGallagher.style.width = total > 0 ? pctGal + '%' : '0%';
      pollSegGallagher.textContent = total > 0 && pctGal >= 12 ? pctGal + '%' : '';
      pollSegGallagher.classList.toggle('poll-bar-seg--empty', total === 0);
    }

    if (pollStatAlbarn) {
      pollStatAlbarn.textContent = 'Damon Albarn: ' + pctAlb + '% (' + cAlb + ' ' + (cAlb === 1 ? 'voto' : 'votos') + ')';
    }

    if (pollStatGallagher) {
      pollStatGallagher.textContent = 'Los hermanos Gallagher: ' + pctGal + '% (' + cGal + ' ' + (cGal === 1 ? 'voto' : 'votos') + ')';
    }

    if (pollStatusNote) {
      pollStatusNote.textContent = hasVoted
        ? 'Tu voto quedó registrado por ' + pickedLabel + '. Cada vez que abras la página puedes volver a votar.'
        : 'Elige una opción arriba para emitir tu voto en esta visita.';
    }

    if (voteAlbarnBtn) {
      voteAlbarnBtn.disabled = hasVoted;
      voteAlbarnBtn.classList.toggle('is-voted-picked', hasVoted && pollState.userChoice === 'albarn');
    }

    if (voteGallagherBtn) {
      voteGallagherBtn.disabled = hasVoted;
      voteGallagherBtn.classList.toggle('is-voted-picked', hasVoted && pollState.userChoice === 'gallagher');
    }
  }

  const voteReactionStage = document.getElementById('voteReactionStage');
  const voteReactionCard = document.getElementById('voteReactionCard');
  const voteReactionImg = document.getElementById('voteReactionImg');
  let voteReactionTimer = null;
  let voteReactionCleanupTimer = null;

  function hideVoteReaction() {
    if (!voteReactionStage) return;
    if (voteReactionTimer) {
      window.clearTimeout(voteReactionTimer);
      voteReactionTimer = null;
    }
    if (voteReactionCleanupTimer) {
      window.clearTimeout(voteReactionCleanupTimer);
      voteReactionCleanupTimer = null;
    }
    voteReactionStage.classList.remove('is-showing');
    voteReactionStage.classList.add('is-leaving');
    voteReactionCleanupTimer = window.setTimeout(() => {
      voteReactionStage.classList.remove('is-leaving');
      voteReactionStage.setAttribute('aria-hidden', 'true');
      voteReactionCleanupTimer = null;
    }, 380);
  }

  function showVoteReaction(choice) {
    if (!voteReactionStage || !voteReactionCard || !voteReactionImg) return;
    if (voteReactionTimer) {
      window.clearTimeout(voteReactionTimer);
      voteReactionTimer = null;
    }
    if (voteReactionCleanupTimer) {
      window.clearTimeout(voteReactionCleanupTimer);
      voteReactionCleanupTimer = null;
    }

    const isAlbarn = choice === 'albarn';
    voteReactionImg.src = isAlbarn ? 'imágenes/vote_albarn.jpeg' : 'imágenes/vote_gallagher.jpeg';
    voteReactionImg.alt = isAlbarn
      ? 'Damon Albarn: Absolute Woohoo'
      : 'Liam Gallagher: Absolute Supersonic';

    voteReactionCard.classList.toggle('is-albarn', isAlbarn);
    voteReactionCard.classList.toggle('is-gallagher', !isAlbarn);

    voteReactionStage.classList.remove('is-leaving', 'is-showing');
    voteReactionStage.setAttribute('aria-hidden', 'false');
    void voteReactionStage.offsetWidth;

    window.requestAnimationFrame(() => {
      voteReactionStage.classList.add('is-showing');
    });

    voteReactionTimer = window.setTimeout(() => {
      hideVoteReaction();
    }, 2600);
  }

  if (voteReactionCard) {
    voteReactionCard.addEventListener('click', hideVoteReaction);
  }

  function submitVote(choice) {
    if (pollState.userChoice) return;
    pollState = {
      counts: {
        albarn: pollState.counts.albarn + (choice === 'albarn' ? 1 : 0),
        gallagher: pollState.counts.gallagher + (choice === 'gallagher' ? 1 : 0)
      },
      userChoice: choice
    };
    try {
      window.localStorage.setItem(
        LOCAL_POLL_STATE_KEY,
        JSON.stringify({ counts: pollState.counts })
      );
      window.localStorage.setItem(LOCAL_VOTE_KEY, choice);
    } catch (_) {
      /* Ignorar si el almacenamiento local no está disponible */
    }
    renderPoll();
    showVoteReaction(choice);
  }

  if (voteAlbarnBtn) voteAlbarnBtn.addEventListener('click', () => submitVote('albarn'));
  if (voteGallagherBtn) voteGallagherBtn.addEventListener('click', () => submitVote('gallagher'));
  renderPoll();

  /* ---------------- 10. PUERTA DE BIENVENIDA: TICKET VIP ---------------- */
  const vipGate = document.getElementById('vipTicketGate');
  const vipTicketBtn = document.getElementById('vipTicketBtn');

  if (vipGate && vipTicketBtn) {
    let entered = false;

    const enterWithTicket = () => {
      if (entered) return;
      entered = true;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        vipGate.classList.add('is-dismissed');
        document.body.classList.remove('is-ticket-locked');
        window.scrollTo(0, 0);
        vipGate.style.display = 'none';
        return;
      }

      vipGate.classList.add('is-tearing');

      window.setTimeout(() => {
        vipGate.classList.add('is-dismissed');
        document.body.classList.remove('is-ticket-locked');
        window.scrollTo(0, 0);
      }, 520);

      window.setTimeout(() => {
        vipGate.style.display = 'none';
      }, 1520);
    };

    vipTicketBtn.addEventListener('click', enterWithTicket);
  }

  /* ---------------- 11. CARRUSEL ROLLO DE PELÍCULA 35 MM ---------------- */
  const filmShowcase = document.getElementById('filmRollShowcase');
  const filmTrack = document.getElementById('filmStripTrack');
  const filmPrevBtn = document.getElementById('filmPrevBtn');
  const filmNextBtn = document.getElementById('filmNextBtn');
  const filmToggleBtn = document.getElementById('filmToggleBtn');
  const filmDotsWrap = document.getElementById('filmDots');
  const filmCounterEl = document.getElementById('filmCounter');

  if (filmShowcase && filmTrack) {
    const baseFrames = Array.from(filmTrack.querySelectorAll('.film-frame'));
    const totalFrames = baseFrames.length;

    if (totalFrames > 0) {
      const cloneCount = Math.min(3, totalFrames);
      for (let i = 0; i < cloneCount; i++) {
        const clone = baseFrames[i].cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        const cloneImg = clone.querySelector('img');
        if (cloneImg) {
          cloneImg.dataset.fallbackApplied = '0';
          bindImageFallback(cloneImg);
        }
        filmTrack.appendChild(clone);
      }

      const allFrames = Array.from(filmTrack.querySelectorAll('.film-frame'));
      const reduceMotionQuery =
        typeof window !== 'undefined' && window.matchMedia
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null;

      let activeIdx = 0;
      let isUserPaused = Boolean(reduceMotionQuery && reduceMotionQuery.matches);
      let isHoverPaused = false;
      let isFocusPaused = false;
      let isTransitioning = false;
      let autoTimer = null;
      let snapTimer = null;

      const formatNum = (n) => (n < 10 ? '0' + n : String(n));

      function getStepPx() {
        if (allFrames.length >= 2) {
          const diff = allFrames[1].offsetLeft - allFrames[0].offsetLeft;
          if (diff > 0) return diff;
        }
        return allFrames[0] ? allFrames[0].offsetWidth + 16 : 294;
      }

      function updateMeta(logicalIdx) {
        const normIdx = ((logicalIdx % totalFrames) + totalFrames) % totalFrames;
        if (filmCounterEl) {
          filmCounterEl.textContent = formatNum(normIdx + 1) + ' / ' + formatNum(totalFrames);
        }
        if (filmDotsWrap) {
          Array.from(filmDotsWrap.children).forEach((dot, i) => {
            const isActive = i === normIdx;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
          });
        }
      }

      function applyTransform(idx, animate) {
        if (!animate || (reduceMotionQuery && reduceMotionQuery.matches)) {
          filmTrack.style.transition = 'none';
        } else {
          filmTrack.style.transition = '';
        }
        filmTrack.style.transform = 'translate3d(-' + idx * getStepPx() + 'px, 0, 0)';
      }

      function settleLoopIfNeeded() {
        if (snapTimer) {
          window.clearTimeout(snapTimer);
          snapTimer = null;
        }
        if (activeIdx >= totalFrames) {
          activeIdx = 0;
          applyTransform(0, false);
          void filmTrack.offsetWidth;
          filmTrack.style.transition = '';
        }
        isTransitioning = false;
      }

      function moveTo(targetIdx) {
        if (isTransitioning) {
          settleLoopIfNeeded();
        }

        if (targetIdx < 0) {
          activeIdx = totalFrames;
          applyTransform(activeIdx, false);
          void filmTrack.offsetWidth;
          activeIdx = totalFrames - 1;
          isTransitioning = true;
          updateMeta(activeIdx);
          applyTransform(activeIdx, true);
          snapTimer = window.setTimeout(settleLoopIfNeeded, 720);
          return;
        }

        activeIdx = targetIdx;
        isTransitioning = !(reduceMotionQuery && reduceMotionQuery.matches);
        updateMeta(activeIdx);
        applyTransform(activeIdx, true);

        if (!isTransitioning) {
          settleLoopIfNeeded();
        } else {
          snapTimer = window.setTimeout(settleLoopIfNeeded, 720);
        }
      }

      filmTrack.addEventListener('transitionend', (ev) => {
        if (ev.target === filmTrack && ev.propertyName === 'transform') {
          settleLoopIfNeeded();
        }
      });

      if (filmDotsWrap) {
        baseFrames.forEach((frame, i) => {
          const titleEl = frame.querySelector('.film-frame-title');
          const label = titleEl ? titleEl.textContent : 'Fotograma ' + (i + 1);
          const dotBtn = document.createElement('button');
          dotBtn.type = 'button';
          dotBtn.className = 'film-dot-btn' + (i === 0 ? ' is-active' : '');
          dotBtn.setAttribute('aria-label', 'Ir a ' + label);
          dotBtn.setAttribute('aria-current', i === 0 ? 'true' : 'false');
          dotBtn.addEventListener('click', () => {
            moveTo(i);
            restartAuto();
          });
          filmDotsWrap.appendChild(dotBtn);
        });
      }

      function syncToggleUi() {
        if (!filmToggleBtn) return;
        filmToggleBtn.setAttribute('aria-pressed', isUserPaused ? 'true' : 'false');
        filmToggleBtn.textContent = isUserPaused ? '▶ Reanudar' : '❚❚ Pausar';
        filmToggleBtn.setAttribute(
          'aria-label',
          isUserPaused ? 'Reanudar desplazamiento automático del rollo' : 'Pausar desplazamiento automático del rollo'
        );
      }

      function stopAuto() {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      function startAuto() {
        stopAuto();
        if (isUserPaused || isHoverPaused || isFocusPaused) return;
        if (reduceMotionQuery && reduceMotionQuery.matches) return;
        autoTimer = window.setInterval(() => {
          moveTo(activeIdx + 1);
        }, 3800);
      }

      function restartAuto() {
        stopAuto();
        startAuto();
      }

      if (filmPrevBtn) {
        filmPrevBtn.addEventListener('click', () => {
          moveTo(activeIdx - 1);
          restartAuto();
        });
      }

      if (filmNextBtn) {
        filmNextBtn.addEventListener('click', () => {
          moveTo(activeIdx + 1);
          restartAuto();
        });
      }

      if (filmToggleBtn) {
        filmToggleBtn.addEventListener('click', () => {
          isUserPaused = !isUserPaused;
          syncToggleUi();
          if (isUserPaused) {
            stopAuto();
          } else {
            startAuto();
          }
        });
      }

      filmShowcase.addEventListener('mouseenter', () => {
        isHoverPaused = true;
        stopAuto();
      });

      filmShowcase.addEventListener('mouseleave', () => {
        isHoverPaused = false;
        startAuto();
      });

      filmShowcase.addEventListener('focusin', () => {
        isFocusPaused = true;
        stopAuto();
      });

      filmShowcase.addEventListener('focusout', (ev) => {
        if (!filmShowcase.contains(ev.relatedTarget)) {
          isFocusPaused = false;
          startAuto();
        }
      });

      window.addEventListener(
        'resize',
        () => {
          const normIdx = ((activeIdx % totalFrames) + totalFrames) % totalFrames;
          activeIdx = normIdx;
          applyTransform(activeIdx, false);
          void filmTrack.offsetWidth;
          filmTrack.style.transition = '';
        },
        { passive: true }
      );

      updateMeta(0);
      applyTransform(0, false);
      syncToggleUi();
      startAuto();
    }
  }

  /* ---------------- 11. CORONACIÓN DAMON ALBARN + CONFETI REINO UNIDO ---------------- */
  const damonCrownStage = document.getElementById('damonCrownStage');
  const damonConfettiCanvas = document.getElementById('damonConfettiCanvas');

  let confettiRafId = null;
  let confettiSecondWaveTimer = null;
  let confettiFirstWaveTimer = null;

  function launchLondonDoubleConfetti(canvasEl) {
    if (!canvasEl) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    if (confettiRafId) {
      window.cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }
    if (confettiFirstWaveTimer) {
      window.clearTimeout(confettiFirstWaveTimer);
      confettiFirstWaveTimer = null;
    }
    if (confettiSecondWaveTimer) {
      window.clearTimeout(confettiSecondWaveTimer);
      confettiSecondWaveTimer = null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvasEl.clientWidth || 840;
    const height = canvasEl.clientHeight || 560;
    canvasEl.width = Math.round(width * dpr);
    canvasEl.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ukColors = [
      { fill: '#FFFFFF', stroke: 'rgba(1, 33, 105, 0.28)' },
      { fill: '#012169', stroke: 'rgba(255, 255, 255, 0.42)' },
      { fill: '#1E2165', stroke: 'rgba(255, 255, 255, 0.35)' },
      { fill: '#CF142B', stroke: 'rgba(255, 255, 255, 0.8)' },
      { fill: '#E11D2E', stroke: 'rgba(0, 0, 0, 0.38)' }
    ];

    const particles = [];

    function addCannonWave(originXRatio, originYRatio, spreadRad, baseAngle, count, speedMin, speedMax) {
      const ox = width * originXRatio;
      const oy = height * originYRatio;
      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const swatch = ukColors[i % ukColors.length];
        const isRibbon = i % 4 === 0;
        particles.push({
          x: ox + (Math.random() - 0.5) * 40,
          y: oy + (Math.random() - 0.5) * 28,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 1.4,
          vy: Math.sin(angle) * speed - Math.random() * 1.8,
          w: isRibbon ? 11 + Math.random() * 7 : 6 + Math.random() * 6,
          h: isRibbon ? 3.5 + Math.random() * 2.5 : 5 + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.28,
          tilt: Math.random() * Math.PI * 2,
          vTilt: 0.09 + Math.random() * 0.14,
          gravity: 0.145 + Math.random() * 0.06,
          drag: 0.984,
          fill: swatch.fill,
          stroke: swatch.stroke,
          bornFrame: frame,
          life: 175 + Math.floor(Math.random() * 45)
        });
      }
    }

    let frame = 0;
    const maxFrames = 260;

    // Primera ráfaga: cañones izquierdo y derecho hacia arriba y el centro
    addCannonWave(0.24, 0.52, 1.15, -Math.PI * 0.36, 48, 5.2, 10.6);
    addCannonWave(0.76, 0.52, 1.15, -Math.PI * 0.64, 48, 5.2, 10.6);

    // Segunda ráfaga expansiva desde la corona central
    confettiSecondWaveTimer = window.setTimeout(() => {
      confettiSecondWaveTimer = null;
      addCannonWave(0.5, 0.38, 2.35, -Math.PI / 2, 92, 4.4, 10.2);
    }, 260);

    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      let activeCount = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const age = frame - p.bornFrame;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(frame * 0.09 + i) * 0.42;
        p.y += p.vy;
        p.rot += p.vr;
        p.tilt += p.vTilt;

        let alpha = 1;
        if (age > p.life - 55) {
          alpha = Math.max(0, (p.life - age) / 55);
        }

        if (p.y < height + 36 && alpha > 0.01 && age < p.life) {
          activeCount += 1;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(p.tilt));
          ctx.fillStyle = p.fill;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.strokeStyle = p.stroke;
          ctx.lineWidth = 1;
          ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if ((activeCount > 0 || confettiSecondWaveTimer !== null) && frame < maxFrames) {
        confettiRafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        confettiRafId = null;
      }
    }

    confettiRafId = window.requestAnimationFrame(tick);
  }

  if (damonCrownStage) {
    let isStageVisible = false;

    const triggerCrownBurst = () => {
      damonCrownStage.classList.add('is-crowned');
      if (confettiFirstWaveTimer) window.clearTimeout(confettiFirstWaveTimer);
      confettiFirstWaveTimer = window.setTimeout(() => {
        confettiFirstWaveTimer = null;
        launchLondonDoubleConfetti(damonConfettiCanvas);
      }, 150);
    };

    if ('IntersectionObserver' in window) {
      const crownObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.22) {
              if (!isStageVisible) {
                isStageVisible = true;
                triggerCrownBurst();
              }
            } else if (!entry.isIntersecting) {
              isStageVisible = false;
              damonCrownStage.classList.remove('is-crowned');
            }
          });
        },
        { threshold: [0, 0.22] }
      );
      crownObserver.observe(damonCrownStage);
    } else {
      triggerCrownBurst();
    }
  }

  /* ---------------- 12. DESPLIEGUE AL SCROLLEAR: GIF DESPEDIDA ---------------- */
  const farewellGifPlate = document.getElementById('farewellGifPlate');
  if (farewellGifPlate) {
    if ('IntersectionObserver' in window) {
      const farewellObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              farewellGifPlate.classList.add('is-revealed');
              farewellObserver.unobserve(farewellGifPlate);
            }
          });
        },
        { threshold: 0.2 }
      );
      farewellObserver.observe(farewellGifPlate);
    } else {
      farewellGifPlate.classList.add('is-revealed');
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    vegaEmbed('#grafico-bandos', 'gráficos/grafico_discografias.json', { actions: false })
      .catch(console.error);

    vegaEmbed('#grafico-cultura-popular', 'gráficos/dos_legados_del_britpop.json', { actions: false })
      .catch(console.error);
  });
})();