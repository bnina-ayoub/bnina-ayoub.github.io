/* ==========================================================================
   AYOUB BNINA — V2 DARK TECH INTERACTIVE ENGINE (WITH EN ↔ TR I18N)
   - Ambient Interactive Particle Constellation Background
   - Cursor Spotlight Glow & 3D Perspective Tilt HUD Deck
   - Live Sweeping C-UAS Radar Canvas + Live PID Oscilloscope Waveform
   - Typewriter Cycling Role Ticker & Scroll-Triggered Count-Up KPIs
   - Organized Tabbed Workbench, Animated Benchmarks & Teknofest Gallery
   - Hover-to-Play Live Bench Videos + Full HD Lightbox
   - Interactive ⌘K / Ctrl+K Engineer Command Terminal
   - Instant EN ↔ TR Language Switcher + ?lang=tr / localStorage Persistence
   ========================================================================== */

(() => {
  'use strict';

  const I18N = window.PORTFOLIO_I18N || {};

  function resolveInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q && I18N[q.toLowerCase()]) return q.toLowerCase();
      const saved = localStorage.getItem('portfolio_lang');
      if (saved && I18N[saved]) return saved;
    } catch {}
    return 'en';
  }

  let currentLang = resolveInitialLang();
  let activeHilIdx = 0;
  let activeBenchKey = 'workstation';
  let activeTfIdx = 0;
  let earlyExitMode = true;
  let typeTimerId = null;
  let radarMouseOn = false;

  const dict = () => I18N[currentLang] || I18N.en;

  /* ---------- 1. AMBIENT INTERACTIVE PARTICLE CONSTELLATION ---------- */
  const bg = document.getElementById('bgCanvas');
  if (bg) {
    const bctx = bg.getContext('2d');
    let bw = window.innerWidth;
    let bh = window.innerHeight;
    let ptr = { x: -999, y: -999 };
    const nodes = [];
    const COUNT = Math.min(58, Math.floor((bw * bh) / 28000));

    function initBg() {
      bw = window.innerWidth;
      bh = window.innerHeight;
      bg.width = bw;
      bg.height = bh;
      nodes.length = 0;
      for (let i = 0; i < COUNT; i++) {
        nodes.push({
          x: Math.random() * bw,
          y: Math.random() * bh,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.4 + 0.6
        });
      }
    }
    initBg();
    window.addEventListener('resize', initBg);
    window.addEventListener('mousemove', e => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });

    function drawBg() {
      bctx.clearRect(0, 0, bw, bh);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > bw) a.vx *= -1;
        if (a.y < 0 || a.y > bh) a.vy *= -1;

        bctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
        bctx.beginPath();
        bctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        bctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            bctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 135) * 0.12})`;
            bctx.lineWidth = 0.8;
            bctx.beginPath();
            bctx.moveTo(a.x, a.y);
            bctx.lineTo(b.x, b.y);
            bctx.stroke();
          }
        }
        const md = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (md < 170) {
          bctx.strokeStyle = `rgba(52, 211, 153, ${(1 - md / 170) * 0.22})`;
          bctx.lineWidth = 1;
          bctx.beginPath();
          bctx.moveTo(a.x, a.y);
          bctx.lineTo(ptr.x, ptr.y);
          bctx.stroke();
        }
      }
      requestAnimationFrame(drawBg);
    }
    drawBg();
  }

  /* ---------- 2. CURSOR SPOTLIGHT SHEEN ON ALL BENTO CARDS ---------- */
  document.addEventListener('mousemove', e => {
    const card = e.target.closest('.bento');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ---------- 3. 3D PERSPECTIVE TILT ON HERO HUD DECK ---------- */
  const tiltDeck = document.getElementById('tiltDeck');
  if (tiltDeck && window.matchMedia('(pointer:fine)').matches) {
    tiltDeck.addEventListener('mousemove', e => {
      const r = tiltDeck.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tiltDeck.style.transform = `rotateY(${px * 7}deg) rotateX(${-py * 6}deg)`;
    });
    tiltDeck.addEventListener('mouseleave', () => {
      tiltDeck.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- 4. CYCLING TYPEWRITER ROLE TICKER ---------- */
  const typeEl = document.getElementById('typewriter');
  function startTypewriter(immediate = false) {
    if (!typeEl) return;
    if (typeTimerId) clearTimeout(typeTimerId);
    const phrases = dict().typewriter || [];
    if (!phrases.length) return;

    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;
    typeEl.textContent = phrases[0];

    function tick() {
      const target = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typeEl.textContent = target.slice(0, cIdx);
        if (cIdx === target.length) {
          deleting = true;
          typeTimerId = setTimeout(tick, 2200);
          return;
        }
        typeTimerId = setTimeout(tick, 34);
      } else {
        cIdx--;
        typeEl.textContent = target.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          typeTimerId = setTimeout(tick, 260);
          return;
        }
        typeTimerId = setTimeout(tick, 18);
      }
    }
    typeTimerId = setTimeout(tick, immediate ? 1900 : 2400);
  }

  /* ---------- 5. SCROLL REVEAL + ANIMATED COUNT-UP NUMBERS + NAV ACTIVE ---------- */
  const reveals = document.querySelectorAll('.reveal');
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        if (el.dataset.counted) return;
        el.dataset.counted = '1';
        const end = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.decimals || '0', 10);
        const dur = 950;
        const t0 = performance.now();
        function step(now) {
          const p = Math.min(1, (now - t0) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          const suf = el.dataset.suffix || '';
          el.textContent = `${(end * ease).toFixed(dec)}${suf}`;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
      revObs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revObs.observe(el));

  const navLinks = Array.from(document.querySelectorAll('.nav-pills a'));
  const navSecs = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 180;
    let cur = navSecs[0];
    for (const s of navSecs) if (s.offsetTop <= pos) cur = s;
    navLinks.forEach(a => a.classList.toggle('active', cur && a.getAttribute('href') === `#${cur.id}`));
  }, { passive: true });

  /* ---------- 6. LIVE C-UAS RADAR CANVAS + PID OSCILLOSCOPE ---------- */
  const radar = document.getElementById('radarCanvas');
  const osc = document.getElementById('oscCanvas');
  const modeEarlyBtn = document.getElementById('modeEarlyExit');
  const modeFullBtn = document.getElementById('modeFull');
  const hudModeLabel = document.getElementById('hudModeLabel');
  const hudFlops = document.getElementById('hudFlops');
  const hudFps = document.getElementById('hudFps');
  const hudLat = document.getElementById('hudLat');
  const hudLockId = document.getElementById('hudLockId');
  const hudCursor = document.getElementById('hudCursor');

  function updateRadarLabels() {
    const r = dict().radar;
    if (!r) return;
    if (modeEarlyBtn) modeEarlyBtn.textContent = r.modeEarlyBtn;
    if (modeFullBtn) modeFullBtn.textContent = r.modeFullBtn;
    if (modeEarlyBtn && modeFullBtn) {
      modeEarlyBtn.classList.toggle('active', earlyExitMode);
      modeFullBtn.classList.toggle('active', !earlyExitMode);
    }
    if (hudModeLabel) hudModeLabel.textContent = earlyExitMode ? r.gateEarly : r.gateFull;
    if (hudFlops) hudFlops.textContent = earlyExitMode ? r.flopsEarly : r.flopsFull;
    if (hudFps) hudFps.textContent = earlyExitMode ? r.fpsEarly : r.fpsFull;
    if (hudLat) hudLat.textContent = earlyExitMode ? r.latEarly : r.latFull;
    if (hudCursor && !radarMouseOn) hudCursor.textContent = r.cursorIdle;
  }

  if (modeEarlyBtn && modeFullBtn) {
    modeEarlyBtn.addEventListener('click', () => {
      earlyExitMode = true;
      updateRadarLabels();
    });
    modeFullBtn.addEventListener('click', () => {
      earlyExitMode = false;
      updateRadarLabels();
    });
  }

  if (radar) {
    const rctx = radar.getContext('2d');
    let rw = 440, rh = 244, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const drones = [
      { id: 'TRK-01', r: 0.34, a: 0.4, v: 0.0045, c: 97 },
      { id: 'TRK-02', r: 0.56, a: 1.5, v: -0.0032, c: 94 },
      { id: 'TRK-03', r: 0.72, a: 2.7, v: 0.0028, c: 92 },
      { id: 'TRK-04', r: 0.44, a: 4.0, v: 0.0037, c: 98 },
      { id: 'TRK-05', r: 0.64, a: 5.2, v: -0.0025, c: 95 }
    ];
    let sweep = 0;
    let m = { x: 0, y: 0 };

    function resizeRadar() {
      const rect = radar.getBoundingClientRect();
      rw = Math.max(240, rect.width);
      rh = Math.max(200, rect.height);
      radar.width = rw * dpr;
      radar.height = rh * dpr;
      rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeRadar();
    window.addEventListener('resize', resizeRadar);

    radar.addEventListener('mousemove', e => {
      const rect = radar.getBoundingClientRect();
      m.x = e.clientX - rect.left;
      m.y = e.clientY - rect.top;
      radarMouseOn = true;
      const az = ((Math.atan2(m.y - rh / 2, m.x - rw / 2) * 180) / Math.PI + 450) % 360;
      const tr = dict().radar?.cursorTracking || 'TRACKING';
      if (hudCursor) hudCursor.textContent = `AZ ${String(Math.round(az)).padStart(3, '0')}° · ${tr}`;
    });
    radar.addEventListener('mouseleave', () => {
      radarMouseOn = false;
      if (hudCursor) hudCursor.textContent = dict().radar?.cursorAuto || 'AUTO NWD LOCK';
    });

    function drawRadar() {
      rctx.clearRect(0, 0, rw, rh);
      const cx = rw / 2, cy = rh / 2, maxR = Math.min(rw, rh) * 0.42;

      rctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
      rctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        rctx.beginPath();
        rctx.arc(cx, cy, (maxR / 4) * i, 0, Math.PI * 2);
        rctx.stroke();
      }
      rctx.beginPath();
      rctx.moveTo(cx - maxR - 10, cy); rctx.lineTo(cx + maxR + 10, cy);
      rctx.moveTo(cx, cy - maxR - 10); rctx.lineTo(cx, cy + maxR + 10);
      rctx.stroke();

      sweep = (sweep + (earlyExitMode ? 0.025 : 0.015)) % (Math.PI * 2);
      for (let i = 0; i < 20; i++) {
        const a0 = sweep - (i / 20) * 0.62;
        const a1 = sweep - ((i + 1) / 20) * 0.62;
        rctx.beginPath();
        rctx.moveTo(cx, cy);
        rctx.arc(cx, cy, maxR, a1, a0);
        rctx.closePath();
        rctx.fillStyle = earlyExitMode
          ? `rgba(56, 189, 248, ${(1 - i / 20) * 0.18})`
          : `rgba(52, 211, 153, ${(1 - i / 20) * 0.18})`;
        rctx.fill();
      }

      rctx.strokeStyle = earlyExitMode ? 'rgba(56, 189, 248, 0.85)' : 'rgba(52, 211, 153, 0.85)';
      rctx.lineWidth = 1.5;
      rctx.beginPath();
      rctx.moveTo(cx, cy);
      rctx.lineTo(cx + Math.cos(sweep) * maxR, cy + Math.sin(sweep) * maxR);
      rctx.stroke();

      const pts = drones.map(d => {
        d.a += d.v;
        return { ...d, x: cx + Math.cos(d.a) * d.r * maxR, y: cy + Math.sin(d.a) * d.r * maxR };
      });

      let lock = pts[3];
      if (radarMouseOn) {
        let best = Infinity;
        for (const p of pts) {
          const dist = Math.hypot(p.x - m.x, p.y - m.y);
          if (dist < best) { best = dist; lock = p; }
        }
      }
      const lockPrefix = dict().radar?.lockPrefix || 'LOCK';
      if (hudLockId) hudLockId.textContent = `${lockPrefix}: ${lock.id} [${lock.c}%]`;

      for (const p of pts) {
        const isL = p.id === lock.id;
        rctx.fillStyle = isL ? '#fb7185' : '#34d399';
        rctx.beginPath();
        rctx.arc(p.x, p.y, isL ? 3.5 : 2.5, 0, Math.PI * 2);
        rctx.fill();

        const b = isL ? 11 : 7;
        rctx.strokeStyle = isL ? '#fb7185' : 'rgba(56, 189, 248, 0.6)';
        rctx.lineWidth = isL ? 1.5 : 1;
        rctx.strokeRect(p.x - b, p.y - b, b * 2, b * 2);

        if (isL) {
          rctx.font = '600 9.5px "JetBrains Mono", monospace';
          rctx.fillStyle = '#fb7185';
          rctx.fillText(p.id, p.x + 14, p.y - 3);
        }
      }

      if (radarMouseOn) {
        rctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        rctx.lineWidth = 1;
        rctx.beginPath();
        rctx.arc(m.x, m.y, 13, 0, Math.PI * 2);
        rctx.stroke();
      }
      requestAnimationFrame(drawRadar);
    }
    drawRadar();
  }

  // Live PID Oscilloscope Trace
  if (osc) {
    const octx = osc.getContext('2d');
    let phase = 0;
    function drawOsc() {
      const rect = osc.getBoundingClientRect();
      const ow = Math.max(200, rect.width), oh = 44;
      osc.width = ow;
      osc.height = oh;
      octx.clearRect(0, 0, ow, oh);

      octx.strokeStyle = 'rgba(255,255,255,0.08)';
      octx.beginPath();
      octx.moveTo(0, oh / 2);
      octx.lineTo(ow, oh / 2);
      octx.stroke();

      phase += 0.045;
      octx.strokeStyle = '#38bdf8';
      octx.lineWidth = 1.6;
      octx.beginPath();
      for (let x = 0; x < ow; x += 3) {
        const damp = Math.exp(-((x / ow) * 1.4));
        const y = oh / 2 + Math.sin(x * 0.045 - phase) * 14 * damp + Math.sin(x * 0.11 - phase * 1.4) * 3;
        x === 0 ? octx.moveTo(x, y) : octx.lineTo(x, y);
      }
      octx.stroke();

      octx.strokeStyle = '#34d399';
      octx.lineWidth = 1.4;
      octx.beginPath();
      for (let x = 0; x < ow; x += 3) {
        const y = oh / 2 + Math.cos(x * 0.032 - phase * 0.85) * 8;
        x === 0 ? octx.moveTo(x, y) : octx.lineTo(x, y);
      }
      octx.stroke();

      requestAnimationFrame(drawOsc);
    }
    drawOsc();
  }

  /* ---------- 7. GENERIC ORGANIZED TAB GROUPS (AEROTRACK + CAREER) ---------- */
  document.querySelectorAll('[data-tab-group]').forEach(bar => {
    const group = bar.dataset.tabGroup;
    const btns = Array.from(bar.querySelectorAll('.tab-btn'));
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        btns.forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll(`[data-panel^="${group}:"]`).forEach(p => {
          p.classList.toggle('active', p.dataset.panel === `${group}:${target}`);
        });
      });
    });
  });

  /* ---------- 8. INTERACTIVE 4-NODE HIL SIGNAL INSPECTOR ---------- */
  const hilBtns = Array.from(document.querySelectorAll('#hilNodes .hil-chip'));
  const hilInspector = document.getElementById('hilInspector');
  function renderHil(idx) {
    activeHilIdx = idx;
    const list = dict().hil || [];
    const d = list[idx];
    if (!d || !hilInspector) return;
    hilBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
    hilInspector.innerHTML = `
      <div>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
        <div class="tags" style="margin-bottom:0">
          ${d.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          <a class="text-link" style="margin-left:6px" href="${d.url}" target="_blank" rel="noreferrer">${d.label}</a>
        </div>
      </div>
      <pre class="code-terminal">${d.code}</pre>
    `;
  }
  hilBtns.forEach(b => b.addEventListener('click', () => renderHil(Number(b.dataset.node))));

  /* ---------- 9. BENCHMARK SWITCHER ---------- */
  const benchTable = document.getElementById('benchTable');
  const benchGains = document.getElementById('benchGains');
  const benchBtns = Array.from(document.querySelectorAll('#benchToggle button'));

  function renderBench(key) {
    activeBenchKey = key;
    const bench = dict().bench;
    const d = bench && bench[key];
    if (!d || !benchTable || !benchGains) return;
    benchBtns.forEach(b => b.classList.toggle('active', b.dataset.target === key));
    const hdrs = bench.headers || ['Arch', 'Dist', 'Min', 'Mean', 'FPS', 'Energy'];
    benchTable.innerHTML = `
      <thead><tr>${hdrs.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${d.rows.map(r => `<tr class="${r[6] ? 'hl' : ''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</tbody>
    `;
    benchGains.innerHTML = d.bars.map(b => `
      <div>
        <div class="bar-item-meta"><span>${b[0]}</span><strong>${b[1]}</strong></div>
        <div class="bar-bg"><div class="bar-fg" style="width:${b[2]}%"></div></div>
      </div>
    `).join('');
  }
  benchBtns.forEach(b => b.addEventListener('click', () => renderBench(b.dataset.target)));

  /* ---------- 10. TEKNOFEST INTERACTIVE GALLERY SWITCHER ---------- */
  const tfMainPhoto = document.getElementById('tfMainPhoto');
  const tfMainImg = document.getElementById('tfMainImg');
  const tfMainLabel = document.getElementById('tfMainLabel');
  const tfBtns = Array.from(document.querySelectorAll('#tfSwitcher .switch-card'));

  function renderTfGallery(idx) {
    activeTfIdx = idx;
    const items = dict().tfGallery || [];
    tfBtns.forEach((btn, i) => {
      const item = items[i];
      btn.classList.toggle('active', i === idx);
      if (item) {
        const t = btn.querySelector('.tf-card-title');
        const s = btn.querySelector('.tf-card-sub');
        if (t) t.textContent = item.cardTitle;
        if (s) s.textContent = item.cardSub;
      }
    });
    const cur = items[idx];
    if (!cur || !tfMainPhoto || !tfMainImg || !tfMainLabel) return;
    tfMainImg.src = cur.img;
    tfMainLabel.textContent = cur.label;
    tfMainPhoto.dataset.lightboxImg = cur.img;
    tfMainPhoto.dataset.lightboxTitle = cur.title;
    tfMainPhoto.dataset.lightboxCaption = cur.caption;
  }

  tfBtns.forEach(btn => {
    btn.addEventListener('click', () => renderTfGallery(Number(btn.dataset.tfIdx)));
  });

  /* ---------- 11. HOVER-TO-PLAY LIVE HARDWARE VIDEOS ---------- */
  document.querySelectorAll('.hover-play-box').forEach(box => {
    const video = box.querySelector('.hover-video');
    const src = box.dataset.videoSrc;
    if (!video || !src) return;

    box.addEventListener('mouseenter', () => {
      if (!video.src) video.src = src;
      box.classList.add('playing');
      video.play().catch(() => {});
    });
    box.addEventListener('mouseleave', () => {
      box.classList.remove('playing');
      video.pause();
    });
  });

  /* ---------- 12. PROJECT CATEGORY FILTER ---------- */
  const filterBtns = Array.from(document.querySelectorAll('#projectFilters .tab-btn'));
  const sysCards = Array.from(document.querySelectorAll('#systemsGrid .sys-card'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      sysCards.forEach(c => {
        const cats = (c.dataset.cat || '').split(' ');
        c.classList.toggle('hidden', !(f === 'all' || cats.includes(f)));
      });
    });
  });

  /* ---------- 13. MEDIA LIGHTBOX MODAL ---------- */
  const lbModal = document.getElementById('lightboxModal');
  const lbStage = document.getElementById('modalStage');
  const lbTitle = document.getElementById('modalTitle');
  const lbCap = document.getElementById('modalCaption');
  const lbClose = document.getElementById('modalClose');

  function getLightboxMeta(el) {
    const key = el.dataset.lbKey;
    const localized = key && dict().lightbox && dict().lightbox[key];
    return {
      title: localized ? localized.title : el.dataset.lightboxTitle,
      caption: localized ? localized.caption : el.dataset.lightboxCaption
    };
  }

  function openLightbox({ type, src, title, caption }) {
    lbTitle.textContent = title || 'MEDIA';
    lbCap.textContent = caption || '';
    lbStage.innerHTML = '';
    if (type === 'video') {
      const v = document.createElement('video');
      v.src = src;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      lbStage.appendChild(v);
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = title || 'Photo';
      lbStage.appendChild(img);
    }
    lbModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const v = lbStage.querySelector('video');
    if (v) { v.pause(); v.src = ''; }
    lbStage.innerHTML = '';
    lbModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    const vEl = e.target.closest('[data-lightbox-video]');
    if (vEl) {
      e.preventDefault();
      const meta = getLightboxMeta(vEl);
      openLightbox({ type: 'video', src: vEl.dataset.lightboxVideo, ...meta });
      return;
    }
    const iEl = e.target.closest('[data-lightbox-img]');
    if (iEl) {
      e.preventDefault();
      const meta = getLightboxMeta(iEl);
      openLightbox({ type: 'image', src: iEl.dataset.lightboxImg, ...meta });
    }
  });
  lbClose.addEventListener('click', closeLightbox);
  lbModal.addEventListener('click', e => { if (e.target === lbModal) closeLightbox(); });

  /* ---------- 14. TOAST NOTIFICATION ---------- */
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2300);
  }
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('bninayoub.pro@gmail.com');
      showToast(dict().toast?.copied || '✓ Copied bninayoub.pro@gmail.com');
    } catch {
      showToast('bninayoub.pro@gmail.com');
    }
  });

  /* ---------- 15. INTERACTIVE ENGINEER TERMINAL (⌘K / CTRL+K) ---------- */
  const cmdModal = document.getElementById('cmdModal');
  const cmdOut = document.getElementById('cmdOutput');
  const cmdInput = document.getElementById('cmdInput');
  const cmdClose = document.getElementById('cmdClose');

  function printLines(lines) {
    lines.forEach(l => {
      const d = document.createElement('div');
      d.innerHTML = l;
      cmdOut.appendChild(d);
    });
    cmdOut.scrollTop = cmdOut.scrollHeight;
  }

  function runCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    printLines([`<span class="cmd-prompt">❯ ${cmd}</span>`]);
    if (cmd === 'clear') {
      cmdOut.innerHTML = '';
      return;
    }
    if (cmd === 'lang' || cmd === 'lang tr' || cmd === 'lang en') {
      const target = cmd === 'lang tr' ? 'tr' : cmd === 'lang en' ? 'en' : (currentLang === 'en' ? 'tr' : 'en');
      applyLanguage(target, { silent: true });
      printLines([dict().terminal.langHint]);
      return;
    }
    const term = dict().terminal;
    if (cmd === 'pdf') {
      window.open('Ayoub_Bnina_Engineering_Portfolio.pdf', '_blank');
      printLines([term.pdf]);
      return;
    }
    if (Array.isArray(term[cmd])) {
      printLines(term[cmd]);
    } else {
      printLines([term.unknown(cmd)]);
    }
  }

  function openCmd() {
    if (!cmdOut.innerHTML) {
      printLines(dict().terminal.welcome);
    }
    cmdModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCmd() {
    cmdModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('openCmdBtn')?.addEventListener('click', openCmd);
  document.getElementById('openCmdBtn2')?.addEventListener('click', openCmd);
  cmdClose.addEventListener('click', closeCmd);
  cmdModal.addEventListener('click', e => { if (e.target === cmdModal) closeCmd(); });

  cmdInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      runCmd(cmdInput.value);
      cmdInput.value = '';
    }
  });
  document.querySelectorAll('#cmdQuick button').forEach(b => {
    b.addEventListener('click', () => runCmd(b.dataset.cmd));
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal.classList.contains('open') ? closeCmd() : openCmd();
    } else if (e.key === 'Escape') {
      if (lbModal.classList.contains('open')) closeLightbox();
      if (cmdModal.classList.contains('open')) closeCmd();
    }
  });

  /* ---------- 16. MASTER BILINGUAL APPLY FUNCTION (EN ↔ TR) ---------- */
  const langBtns = Array.from(document.querySelectorAll('#langSwitch button'));

  function applyLanguage(lang, { silent = false } = {}) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem('portfolio_lang', lang); } catch {}
    document.documentElement.lang = lang;

    const d = dict();
    if (d.meta) {
      document.title = d.meta.title;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', d.meta.description);
    }

    langBtns.forEach(b => {
      const isAct = b.dataset.lang === lang;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    if (d.text) {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(d.text, key)) {
          el.textContent = d.text[key];
        }
      });
    }

    if (d.html) {
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.dataset.i18nHtml;
        if (Object.prototype.hasOwnProperty.call(d.html, key)) {
          el.innerHTML = d.html[key];
        }
      });
    }

    if (d.placeholders && cmdInput && d.placeholders.cmdInput) {
      cmdInput.placeholder = d.placeholders.cmdInput;
    }
    const openCmdBtn = document.getElementById('openCmdBtn');
    if (d.titles && openCmdBtn && d.titles.openCmdBtn) {
      openCmdBtn.title = d.titles.openCmdBtn;
    }

    // Update dynamic count-up KPI suffix immediately
    document.querySelectorAll('[data-i18n-suffix="podium"]').forEach(el => {
      const suf = d.kpis?.podiumSuffix || '× Podium';
      el.dataset.suffix = suf;
      if (el.dataset.counted === '1') {
        el.textContent = `${el.dataset.count}${suf}`;
      } else {
        el.textContent = `${el.dataset.count}${suf}`;
      }
    });

    startTypewriter(!silent);
    updateRadarLabels();
    renderHil(activeHilIdx);
    renderBench(activeBenchKey);
    renderTfGallery(activeTfIdx);

    if (cmdOut && !cmdModal.classList.contains('open')) {
      cmdOut.innerHTML = '';
    }

    if (!silent && d.toast?.langSwitched) {
      showToast(d.toast.langSwitched);
    }
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.lang;
      if (target !== currentLang) applyLanguage(target, { silent: false });
    });
  });

  // Initial render
  applyLanguage(currentLang, { silent: true });
})();
