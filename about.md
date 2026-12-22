---
layout: default
title: Giới thiệu
permalink: /about/
---
<p class="crumb"><span class="ps1">$</span> cat about.md</p>

# Giới thiệu

snnsep, pentester ở VN. Mình chủ yếu làm web, đọc source code để tìm lỗi.

Trên đây là lỗi mình tìm được và cách mình tìm ra nó. Lỗi chỉ được đăng sau khi đã vá.

> I read error messages more carefully than my own messages.

<div class="kv">
  <div><span>focus</span><p>Source code review, web application security</p></div>
  <div><span>toolkit</span><p>Burp Suite, sqlmap, Nmap, Kali Linux</p></div>
  <div><span>motto</span><p>Hack to learn, not learn to hack.</p></div>
  <div><span>contact</span><p><a href="https://github.com/snnsep">github.com/snnsep</a> · <a href="{{ '/feed.xml' | relative_url }}">RSS</a></p></div>
</div>

<section class="about-sec" aria-labelledby="h-adv">
  <h2 id="h-adv" class="sec"><span class="ps1">$</span> ls advisories/ <span class="count">{{ site.data.advisories.size }}</span></h2>
  <ul class="cards">
    {% for a in site.data.advisories %}{% include advisory-card.html a=a %}{% endfor %}
  </ul>
</section>

> No fabricated output. Evidence or it didn't happen.
