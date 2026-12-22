// nút đổi sáng/tối, ghi nhớ lựa chọn của người đọc
document.getElementById('theme').addEventListener('click', () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
});

// mục lục và liên kết tới từng mục, lấy từ tiêu đề trong bài
const toc = document.querySelector('.toc');
document.querySelectorAll('article h2, article h3').forEach(h => {
  const li = document.createElement('li');
  if (h.tagName === 'H3') li.className = 'sub';
  const link = document.createElement('a');
  link.href = '#' + h.id;
  link.textContent = h.textContent;
  li.append(link);
  if (toc) { toc.querySelector('ul').append(li); toc.hidden = false; }
  const anchor = document.createElement('a');
  anchor.className = 'anchor'; anchor.href = '#' + h.id; anchor.textContent = '#';
  anchor.setAttribute('aria-label', 'Liên kết tới mục này');
  h.append(anchor);
});

// nút chép cho mỗi khối code
document.querySelectorAll('article pre').forEach(pre => {
  const code = pre.innerText;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'chép';
  btn.addEventListener('click', () => navigator.clipboard.writeText(code).then(() => btn.textContent = 'đã chép'));
  pre.append(btn);
});
