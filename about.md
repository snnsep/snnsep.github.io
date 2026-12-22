---
layout: default
title: Giới thiệu
permalink: /about/
---
<p class="crumb"><span class="ps1">$</span> cat about.md</p>

# Giới thiệu

Chào, mình là **snnsep**, pentester ở VN.

Mình thích mở source code ra đọc cho tới khi thấy chỗ dữ liệu đi sai đường. Phần lớn
thời gian là đọc log và thông báo lỗi. Thú thật là
*mình đọc error message còn kỹ hơn đọc tin nhắn của chính mình*.

Blog này ghi lại cách mình tìm ra từng lỗi: chỗ nào đoán đúng, chỗ nào đoán sai, và
bằng chứng cho mỗi bước. Lỗi chỉ được viết lên đây sau khi đã báo và được vá.

<div class="kv">
  <div><span>đang làm</span><p>Source code review, bảo mật ứng dụng web</p></div>
  <div><span>đồ nghề</span><p>Burp Suite, sqlmap, Nmap, Kali Linux</p></div>
  <div><span>nguyên tắc</span><p>Hack to learn, not learn to hack.</p></div>
  <div><span>tìm mình</span><p><a href="https://github.com/snnsep">github.com/snnsep</a> · <a href="{{ '/feed.xml' | relative_url }}">RSS</a></p></div>
</div>

<section class="about-sec" aria-labelledby="h-adv">
  <h2 id="h-adv" class="sec"><span class="ps1">$</span> ls advisories/ <span class="count">{{ site.data.advisories.size }}</span></h2>
  <ul class="cards">
    {% for a in site.data.advisories %}{% include advisory-card.html a=a %}{% endfor %}
  </ul>
</section>

> No fabricated output. Evidence or it didn't happen.
