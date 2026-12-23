---
layout: default
title: Cycology
mast:
---

<h2>Cycology</h2>

<p>Ride reports and writing about riding bikes an effing long way, first published on my audaxery blog.</p>

{% assign posts = site.pages | where: "dir", "/cycology/" | sort: "date" | reverse %}
{% for item in posts %}
<div class="listing"><div>
  <a href="{{ item.url }}">{{ item.title }}</a>
</div>
<div class="push">{{ item.year }}</div>
</div>
{% endfor %}
