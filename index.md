---
title: The Vault | Field Notes by James Burchill
description: Field notes from building intelligent business systems. James Burchill shares what he learns helping founders whose businesses have outgrown the way they work.
featured_image: /assets/vault-social-2026-11-17.png
featured_image_alt: "The Vault by James Burchill. Essays and field notes."
permalink: /
---

# Field Notes from Building Intelligent Business Systems

I’m [James Burchill](https://jamesburchill.com/), and this is my working notebook from four decades of building software and running businesses.

<form class="search-form home-search" role="search" action="/search/" method="get">
  <div class="search-control">
    <input type="search" name="q" aria-label="Search the Vault" placeholder="Search the Vault…">
    <button type="submit">Search</button>
  </div>
</form>

## Browse by Subject

<nav class="browse-links home-subjects" aria-label="Subjects">{% for subject in subjects %}<a href="/subjects/{{ subject.id }}/">{{ subject.title }}</a>{% endfor %}</nav>

## Latest Writing

{% for item in collections.vaultContent.slice(0, 3) %}
- [{{ item.data.title }}]({{ item.url }})<br>
  <small>{{ (item.data | formatFor).name }} · {{ item.data.date | readableDate }}</small><br>
  {{ item.data | summary }}
{% endfor %}

[Browse all writing by date or format](/content/)

{% include "follow.njk" %}
