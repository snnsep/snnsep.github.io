---
layout: default
---
<p class="cmd">whoami</p>

# snnsep

Security researcher / pentester ở Việt Nam. Đây là nơi mình ghi lại mình học thế nào,
nghĩ gì và giải quyết vấn đề ra sao, kể cả những hướng đi sai.

<p class="cmd">ls advisories/</p>

<ul class="term">
  <li><span class="sev">HIGH 7.4</span> <a href="https://github.com/freescout-help-desk/freescout/security/advisories/GHSA-6xxm-9rmc-23q8">FreeScout · GHSA-6xxm-9rmc-23q8</a><br><span class="meta">Tắt kiểm tra chứng chỉ TLS khi gửi mail (CWE-295)</span></li>
</ul>

<p class="cmd">ls posts/</p>

{% if site.posts.size == 0 %}
<p class="meta">Bài đầu tiên đang được viết.</p>
{% else %}
<ul class="term">
{% for post in site.posts %}
  <li><time>{{ post.date | date: "%d/%m/%Y" }}</time> <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      <br><span class="meta">{{ post.excerpt | strip_html | normalize_whitespace | truncate: 140 }}</span></li>
{% endfor %}
</ul>
{% endif %}
