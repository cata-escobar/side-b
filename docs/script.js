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
    }
  }

  document.querySelectorAll('img').forEach((img) => {
    if (img.id === 'camImg') return;
    img.addEventListener('error', () => applyImageFallback(img));
    if (img.complete && img.naturalWidth === 0) {
      applyImageFallback(img);
    }
  });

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

  /* ---------------- 6. GRÁFICO SVG: CULTURA POPULAR (411 REGISTROS) ---------------- */
  function renderPopChart1() {
    const wrap = document.getElementById('popChartContainer');
    if (!wrap) return;

    const cats = [
      { label: 'Series', albarn: 129, gallagher: 110 },
      { label: 'Películas', albarn: 26, gallagher: 29 },
      { label: 'Videojuegos', albarn: 86, gallagher: 31 }
    ];

    const W = 820;
    const H = 310;
    const padL = 56;
    const padR = 24;
    const padT = 26;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = 140;
    const yOf = (v) => padT + plotH - (v / maxVal) * plotH;
    const ticks = [0, 20, 40, 60, 80, 100, 120, 140];
    const groupW = plotW / cats.length;
    const barW = 64;

    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
    svg += '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="#FAF9F6" stroke="#000" stroke-width="1.5"/>';

    ticks.forEach((t) => {
      const yy = yOf(t);
      svg += '<line x1="' + padL + '" y1="' + yy + '" x2="' + (W - padR) + '" y2="' + yy + '" stroke="#9496A5" stroke-opacity="0.45" stroke-dasharray="' + (t === 0 ? '0' : '4 4') + '" stroke-width="' + (t === 0 ? 1.5 : 1) + '"/>';
      svg += '<text x="' + (padL - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-family="Courier Prime, monospace" font-size="11" font-weight="700" fill="#121318">' + t + '</text>';
    });

    svg += '<text x="16" y="' + (padT + plotH / 2) + '" text-anchor="middle" transform="rotate(-90 16 ' + (padT + plotH / 2) + ')" font-family="Montserrat, sans-serif" font-size="11" font-weight="900" fill="#1E2165">NÚMERO DE APARICIONES</text>';

    cats.forEach((cat, i) => {
      const cx = padL + groupW * (i + 0.5);
      const yAlb = yOf(cat.albarn);
      const yGal = yOf(cat.gallagher);

      svg += '<rect x="' + (cx - barW - 4) + '" y="' + yAlb + '" width="' + barW + '" height="' + (padT + plotH - yAlb) + '" fill="#FFE241" stroke="#000" stroke-width="2.2"/>';
      svg += '<text x="' + (cx - barW / 2 - 4) + '" y="' + (yAlb - 6) + '" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="13" font-weight="900" fill="#000">' + cat.albarn + '</text>';

      svg += '<rect x="' + (cx + 4) + '" y="' + yGal + '" width="' + barW + '" height="' + (padT + plotH - yGal) + '" fill="#1E2165" stroke="#000" stroke-width="2.2"/>';
      svg += '<text x="' + (cx + barW / 2 + 4) + '" y="' + (yGal - 6) + '" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="13" font-weight="900" fill="#1E2165">' + cat.gallagher + '</text>';

      svg += '<text x="' + cx + '" y="' + (padT + plotH + 24) + '" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="12" font-weight="900" fill="#121318">' + cat.label.toUpperCase() + '</text>';
    });

    svg += '</svg>';
    wrap.innerHTML = svg;
  }

  renderPopChart1();

  /* ---------------- 7. VINILO SONG 2 & PODIO DE PAÍSES ---------------- */
  const vinylShowcase = document.getElementById('vinylShowcase');
  const podiumItems = document.querySelectorAll('.podium-item');

  if ('IntersectionObserver' in window) {
    if (vinylShowcase) {
      const vinylObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              vinylShowcase.classList.add('is-revealed');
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
    if (vinylShowcase) vinylShowcase.classList.add('is-revealed');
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

  /* ---------------- 9. VOTACIÓN FINAL LOCAL (1 VOTO POR NAVEGADOR) ---------------- */
  const LOCAL_POLL_STATE_KEY = 'sideb_final_poll_v1';
  const LOCAL_VOTE_KEY = 'sideb_final_vote_v1';

  function readPollState() {
    try {
      const raw = window.localStorage.getItem(LOCAL_POLL_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const albarn = Number(parsed && parsed.counts && parsed.counts.albarn);
        const gallagher = Number(parsed && parsed.counts && parsed.counts.gallagher);
        const userChoice = parsed && (parsed.userChoice === 'albarn' || parsed.userChoice === 'gallagher')
          ? parsed.userChoice
          : null;
        return {
          counts: {
            albarn: Number.isFinite(albarn) && albarn >= 0 ? Math.floor(albarn) : 0,
            gallagher: Number.isFinite(gallagher) && gallagher >= 0 ? Math.floor(gallagher) : 0
          },
          userChoice: userChoice
        };
      }
      const legacy = window.localStorage.getItem(LOCAL_VOTE_KEY);
      if (legacy === 'albarn' || legacy === 'gallagher') {
        return {
          counts: {
            albarn: legacy === 'albarn' ? 1 : 0,
            gallagher: legacy === 'gallagher' ? 1 : 0
          },
          userChoice: legacy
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
        ? 'Tu voto definitivo quedó registrado por ' + pickedLabel + '. Solo se permite un voto por navegador.'
        : 'Elige una opción arriba para emitir tu voto único y definitivo.';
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
      window.localStorage.setItem(LOCAL_POLL_STATE_KEY, JSON.stringify(pollState));
      window.localStorage.setItem(LOCAL_VOTE_KEY, choice);
    } catch (_) {
      /* Ignorar si el almacenamiento local no está disponible */
    }
    renderPoll();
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
        filmToggleBtn.textContent = isUserPaused ? '▶️ Reanudar' : '❚❚ Pausar';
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
})();

  document.addEventListener("DOMContentLoaded", () => {
  vegaEmbed('#grafico-bandos', 'gráficos/grafico_discografias.json', { actions: false })
    .catch(console.error);
});
})();