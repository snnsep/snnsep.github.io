---
layout: default
---
# snnsep

Security researcher / pentester ở Việt Nam. Đây là nơi mình ghi lại mình học thế nào,
nghĩ gì và giải quyết vấn đề ra sao, kể cả những hướng đi sai.

## Advisory đã công bố

| Mức độ | Advisory | Lỗi |
|---|---|---|
| High 7.4 | [FreeScout · GHSA-6xxm-9rmc-23q8](https://github.com/freescout-help-desk/freescout/security/advisories/GHSA-6xxm-9rmc-23q8) | Tắt kiểm tra chứng chỉ TLS khi gửi mail (CWE-295) |

## Bài viết

{% if site.posts.size == 0 %}
Bài đầu tiên đang được viết.
{% else %}
<ul class="posts">
{% for post in site.posts %}
  <li><time>{{ post.date | date: "%d/%m/%Y" }}</time> <a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
{% endif %}
