window.__boot = function () {
  const { useState, useEffect, useRef } = React;
  const html = htm.bind(React.createElement);

  const SITE_TITLE = 'Bhuvanesh';
  const FULL_NAME = 'Bhuvanesh A';
  const PROFESSION = 'Freelance Developer & Video Editor';
  const EMAIL = 'iambhuvanesh.a@gmail.com';
  const WHATSAPP_NUMBER = '919944725379';
  const WHATSAPP_URL = 'https://wa.me/' + WHATSAPP_NUMBER;

  const LINKS = {
    gmail: 'mailto:' + EMAIL,
    github: 'https://github.com/imbhuvanesh',
    linkedin: 'https://www.linkedin.com/in/imbhuvanesh',
    instagram: 'https://www.instagram.com/bhuvy._/',
    behance: 'https://www.behance.net/bhuvanesha1',
    coffee: 'https://buymeacoffee.com/bhuvaneshh',
  };

  const SOCIALS = [
    { label: 'Gmail', handle: EMAIL, icon: 'inbox', href: LINKS.gmail },
    { label: 'GitHub', handle: 'imbhuvanesh', icon: 'code', href: LINKS.github },
    { label: 'LinkedIn', handle: 'imbhuvanesh', icon: 'work', href: LINKS.linkedin },
    { label: 'Instagram', handle: 'bhuvy._', icon: 'photo_camera', href: LINKS.instagram },
    { label: 'Behance', handle: 'bhuvanesha1', icon: 'palette', href: LINKS.behance },
    { label: 'Buy Me a Coffee', handle: 'bhuvaneshh', icon: 'coffee', href: LINKS.coffee },
  ];

  const STATEMENT = 'Turning ideas into impactful digital experiences. Modern websites, functional apps, and engaging video stories that feel *alive* with creativity and purpose.';

  const SERVICES = [
    {
      name: 'Web Development',
      summary: 'Websites and interfaces that make a strong first impression.',
      shape: 'cookie9',
      icon: 'code',
      tone: 'primary-container',
      tags: [
        'Personal and professional portfolio websites',
        'Landing pages for businesses and brands',
        'Responsive web applications',
        'Creative website experiences and animations',
      ],
    },
    {
      name: 'App Development',
      summary: 'Mobile experiences built to feel fast and effortless.',
      shape: 'flower5',
      icon: 'smartphone',
      tone: 'secondary-container',
      tags: [
        'Mobile application development',
        'Functional app interfaces',
        'Application concepts and prototypes',
      ],
    },
    {
      name: 'Video Editing',
      summary: 'Footage shaped into stories people actually watch.',
      shape: 'clover4',
      icon: 'smart_display',
      tone: 'tertiary-container',
      tags: [
        'Cinematic video editing',
        'Colour grading',
        'Social media content',
        'Motion graphics and visual storytelling',
      ],
    },
  ];

  const WORK_URL = 'https://imbhuvanesh.github.io/bhuvy/';

  /* Sample testimonials awaiting genuine client feedback. */
  const TESTIMONIALS = [
    {
      client: 'Digi Nexeuz',
      industry: 'Digital Solutions',
      rating: 'Excellent',
      tone: 'primary-container',
      quote: '“Bhuvanesh translated our rough concept into a fast, responsive website with clean motion and zero clutter. Communication stayed clear from early structure through final launch.”',
    },
    {
      client: 'Makkal Delivery',
      industry: 'Delivery Platform',
      rating: 'Excellent',
      tone: 'highlight',
      quote: '“Every interaction felt intentional and smooth across both desktop and mobile. Revisions were handled quickly, and the finished build matched our product direction down to the finest detail.”',
    },
    {
      client: 'Arutharadecors',
      industry: 'Decor Brand',
      rating: 'Excellent',
      tone: 'muted',
      quote: '“The pacing, colour grade, and visual storytelling turned our raw footage into a sharp, engaging showcase. Turnaround was dependable and ready to publish without endless back-and-forth.”',
    },
  ];

  const PROJECT_TYPES = ['Website Development', 'App Development', 'Video Editing'];

  /* M3 Expressive shape library as polar radius functions, so any two shapes can be blended point by point. */
  const SHAPES = {
    circle: () => 1,
    cookie4: t => 1 + 0.08 * Math.cos(4 * t),
    cookie6: t => 1 + 0.12 * Math.cos(6 * t),
    cookie9: t => 1 + 0.075 * Math.cos(9 * t),
    cookie12: t => 1 + 0.05 * Math.cos(12 * t),
    clover4: t => 0.9 + 0.22 * Math.pow(Math.abs(Math.cos(2 * t)), 1.6),
    flower5: t => 1 + 0.16 * Math.cos(5 * t),
    flower8: t => 1 + 0.17 * Math.cos(8 * t),
    sunny: t => 1 + 0.04 * Math.cos(8 * t + 0.4),
    burst: t => 1 + 0.13 * Math.cos(10 * t),
    pebble: t => 0.94 + 0.12 * Math.cos(3 * t),
  };
  const N = 144;
  const RADII = {};
  function radii(name) {
    if (RADII[name]) return RADII[name];
    const f = SHAPES[name] || SHAPES.circle, a = new Float32Array(N); let m = 0;
    for (let i = 0; i < N; i++) { a[i] = f(i / N * 2 * Math.PI); m = Math.max(m, a[i]); }
    for (let i = 0; i < N; i++) a[i] /= m;
    return (RADII[name] = a);
  }
  const COS = new Float32Array(N), SIN = new Float32Array(N);
  for (let i = 0; i < N; i++) { const t = i / N * 2 * Math.PI - Math.PI / 2; COS[i] = Math.cos(t); SIN[i] = Math.sin(t); }
  function pathOf(r) {
    let d = '';
    for (let i = 0; i < N; i++) d += (i ? 'L' : 'M') + (r[i] * COS[i]).toFixed(3) + ' ' + (r[i] * SIN[i]).toFixed(3);
    return d + 'Z';
  }
  const easeInOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const backOut = p => 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
  const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LIVE = new Set(); let liveRaf = 0;
  function liveLoop(now) { liveRaf = 0; LIVE.forEach(f => f(now)); if (LIVE.size) liveRaf = requestAnimationFrame(liveLoop); }
  function liveAdd(f) { LIVE.add(f); if (!liveRaf) liveRaf = requestAnimationFrame(liveLoop); }

  const FAMILY = {
    circle: ['circle', 'cookie12', 'sunny'],
    cookie4: ['cookie4', 'clover4', 'cookie9'],
    cookie6: ['cookie6', 'flower5', 'cookie12'],
    cookie9: ['cookie9', 'flower8', 'cookie6'],
    cookie12: ['cookie12', 'sunny', 'cookie9'],
    clover4: ['clover4', 'cookie4', 'pebble'],
    flower5: ['flower5', 'cookie6', 'burst'],
    flower8: ['flower8', 'burst', 'cookie9'],
    sunny: ['sunny', 'cookie12', 'flower8'],
    burst: ['burst', 'flower8', 'cookie12'],
    pebble: ['pebble', 'clover4', 'cookie6'],
  };
  let liveSeed = 0;

  function useLiveShape(pathRef, seq, { speed = 18, hold = 1600, morph = 1000, snap = 460, kick = 0 } = {}) {
    const st = useRef(null);
    const opts = useRef(null); opts.current = { speed, hold, morph };
    const key = seq.join('|');
    if (!st.current) {
      const r = radii(seq[0]);
      st.current = { seq, idx: 0, cur: r.slice(), from: r, to: r, phase: 'hold', dur: morph, t0: 0, ang: (liveSeed++ * 47) % 360, last: 0, kick: 0, k0: 0, dirty: true };
    }
    useEffect(() => {
      const el = pathRef.current; if (!el) return;
      const s = st.current;
      if (reduced()) { el.setAttribute('d', pathOf(radii(seq[0]))); return; }
      s.t0 = performance.now() - Math.random() * hold;
      const tick = now => {
        const o = opts.current, dt = s.last ? Math.min(64, now - s.last) : 0; s.last = now;
        s.ang = (s.ang + o.speed * dt / 1000) % 360;
        if (s.phase === 'hold' && now - s.t0 >= o.hold && s.seq.length > 1) {
          s.idx = (s.idx + 1) % s.seq.length; s.from = s.cur.slice(); s.to = radii(s.seq[s.idx]); s.phase = 'morph'; s.dur = o.morph; s.t0 = now;
        }
        if (s.phase === 'morph') {
          const p = Math.min(1, (now - s.t0) / s.dur), e = easeInOut(p);
          for (let i = 0; i < N; i++) s.cur[i] = s.from[i] + (s.to[i] - s.from[i]) * e;
          if (p >= 1) { s.phase = 'hold'; s.t0 = now; }
          s.dirty = true;
        }
        if (s.dirty) { el.setAttribute('d', pathOf(s.cur)); s.dirty = false; }
        let extra = 0;
        if (s.kick) { const p = Math.min(1, (now - s.k0) / 620); extra = s.kick * backOut(p); if (p >= 1) { s.ang = (s.ang + s.kick) % 360; s.kick = 0; extra = 0; } }
        el.setAttribute('transform', 'rotate(' + (s.ang + extra).toFixed(2) + ')');
      };
      s.tick = tick;
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { s.last = 0; liveAdd(tick); } else LIVE.delete(tick); });
      io.observe(el.ownerSVGElement);
      return () => { LIVE.delete(tick); io.disconnect(); };
    }, []);
    const first = useRef(true);
    useEffect(() => {
      if (first.current) { first.current = false; return; }
      const el = pathRef.current, s = st.current; if (!el) return;
      s.seq = seq; s.idx = 0;
      if (reduced()) { s.cur = radii(seq[0]).slice(); el.setAttribute('d', pathOf(s.cur)); return; }
      const now = performance.now();
      if (s.kick) s.ang = (s.ang + s.kick) % 360;
      s.from = s.cur.slice(); s.to = radii(seq[0]); s.phase = 'morph'; s.dur = snap; s.t0 = now;
      s.kick = kick; s.k0 = now;
      if (s.tick) liveAdd(s.tick);
    }, [key]);
  }

  const PILL_MAX = 2.2, PILL_MIN = 0.78;
  function fitPill(sw) {
    const box = sw.closest('h1'), probe = sw.querySelector('.sw-probe'); if (!box || !probe) return null;
    const fs = parseFloat(getComputedStyle(box).fontSize) || 1;
    const room = (box.clientWidth * 0.97 - probe.getBoundingClientRect().width) / fs - 0.02;
    return Math.max(PILL_MIN, Math.min(PILL_MAX, room)).toFixed(3) + 'em';
  }

  function ShapeWord({ word, delay = '0s' }) {
    const ref = useRef(null);
    const i = word.toUpperCase().indexOf('O');
    useEffect(() => {
      if (i < 0) return;
      const sw = ref.current, box = sw && sw.closest('h1'), probe = sw && sw.querySelector('.sw-probe'); if (!box || !probe) return;
      let raf = 0;
      const ro = new ResizeObserver(() => {
        const pill = fitPill(sw); cancelAnimationFrame(raf);
        if (pill) raf = requestAnimationFrame(() => sw.style.setProperty('--pill', pill));
      });
      ro.observe(box); ro.observe(probe);
      return () => { ro.disconnect(); cancelAnimationFrame(raf); };
    }, [word, i]);
    if (i < 0) return html`<span class="sw" style=${{ '--d': delay }}><span class="sw-t" data-t=${word}></span></span>`;
    const a = word.slice(0, i), z = word.slice(i + 1);
    return html`<span class="sw" ref=${ref} style=${{ '--d': delay }}><span class="sw-t" data-t=${a}></span><span class="glyph-o"></span><span class="sw-t" data-t=${z}></span><span class="sw-probe"><span class="sw-t" data-t=${a}></span><span class="sw-t" data-t=${z}></span></span></span>`;
  }

  function ShapeSvg({ seq, view = 1.1, fill, className, ...o }) {
    const ref = useRef(null);
    useLiveShape(ref, seq, o);
    return html`<svg class=${className} viewBox=${-view + ' ' + -view + ' ' + 2 * view + ' ' + 2 * view} aria-hidden="true"><path ref=${ref} style=${fill ? { fill } : undefined} d=${pathOf(radii(seq[0]))} /></svg>`;
  }

  function MorphShape({ className, ...o }) {
    return html`<span class=${'morph ' + (className || '')} aria-hidden="true"><${ShapeSvg} ...${o} /></span>`;
  }

  function LiveShape({ shape = 'cookie9', seq, tone = 'primary-container', icon, size = 40, className, speed, hold, morph }) {
    const s = seq || FAMILY[shape] || [shape];
    const dir = useRef(liveSeed % 2 ? -1 : 1).current;
    return html`<span class=${'ex-shape t-' + tone + (className ? ' ' + className : '')} style=${{ width: size, height: size }} aria-hidden="true">
      <${ShapeSvg} seq=${s} view=${1} speed=${speed != null ? speed : dir * 16} hold=${hold || 1700} morph=${morph || 1100} />
      ${icon && html`<span class="ex-shape-c"><span class="ex-icon is-filled" data-icon=${icon} style=${{ fontSize: Math.round(size * 0.5) }} aria-hidden="true"></span></span>`}
    </span>`;
  }

  function Snackbar({ message, action, onAction }) {
    return html`<div class="ex-snack"><span class="msg">${message}</span>${action ? html`<button type="button" class="ex-press" onClick=${onAction}>${action}</button>` : null}</div>`;
  }

  function afterLayout(fn) {
    const ro = new ResizeObserver(() => { ro.disconnect(); fn(); });
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }

  const scrollDriven = () => typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

  function TopBlur() {
    const [on, setOn] = useState(false);
    useEffect(() => {
      const f = () => setOn(scrollY > 8);
      const stop = afterLayout(f); addEventListener('scroll', f, { passive: true });
      return () => { stop(); removeEventListener('scroll', f); };
    }, []);
    return html`<div class=${'top-blur' + (on ? ' on' : '')} aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>`;
  }

  function Nav() {
    const [open, setOpen] = useState(false);
    const panelRef = useRef(null), btnRef = useRef(null), navRef = useRef(null);
    const [panelH, setPanelH] = useState(0);
    useEffect(() => {
      const panel = panelRef.current; if (!panel) return;
      const ro = new ResizeObserver(() => setPanelH(panel.scrollHeight));
      ro.observe(panel); return () => ro.disconnect();
    }, []);
    useEffect(() => {
      const k = e => { if (e.key === 'Escape' && open) { setOpen(false); btnRef.current && btnRef.current.focus(); } };
      addEventListener('keydown', k); return () => removeEventListener('keydown', k);
    }, [open]);
    const links = [
      ['About', '#about'],
      ['Services', '#services'],
      ['Work', '#work'],
      ['Testimonials', '#testimonials'],
      ['Contact', '#contact'],
    ];
    const close = () => setOpen(false);
    const onRow = e => {
      if (e.target.closest('.nav-name')) { if (open || !e.detail) return close(); e.preventDefault(); }
      setOpen(!open);
    };
    return html`<${React.Fragment}>
      <div class=${'nav-scrim' + (open ? ' on' : '')} onClick=${close}></div>
      <header ref=${navRef} class=${'nav' + (open ? ' open' : '')} style=${{ height: open ? 60 + panelH + 'px' : '60px' }}>
        <div class="nav-row" onClick=${onRow}>
          <a class="nav-name" href="#top">${SITE_TITLE}</a>
          <button ref=${btnRef} type="button" class="menu-btn" aria-expanded=${open} aria-controls="nav-panel" aria-label=${open ? 'Close menu' : 'Open menu'}>
            <${ShapeSvg} view=${1.15} seq=${open ? ['cookie9', 'flower8'] : ['cookie4', 'cookie6', 'clover4']} speed=${open ? 40 : 14} hold=${1500} morph=${800} kick=${open ? 90 : -90} />
            <span class="ex-icon i-more" aria-hidden="true" data-icon="more_horiz"></span>
            <span class="ex-icon i-close" aria-hidden="true" data-icon="close"></span>
          </button>
        </div>
        <div class="nav-panel" id="nav-panel" ref=${panelRef} inert=${open ? undefined : ''}>
          <nav aria-label="Sections">
            ${links.map(([l, h], i) => html`<a key=${h} class="lnk rv" style=${{ '--i': i }} href=${h} onClick=${close}>
              <span><span class="num" data-n=${'0' + (i + 1)} aria-hidden="true"></span>${l}</span>
              <span class="go"><${ShapeSvg} seq=${['cookie6', 'flower5', 'cookie9']} speed=${30} hold=${900} morph=${700} /><span class="ex-icon" aria-hidden="true" data-icon="arrow_outward"></span></span>
            </a>`)}
          </nav>
          <div class="nav-foot rv" style=${{ '--i': links.length }}>
            <span class="status"><span class="dot" aria-hidden="true"><span class="ring"><${ShapeSvg} seq=${['sunny', 'cookie12']} speed=${-24} hold=${900} morph=${700} /></span><${ShapeSvg} seq=${['cookie9', 'flower8', 'burst', 'clover4', 'cookie12']} fill="var(--live)" speed=${48} hold=${800} morph=${650} /><span class="ex-icon" aria-hidden="true" data-icon="bolt"></span></span><span><b>Available</b> for <span class="em">work</span></span></span>
            <a href="#contact" onClick=${close}>Say hello<span class="ex-icon" style=${{ fontSize: '18px' }} aria-hidden="true" data-icon="waving_hand"></span></a>
          </div>
        </div>
      </header>
    <//>`;
  }

  function Wordmark({ text }) {
    const ref = useRef(null);
    useEffect(() => {
      const el = ref.current; if (!el) return;
      const ls = [...el.querySelectorAll('.wm-l')];
      let cs = [], reach = 1, x = null, raf = 0;
      const paint = () => { raf = 0; ls.forEach((l, i) => {
        const p = x === null ? 0 : Math.max(0, 1 - Math.abs(x - cs[i].c) / reach);
        l.style.setProperty('--p', p.toFixed(3));
      }); };
      const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
      const enter = e => { if (e.pointerType !== 'mouse') return; cs = ls.map(l => { const r = l.getBoundingClientRect(); return { c: r.left + r.width / 2, w: r.width }; }); reach = 1.4 * cs.reduce((a, c) => a + c.w, 0) / cs.length; };
      const move = e => { if (e.pointerType !== 'mouse' || !cs.length) return; x = e.clientX; queue(); };
      const leave = () => { x = null; queue(); };
      const down = e => {
        if (e.pointerType === 'mouse') return;
        el.classList.remove('wave'); void el.offsetWidth; el.classList.add('wave');
      };
      const end = e => { if (e.target === ls[ls.length - 1]) el.classList.remove('wave'); };
      el.addEventListener('pointerenter', enter); el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
      el.addEventListener('pointerdown', down); el.addEventListener('animationend', end);
      return () => {
        cancelAnimationFrame(raf);
        el.removeEventListener('pointerenter', enter); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave);
        el.removeEventListener('pointerdown', down); el.removeEventListener('animationend', end);
      };
    }, [text]);
    return html`<div class="wordmark" ref=${ref} aria-hidden="true">${[...text].map((t, i) => html`<span key=${i} class="wm-l" style=${{ '--i': i }} data-t=${t}></span>`)}</div>`;
  }

  function Statement() {
    const ref = useRef(null);
    const words = STATEMENT.split(' ').map(w => ({ acc: w.startsWith('*'), t: w.replace(/\*/g, '') }));
    const [lit, setLit] = useState(words.length);
    useEffect(() => {
      if (reduced() || scrollDriven()) return;
      let raf = 0;
      const calc = () => {
        raf = 0; const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        setLit(Math.max(1, Math.round(p * words.length)));
      };
      const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
      const stop = afterLayout(() => { calc(); requestAnimationFrame(() => requestAnimationFrame(() => ref.current && ref.current.classList.add('ready'))); });
      addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
      return () => { stop(); cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on); };
    }, []);
    return html`<section class="statement wrap" aria-label="Statement"><p ref=${ref}><span class="sr-only">${STATEMENT.replace(/\*/g, '')}</span>
      ${words.map((w, i) => html`<span key=${i} aria-hidden="true" class=${'w' + (w.acc ? ' hl' : '') + (i < lit ? ' on' : '')} style=${{ '--a': (i / words.length).toFixed(4), '--b': ((i + 1) / words.length).toFixed(4) }}>${w.t}${' '}</span>`)}
    </p></section>`;
  }

  const HOLO = {
    onPointerEnter: e => { if (e.pointerType === 'mouse') e.currentTarget.classList.add('is-holo'); },
    onPointerMove: e => {
      if (e.pointerType !== 'mouse') return;
      const el = e.currentTarget, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      el.style.setProperty('--ry', ((x - .5) * 14).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 10).toFixed(2) + 'deg');
    },
    onPointerLeave: e => { const el = e.currentTarget; el.classList.remove('is-holo'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); },
  };

  function WorkSection() {
    return html`<section class="apps wrap" id="work">
      <div class="work-bar">
        <div>
          <h2 class="sec-title">My Work</h2>
          <p class="sec-lede muted">View my featured page live on the web.</p>
        </div>
        <a class="ex-press ex-btn v-filled work-btn" href=${WORK_URL} target="_blank" rel="noopener noreferrer" aria-label="Open my work at https://imbhuvanesh.github.io/bhuvy/">
          <span>View Work</span>
          <span class="go" aria-hidden="true"><span class="ex-icon" aria-hidden="true" data-icon="arrow_outward"></span></span>
        </a>
      </div>
    </section>`;
  }

  function TestimonialsSection() {
    return html`<section class="testimonials wrap" id="testimonials">
      <div class="how-head">
        <div>
          <h2 class="sec-title">Testimonials</h2>
          <p class="sec-lede muted">Sample testimonials awaiting genuine client feedback.</p>
        </div>
        <span class="sample-pill eyebrow">Sample feedback</span>
      </div>
      <div class="tix test-grid">
        ${TESTIMONIALS.map((t, i) => html`<article key=${t.client} class=${'tix-item test-card t-' + t.tone} ...${HOLO}>
          <div class="main">
            <div class="row"><span class="live">${t.rating}</span><span>0${i + 1}</span></div>
            <h3><span>${t.client}</span></h3>
            <p class="test-quote">${t.quote}</p>
            <div class="fields"><span>Industry</span><span>Rating</span><b>${t.industry}</b><b>${t.rating}</b></div>
          </div>
          <div class="stub" aria-hidden="true"><span class="mon">Sample</span><span class="yr">★</span><span class="bars"></span></div>
          <span class="fx" aria-hidden="true"></span>
        </article>`)}
      </div>
    </section>`;
  }

  function Contact({ setMsg }) {
    const [copied, setCopied] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
    const [description, setDescription] = useState('');

    useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 2200); return () => clearTimeout(t); }, [copied]);

    const copy = () => {
      const fail = () => setMsg('Copy blocked here. Select the address instead.');
      try { navigator.clipboard.writeText(EMAIL).then(() => { setCopied(true); setMsg('Email address copied'); }, fail); } catch (e) { fail(); }
    };

    const submit = e => {
      e.preventDefault();
      if (!name.trim() || !email.trim() || !description.trim()) {
        setMsg('Please complete all project fields before submitting.');
        return;
      }
      const text = encodeURIComponent(
        'Hi Bhuvanesh, I would like to start a project.\n\n' +
        'Name: ' + name.trim() + '\n' +
        'Email: ' + email.trim() + '\n' +
        'Project Type: ' + projectType + '\n\n' +
        'Project Description:\n' + description.trim()
      );
      const waHref = WHATSAPP_URL + '?text=' + text;
      setMsg('Opening WhatsApp for ' + projectType + '.');
      const win = window.open(waHref, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = waHref;
    };

    return html`<section class="contact wrap" id="contact">
      <div class="left">
        <div>
          <span class="avail"><span class="dot" aria-hidden="true"><span class="ring"><${ShapeSvg} seq=${['sunny', 'cookie12']} speed=${-24} hold=${900} morph=${700} /></span><${ShapeSvg} seq=${['cookie9', 'flower8', 'burst', 'clover4', 'cookie12']} fill="var(--positive)" speed=${48} hold=${800} morph=${650} /><span class="ex-icon" aria-hidden="true" data-icon="bolt"></span></span><span><b>Available</b> for new projects</span></span>
          <h2 class="talk-title">Let's <span class="l2"><span class="em">talk.</span><span class="badge" aria-hidden="true"><${MorphShape} seq=${['cookie9', 'flower8', 'burst', 'clover4', 'cookie12']} fill="var(--highlight)" speed=${18} hold=${1200} /><span class="ex-icon" data-icon="waving_hand"></span></span></span></h2>
          <p class="lede">Have a project in mind? I'm always open to discussing <b>new ideas</b>, creative projects, and opportunities to collaborate.</p>
          <p class="lede sub-lede">Whether you need a portfolio website, a landing page, a mobile app, or video editing, feel free to get in touch.</p>
          <div class="mail">
            <span class="eyebrow">Direct email</span>
            <div class="mail-big">
              <a href=${'mailto:' + EMAIL}>${EMAIL}</a>
              <button type="button" class=${'copy-btn' + (copied ? ' done' : '')} onClick=${copy} aria-label=${copied ? 'Email address copied' : 'Copy email address'} title="Copy email address">
                <${ShapeSvg} seq=${copied ? ['flower5', 'burst'] : ['cookie9', 'cookie12', 'sunny']} speed=${copied ? 60 : -16} hold=${copied ? 700 : 1600} morph=${800} kick=${copied ? 120 : -120} />
                <span class="ex-icon" aria-hidden="true" data-icon=${copied ? 'check' : 'content_copy'}></span>
              </button>
            </div>
          </div>
        </div>
        <div class="socials-wrap">
          <span class="eyebrow">Find me elsewhere</span>
          <div class="socials">
            ${SOCIALS.map(l => html`<a key=${l.label} class="soc" href=${l.href} target=${l.href.startsWith('http') ? '_blank' : undefined} rel=${l.href.startsWith('http') ? 'noopener noreferrer' : undefined} aria-label=${l.label + ' (' + l.handle + ')'}><span class="ex-icon" aria-hidden="true" data-icon=${l.icon}></span><span class="tip" aria-hidden="true">${l.label} · ${l.handle}</span></a>`)}
          </div>
        </div>
      </div>

      <form class="form-rows" onSubmit=${submit}>
        <h3>Start a Project <span class="em">With Me.</span></h3>
        <label class="frow" for="c-name">
          <span class="n" aria-hidden="true">01</span>
          <span class="k">Name</span>
          <input id="c-name" name="name" type="text" autoComplete="name" required value=${name} onInput=${e => setName(e.target.value)} placeholder="Your name" />
        </label>
        <label class="frow" for="c-email">
          <span class="n" aria-hidden="true">02</span>
          <span class="k">Email</span>
          <input id="c-email" name="email" type="email" inputMode="email" autoComplete="email" required value=${email} onInput=${e => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
        <div class="frow need">
          <span class="n" aria-hidden="true">03</span>
          <label class="k" for="c-type">Project Type</label>
          <select id="c-type" name="projectType" class="sr-only" value=${projectType} onChange=${e => setProjectType(e.target.value)}>
            ${PROJECT_TYPES.map(t => html`<option key=${t} value=${t}>${t}</option>`)}
          </select>
          <div class="opts" role="radiogroup" aria-label="Project Type">
            ${PROJECT_TYPES.map(t => html`<button key=${t} type="button" role="radio" aria-checked=${projectType === t} aria-pressed=${projectType === t} onClick=${() => setProjectType(t)}>${t}</button>`)}
          </div>
        </div>
        <label class="frow tall last-row" for="c-desc">
          <span class="n" aria-hidden="true">04</span>
          <span class="k">Description</span>
          <textarea id="c-desc" name="description" rows="4" required value=${description} onInput=${e => setDescription(e.target.value)} placeholder="Share your project goals, timeline, and ideas..."></textarea>
        </label>
        <div class="form-foot">
          <p class="fine-print">No newsletters, no spam.<br />Just a reply from me.</p>
          <button type="submit" class="send">Start Project<span class="go" aria-hidden="true"><span class="ex-icon" aria-hidden="true" data-icon="arrow_forward"></span></span></button>
        </div>
      </form>
    </section>`;
  }

  function App() {
    const [msg, setMsg] = useState(null);
    useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 3400); return () => clearTimeout(t); }, [msg]);

    useEffect(() => {
      const click = e => {
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href').slice(1);
        const target = id && document.getElementById(id);
        if (target && window.__reveal) window.__reveal(target);
      };
      document.addEventListener('click', click);
      return () => document.removeEventListener('click', click);
    }, []);

    return html`<${React.Fragment}>
      <${TopBlur} />
      <${Nav} />
      <main id="top">
        <section class="hero wrap">
          <h1>
            <span class="sr-only">${FULL_NAME}, ${PROFESSION}</span>
            <span class="l1" aria-hidden="true"><${ShapeWord} word="Developer" /></span>
            <${MorphShape} className="float f1" seq=${['sunny', 'cookie9', 'flower8', 'clover4', 'cookie12']} fill="var(--highlight)" speed=${22} />
            <${MorphShape} className="float f2" seq=${['burst', 'cookie6', 'flower5', 'pebble', 'cookie4']} fill="var(--primary)" speed=${-30} hold=${1200} />
          </h1>
          <div class="hero-base">
            <div class="year">©2026</div>
            <figure class="portrait" style=${{ margin: 0 }}>
              <${LiveShape} className="halo" shape="flower8" tone="primary" size=${200} />
              <div class="frame">
                <img src="./assets/bhuvanesh.jpg" width="1080" height="1077" alt="Bhuvanesh A, Freelance Developer and Video Editor" decoding="async" fetchpriority="high" />
                <span class="eyebrow note">Hi, I'm ${SITE_TITLE}</span>
              </div>
              <${LiveShape} className="spark" shape="sunny" tone="highlight" size=${74} />
            </figure>
            <div class="hero-ctas">
              <div class="ex-row">
                <a class="ex-press ex-btn v-filled size-sm" href="#work"><span class="ex-icon" aria-hidden="true" data-icon="arrow_downward"></span>See my work</a>
                <a class="ex-press ex-btn v-outlined size-sm" href=${WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Start a project</a>
              </div>
            </div>
          </div>
        </section>

        <section class="intro wrap" id="about">
          <h2>Hey! <${LiveShape} shape="cookie12" tone="tertiary-container" icon="waving_hand" size=${84} /></h2>
          <div class="intro-grid">
            <p class="lead">I'm ${FULL_NAME}, a <span class="em">${PROFESSION}</span> passionate about turning ideas into impactful digital experiences.</p>
            <div class="body muted">
              <p>I build modern websites, develop applications, and create engaging video content that combines creativity with purpose.</p>
              <p>I focus on crafting solutions that are visually appealing, functional, and user-friendly. With every project, I strive to learn, innovate, and deliver work that brings ideas to life.</p>
              <a class="link-arrow" href=${WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style=${{ alignSelf: 'flex-start', marginTop: '8px' }}>Start a project<span class="ex-icon" aria-hidden="true" data-icon="arrow_outward"></span></a>
            </div>
          </div>
        </section>

        <${Statement} />

        <section class="wrap" id="services">
          <h2 class="sec-title">Services</h2>
          <div class="services">
            ${SERVICES.map(s => html`<div class="svc" key=${s.name}>
              <${LiveShape} shape=${s.shape} icon=${s.icon} tone=${s.tone} size=${52} />
              <div class="svc-info">
                <h3><span>${s.name}</span></h3>
                <p class="muted svc-sum">${s.summary}</p>
              </div>
              <div class="tags">${s.tags.map(t => html`<span key=${t}>${t}</span>`)}</div>
            </div>`)}
          </div>
        </section>

        <${WorkSection} />
        <${TestimonialsSection} />
        <${Contact} setMsg=${setMsg} />
      </main>

      <footer class="footer">
        <div class="wrap">
          <div class="foot-grid">
            <h2>Ideas brought to<br/><span class="em">life</span> with purpose.</h2>
            <div><h3>/ Quick links</h3><div class="foot-links">
              ${[['Home', '#top'], ['About', '#about'], ['Services', '#services'], ['Work', '#work'], ['Testimonials', '#testimonials'], ['Contact', '#contact']].map(([l, h]) => html`<a key=${h} href=${h}>${l}</a>`)}
            </div></div>
            <div><h3>/ Socials</h3><div class="foot-links foot-ext">
              ${SOCIALS.map(s => html`<a key=${s.label} href=${s.href} target=${s.href.startsWith('http') ? '_blank' : undefined} rel=${s.href.startsWith('http') ? 'noopener noreferrer' : undefined}>${s.label}</a>`)}
            </div></div>
            <div><h3>/ Contact</h3><div style=${{ fontFamily: 'var(--font-mono)', fontSize: '14px', wordBreak: 'break-all' }}><a href=${LINKS.gmail}>${EMAIL}</a></div></div>
          </div>
          <${Wordmark} text=${SITE_TITLE.toUpperCase()} />
        </div>
        <div class="wrap fine">
          <span>© 2026 ${FULL_NAME}</span>
          <span>${PROFESSION}</span>
        </div>
      </footer>
      <div class="sr-only" role="status">${msg || ''}</div>
      ${msg && html`<div class="toast"><${Snackbar} message=${msg} action="OK" onAction=${() => setMsg(null)} /></div>`}
    <//>`;
  }

  window.__site = { route: 'home' };
  const app = html`<${App} />`, root = document.getElementById('root');
  if (window.__prerender) return window.__prerender(app);
  if (root.firstElementChild && root.dataset.route === 'home') React.startTransition(function () { ReactDOM.hydrateRoot(root, app); });
  else { root.textContent = ''; ReactDOM.createRoot(root).render(app); }
};
