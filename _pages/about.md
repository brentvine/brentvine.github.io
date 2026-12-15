---
layout: about
title: about
permalink: /
subtitle: Distinguished Research Professor Emeritus, Department of Classics and Program in Indo-European Studies, University of California, Los Angeles

selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<!-- Portrait strip: entries in _data/photos.yml, files in assets/img/photos/ -->

<div class="bv-photos" role="group" aria-label="Photographs of Brent Vine, {{ site.data.photos.first.label }} to {{ site.data.photos.last.label }}">
{% for p in site.data.photos %}
<a class="bv-photo" href="{{ '/assets/img/photos/bv-' | append: p.slug | append: '.jpg' | relative_url }}" data-photo data-caption="Brent Vine, {{ p.label }}"><img src="{{ '/assets/img/photos/bv-' | append: p.slug | append: '-thumb.jpg' | relative_url }}" alt="Brent Vine, {{ p.label }}" width="640" height="800" loading="eager"><span class="bv-photo-year">{{ p.label }}</span></a>
{% endfor %}
</div>

<!-- Educational background and appointments: entries in _data/bio.yml -->

<h2>Educational background</h2>

<ul class="cv-list bv-bio">
{% for e in site.data.bio.education %}
<li class="cv-entry cv-entry-wide"><div class="cv-label">{{ e.label }}</div><div>{{ e.html }}{% if e.sub %}<ul class="cv-sub">{% for s in e.sub %}<li>{{ s }}</li>{% endfor %}</ul>{% endif %}</div></li>
{% endfor %}
</ul>

<h2>Appointments</h2>

<ul class="cv-list bv-bio">
{% for a in site.data.bio.appointments %}
<li class="cv-entry cv-entry-wide"><div class="cv-label">{{ a.label }}</div><div>{{ a.html }}</div></li>
{% endfor %}
</ul>

<ul class="cv-list bv-bio bv-bio-apart">
{% for a in site.data.bio.visiting %}
<li class="cv-entry cv-entry-wide"><div class="cv-label">{{ a.label }}</div><div>{{ a.html }}</div></li>
{% endfor %}
</ul>

See the [publications](/publications/) page for a full list of books, articles, reviews and edited volumes, and the [talks](/talks/) page for conference papers and invited lectures since 1979.

<!-- Recently published: publication items from _news/ with a year label (forthcoming and in-press items are left out) -->

<h2>Recently published</h2>

{% assign recent = site.news | where: "kind", "publication" | sort: "date" | reverse %}
<ul class="cv-list">
{% for item in recent %}{% unless item.year_label == "Forthcoming" or item.year_label == "In press" %}
<li class="cv-entry"><div class="cv-label">{{ item.year_label }}</div><div><div class="cv-citation">{{ item.content | remove: "<p>" | remove: "</p>" }}</div>{% if item.pdf or item.links %}<div class="cv-links">{% if item.pdf %}<a href="{{ item.pdf | relative_url }}" target="_blank" rel="noopener">PDF</a>{% endif %}{% for link in item.links %}<a href="{{ link.url }}" target="_blank" rel="noopener">{{ link.label }}</a>{% endfor %}</div>{% endif %}</div></li>
{% endunless %}{% endfor %}
</ul>

Forthcoming work and recent talks are listed under [news](/news/).

<script src="{{ '/assets/js/photo-strip.js' | relative_url | bust_file_cache }}"></script>
