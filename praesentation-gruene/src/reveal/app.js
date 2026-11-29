/* Interaktive Teile der Präsentation: Wortwolke, Blitz-Quiz, Kapitelanzeige, optionale Fotos */
(function () {
  'use strict';

  /* ---------------- Speicher (optional, darf fehlen) ---------------- */
  const STORE_KEY = 'gruene-referat-wortwolke';
  function load() {
    try { const v = JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* egal */ }
  }

  /* ---------------- Wortwolke ---------------- */
  let words = load(); // [{w: 'Klima', n: 2}]
  const COLORS = ['#0E3B2C', '#1E8A4F', '#145039', '#B83A33', '#3F6E9E', '#7A5A00'];
  const DARK_COLORS = ['#FFD23F', '#DCEFD0', '#FFFFFF', '#F7B9B2', '#BFD6F2', '#FFE68A'];

  function hash(str) { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }

  function renderCloud(el, opts) {
    if (!el) return;
    el.innerHTML = '';
    if (!words.length) {
      const p = document.createElement('div');
      p.className = 'placeholder';
      p.textContent = opts.empty;
      el.appendChild(p);
      return;
    }
    const max = Math.max(...words.map(x => x.n));
    // stabile, aber gemischte Reihenfolge
    const sorted = [...words].sort((a, b) => (hash(a.w) % 97) - (hash(b.w) % 97));
    sorted.forEach((item) => {
      const s = document.createElement('span');
      s.className = 'wc-word';
      s.textContent = item.w;
      const h = hash(item.w);
      const size = opts.base + (opts.step * (item.n - 1)) + (h % 3) * opts.jitter;
      s.style.fontSize = Math.min(size, opts.max) + 'px';
      const palette = opts.dark ? DARK_COLORS : COLORS;
      s.style.color = palette[h % palette.length];
      s.style.setProperty('--r', ((h % 9) - 4) + 'deg');
      s.style.transform = 'rotate(' + ((h % 9) - 4) + 'deg)';
      s.title = item.n > 1 ? item.n + '× genannt' : '1× genannt';
      if (item.n === max && max > 1) s.style.fontWeight = '800';
      el.appendChild(s);
    });
  }

  function renderAll() {
    renderCloud(document.getElementById('wc-cloud'), { base: 40, step: 14, jitter: 6, max: 96, empty: 'Hier erscheinen gleich eure Begriffe …', dark: false });
    renderCloud(document.getElementById('wc-recap'), { base: 26, step: 8, jitter: 4, max: 58, empty: 'Keine Begriffe gesammelt – dann fragen wir einfach jetzt: Welches Bild habt ihr nach dem Referat?', dark: true });
    const counter = document.getElementById('wc-count');
    if (counter) counter.textContent = words.length ? words.reduce((a, b) => a + b.n, 0) + ' Nennungen' : '';
  }

  function addWord(raw) {
    const w = raw.trim().replace(/\s+/g, ' ').slice(0, 28);
    if (!w) return false;
    const existing = words.find(x => x.w.toLowerCase() === w.toLowerCase());
    if (existing) existing.n += 1; else words.push({ w: w, n: 1 });
    save(words);
    renderAll();
    return true;
  }

  function setupWordcloud() {
    const input = document.getElementById('wc-input');
    const add = document.getElementById('wc-add');
    const ex = document.getElementById('wc-examples');
    const clear = document.getElementById('wc-clear');
    if (!input) return;
    input.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!addWord(input.value)) { input.blur(); window.Reveal && Reveal.next(); }
        input.value = '';
      } else if (e.key === 'Escape') {
        input.blur();
      } else if (e.key === 'PageDown' || e.key === 'PageUp') {
        // Presenter-Klicker: Feld verlassen und weiterblättern
        input.blur();
        e.key === 'PageDown' ? Reveal.next() : Reveal.prev();
      }
    });
    add.addEventListener('click', () => { addWord(input.value); input.value = ''; input.focus(); });
    ex.addEventListener('click', () => {
      ['Klimaschutz', 'Sonnenblume', 'Fahrrad', 'Verbote', 'Windräder', 'Özdemir', 'Öko', 'Heizungsgesetz']
        .forEach((w, i) => setTimeout(() => addWord(w), i * 140));
    });
    clear.addEventListener('click', () => {
      if (!words.length || confirm('Alle Begriffe löschen?')) { words = []; save(words); renderAll(); }
    });
    renderAll();
  }

  /* ---------------- Quiz ---------------- */
  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    const cols = ['#FFD23F', '#1E8A4F', '#4FA35A', '#FFFFFF', '#0E3B2C', '#F7B9B2'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.background = cols[i % cols.length];
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 240) + 'px');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      p.style.animationDelay = (Math.random() * 0.35) + 's';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 2400);
  }

  function solve(slide, celebrate) {
    if (slide.classList.contains('solved')) return;
    slide.classList.add('solved');
    const picked = slide.querySelector('.answer.picked');
    const verdict = slide.querySelector('.verdict');
    if (verdict) {
      if (!picked) verdict.textContent = verdict.dataset.neutral;
      else if (picked.classList.contains('correct')) { verdict.textContent = 'Richtig! ' + verdict.dataset.neutral; if (celebrate) confetti(); }
      else verdict.textContent = 'Knapp daneben – ' + verdict.dataset.neutral;
    }
  }
  function unsolve(slide) {
    slide.classList.remove('solved');
    slide.querySelectorAll('.answer.picked').forEach(b => b.classList.remove('picked'));
  }

  function setupQuiz() {
    document.querySelectorAll('section.quiz').forEach((slide) => {
      slide.querySelectorAll('.answer').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (slide.classList.contains('solved')) return;
          slide.querySelectorAll('.answer').forEach(b => b.classList.remove('picked'));
          btn.classList.add('picked');
          // Lösung über das Fragment auslösen (damit Vor/Zurück konsistent bleibt)
          Reveal.nextFragment();
        });
      });
    });
    Reveal.on('fragmentshown', (e) => {
      if (e.fragment.classList.contains('quiz-trigger')) solve(e.fragment.closest('section'), true);
    });
    Reveal.on('fragmenthidden', (e) => {
      if (e.fragment.classList.contains('quiz-trigger')) unsolve(e.fragment.closest('section'));
    });
  }

  /* ---------------- Kapitelanzeige & Hintergründe ---------------- */
  function setupChrome() {
    const tag = document.createElement('div');
    tag.className = 'chapter-tag';
    document.body.appendChild(tag);
    const update = () => {
      const s = Reveal.getCurrentSlide();
      if (!s) return;
      tag.textContent = s.dataset.chapter || '';
      tag.classList.toggle('on-dark', s.classList.contains('dark'));
      if (s.id === 'fazit') renderAll();
    };
    Reveal.on('slidechanged', update);
    Reveal.on('ready', update);
    update();
  }

  /* ---------------- Optionale Fotos (bilder/…) ---------------- */
  function setupPhotos() {
    document.querySelectorAll('[data-photo]').forEach((slot) => {
      const img = new Image();
      img.onload = () => {
        img.className = 'photo-img';
        img.alt = slot.dataset.alt || '';
        slot.innerHTML = '';
        slot.appendChild(img);
        if (slot.dataset.credit) {
          const c = document.createElement('div');
          c.className = 'photo-credit';
          c.textContent = slot.dataset.credit;
          slot.appendChild(c);
        }
      };
      img.src = slot.dataset.photo; // fehlt die Datei, bleibt die Illustration stehen
    });
  }

  function init() {
    setupWordcloud();
    setupQuiz();
    setupChrome();
    setupPhotos();
  }

  if (window.Reveal && Reveal.isReady && Reveal.isReady()) init();
  else window.addEventListener('reveal-ready', init, { once: true });
})();
