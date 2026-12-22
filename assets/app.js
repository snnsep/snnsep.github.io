// nút đổi sáng/tối, ghi nhớ lựa chọn của người đọc
const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

const article = document.querySelector('.prose');
if (article) {
  // mục lục và liên kết # tới từng mục, lấy từ tiêu đề trong bài
  const toc = document.querySelector('.toc');
  const heads = [...article.querySelectorAll('h2[id], h3[id]')];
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
    anchor.setAttribute('aria-label', 'Liên kết tới mục này');
    h.append(anchor);
  });
  if (heads.length > 1) {
    toc.hidden = false;
    const wide = matchMedia('(min-width:1100px)');
    toc.open = wide.matches;
    wide.addEventListener('change', e => { toc.open = e.matches; });
    // tô sáng mục đang đọc
    const links = new Map([...toc.querySelectorAll('a')].map(a => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.remove('active'));
        const a = links.get(decodeURIComponent(en.target.id));
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    heads.forEach(h => spy.observe(h));
  }

  // khối code: nhãn ngôn ngữ + nút chép
  article.querySelectorAll('div.highlighter-rouge, figure.highlight').forEach(box => {
    const lang = ([...box.classList].find(c => c.startsWith('language-')) || 'language-text').slice(9);
    const head = document.createElement('div');
    head.className = 'code-head';
    const label = document.createElement('span');
    label.className = 'lang'; label.textContent = lang === 'plaintext' ? 'text' : lang;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'chép';
    btn.addEventListener('click', async () => {
      const text = box.querySelector('pre').innerText;
      try { await navigator.clipboard.writeText(text); btn.textContent = 'đã chép ✓'; }
      catch (e) { btn.textContent = 'không chép được'; }
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = 'chép'; btn.classList.remove('done'); }, 1800);
    });
    head.append(label, btn);
    box.prepend(head);
  });

  // link ra ngoài mở tab mới
  article.querySelectorAll('a[href^="http"]').forEach(a => {
    if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });

  // thanh tiến độ đọc
  const bar = document.querySelector('.progress span');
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
