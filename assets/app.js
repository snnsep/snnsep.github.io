const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- trang chủ ---------- */

// fortune: mỗi lần vào trang lấy một câu trong _data/fortunes.yml
const fortune = $('#fortune');
if (fortune && fortune.dataset.list) {
  try {
    const list = JSON.parse(fortune.dataset.list);
    if (list.length) fortune.textContent = list[Math.floor(Math.random() * list.length)];
  } catch (e) {}
}

// hero tự gõ lệnh, chỉ lần đầu trong phiên; bấm vào ô để bỏ qua
const typer = $('#typer');
if (typer && document.documentElement.classList.contains('type-intro')) {
  const steps = $$('.line', typer);
  let skip = false;
  const done = () => {
    document.documentElement.classList.remove('type-intro');
    $$('.cmd', typer).forEach(c => { c.textContent = c.dataset.text || c.textContent; });
    try { sessionStorage.setItem('typed', '1'); } catch (e) {}
  };
  typer.addEventListener('click', () => { skip = true; done(); }, { once: true });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  (async () => {
    $$('.cmd', typer).forEach(c => { c.dataset.text = c.textContent; c.textContent = ''; });
    document.documentElement.classList.add('typing');
    for (const line of steps) {
      if (skip) return;
      line.classList.add('show');
      const cmd = $('.cmd', line);
      if (cmd) {
        await wait(280);
        for (const ch of cmd.dataset.text) {
          if (skip) return;
          cmd.textContent += ch;
          await wait(45 + Math.random() * 55);
        }
        await wait(160);
      }
      const res = line.nextElementSibling;
      if (res && res.classList.contains('res')) res.classList.add('show');
    }
    done();
  })();
}

// "build 2 giờ trước" trên thanh trạng thái
const built = $('#built');
if (built) {
  const mins = Math.round((Date.now() - new Date(built.getAttribute('datetime'))) / 60000);
  if (mins >= 0) {
    built.textContent = mins < 1 ? 'just now' : mins < 60 ? `${mins}m ago`
      : mins < 1440 ? `${Math.round(mins / 60)}h ago` : `${Math.round(mins / 1440)}d ago`;
  }
}

// lọc bài theo chuyên mục (research/ writeup/), nhớ trên URL dạng #research
const dirs = $$('.dir');
if (dirs.length) {
  const apply = cat => {
    dirs.forEach(d => d.setAttribute('aria-pressed', String(d.dataset.filter === cat)));
    $$('#post-list > li').forEach(li => { li.hidden = !!cat && li.dataset.cat !== cat; });
  };
  dirs.forEach(d => d.addEventListener('click', () => {
    apply(d.dataset.filter);
    history.replaceState(null, '', d.dataset.filter ? '#' + d.dataset.filter : location.pathname);
  }));
  const h = location.hash.slice(1);
  if (dirs.some(d => d.dataset.filter === h && h)) apply(h);
}

// ánh sáng theo con trỏ trên thẻ
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ---------- trang danh sách cheatsheet ---------- */
const allQ = $('#all-q');
if (allQ) {
  let track = '';
  const cards = $$('.cheat-card');
  const run = () => {
    const term = allQ.value.trim().toLowerCase();
    const hits = new Set();
    cards.forEach(c => {
      const ok = (!track || c.dataset.track.split(' ').includes(track)) && (!term || c.dataset.text.includes(term));
      c.hidden = !ok; if (ok) hits.add(c.querySelector('a').getAttribute('href'));
    });
    $$('.phase-sec').forEach(sec => { sec.hidden = !$$('.cheat-card', sec).some(c => !c.hidden); });
    $('#all-count').textContent = term || track ? `${hits.size} match${hits.size === 1 ? '' : 'es'}` : '';
  };
  allQ.addEventListener('input', run);
  $$('[data-track]').filter(b => b.tagName === 'BUTTON').forEach(b => b.addEventListener('click', () => {
    track = b.dataset.track;
    $$('button[data-track]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    run();
  }));
  $$('button[data-view]').forEach(b => b.addEventListener('click', () => {
    $$('button[data-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#view-phase').hidden = b.dataset.view !== 'phase';
    $('#view-az').hidden = b.dataset.view !== 'az';
  }));
}

// "/" để nhảy vào ô tìm kiếm, Esc để xoá
document.addEventListener('keydown', e => {
  const box = $('#cheat-q') || $('#all-q');
  if (!box) return;
  const typing = /input|textarea|select/i.test(document.activeElement.tagName);
  if (e.key === '/' && !typing) { e.preventDefault(); box.focus(); }
  if (e.key === 'Escape' && document.activeElement === box) { box.value = ''; box.dispatchEvent(new Event('input')); box.blur(); }
});

/* ---------- bài viết và cheatsheet ---------- */

const article = $('.prose');
if (article) {
  // cheatsheet: gom mỗi mục ## và nội dung bên dưới thành một khối để lọc
  const cheat = article.hasAttribute('data-cheat');
  if (cheat) {
    let sec = null;
    [...article.childNodes].forEach(n => {
      if (n.nodeType === 1 && n.tagName === 'H2') {
        sec = document.createElement('section');
        sec.className = 'cheat-sec';
        article.insertBefore(sec, n);
      }
      if (sec) sec.append(n);
    });
  }

  // mục lục và liên kết # tới từng mục, lấy từ tiêu đề trong bài
  const toc = $('.toc');
  const heads = $$('h2[id], h3[id]', article);
  heads.forEach(h => {
    const li = document.createElement('li');
    if (h.tagName === 'H3') li.className = 'sub';
    const link = document.createElement('a');
    link.href = '#' + h.id;
    link.textContent = h.textContent;
    li.append(link);
    toc.querySelector('ol').append(li);
    const anchor = document.createElement('a');
    anchor.className = 'anchor'; anchor.href = '#' + h.id; anchor.textContent = '#';
    anchor.setAttribute('aria-label', 'Link to this section');
    h.append(anchor);
  });
  const links = new Map($$('a', toc).map(a => [decodeURIComponent(a.hash.slice(1)), a]));
  if (heads.length > 1) {
    toc.hidden = false;
    const wide = matchMedia('(min-width:1100px)');
    toc.open = wide.matches;
    wide.addEventListener('change', e => { toc.open = e.matches; });
    // tô sáng mục đang đọc
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.remove('active'));
        const a = links.get(en.target.id);
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    heads.forEach(h => spy.observe(h));
  }

  // ô tìm kiếm cheatsheet: ẩn khối không khớp, gõ "/" để nhảy vào ô
  const q = $('#cheat-q');
  if (cheat && q) {
    const secs = $$('.cheat-sec', article);
    const count = $('#cheat-count');
    const run = () => {
      const term = q.value.trim().toLowerCase();
      let shown = 0;
      secs.forEach(s => {
        const hit = !term || s.textContent.toLowerCase().includes(term);
        s.hidden = !hit; if (hit) shown++;
        $$('h2[id], h3[id]', s).forEach(h => { const a = links.get(h.id); if (a) a.parentElement.hidden = !hit; });
      });
      count.textContent = term ? `${shown}/${secs.length} blocks match "${q.value.trim()}"` : `${secs.length} blocks`;
    };
    q.addEventListener('input', run);
    run();
  }

  // khối code: nhãn ngôn ngữ + nút chép
  $$('div.highlighter-rouge, figure.highlight', article).forEach(box => {
    const lang = ([...box.classList].find(c => c.startsWith('language-')) || 'language-text').slice(9);
    const head = document.createElement('div');
    head.className = 'code-head';
    const label = document.createElement('span');
    label.className = 'lang'; label.textContent = lang === 'plaintext' ? 'text' : lang;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'copy';
    btn.addEventListener('click', async () => {
      const text = box.querySelector('pre').innerText;
      try { await navigator.clipboard.writeText(text); btn.textContent = 'copied ✓'; }
      catch (e) { btn.textContent = 'copy failed'; }
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = 'copy'; btn.classList.remove('done'); }, 1800);
    });
    head.append(label, btn);
    box.prepend(head);
  });

  // link ra ngoài mở tab mới
  $$('a[href^="http"]', article).forEach(a => {
    if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });

  // thanh tiến độ đọc
  const bar = $('.progress span');
  if (bar) {
    const update = () => {
      const r = article.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }
}
