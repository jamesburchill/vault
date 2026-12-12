---
title: Writing
description: Essays, field notes and practical guides by James Burchill. Browse recent writing, subjects, reading paths and the chronological archive.
permalink: /content/
---

# Writing

Follow a [project](/projects/), explore a subject or jump to the [chronological archive](#archive).

{% if subscription.url %}<p><a class="md-button md-button--primary" href="{{ subscription.url }}">Sign up for Vault updates by email</a></p>{% endif %}

## Browse by Format

<nav class="browse-links" aria-label="Formats">{% for format in formats %}<a href="/{{ format.id }}/">{{ format.title }}</a>{% endfor %}</nav>

## Browse by Subject

{% for subject in subjects %}
- [{{ subject.title }}](/subjects/{{ subject.id }}/)
{% endfor %}

Prefer a few selected starting points? Follow the [curated reading paths](/reading-paths/), with introductions explaining where to begin. For a specific question, [search the Vault](/search/).

## Recent Writing

{% for item in collections.vaultContent.slice(0, 6) %}
- [{{ item.data.title or item.fileSlug }}]({{ item.url }}){% if item.data.date %} -- {{ item.data.date | readableDate }}{% endif %}{% if item.data | summary %}<br>
  {{ item.data | summary }}{% endif %}
{% else %}
No content has been published yet.
{% endfor %}

<h2 id="archive">Chronological Archive</h2>

<div class="archive-browser" data-archive-browser><div class="archive-years" aria-label="Years">{% for year in collections.vaultYears %}<button class="archive-year {% if loop.first %}is-current{% endif %}" type="button" data-archive-year="{{ year.year }}"><span>{{ year.title }}</span><small>{{ year.items.length }} item{% if year.items.length != 1 %}s{% endif %}</small></button>{% endfor %}</div><div class="archive-months" aria-label="Months by year">{% for year in collections.vaultYears %}<section class="archive-month-group {% if loop.first %}is-current{% endif %}" data-archive-panel="{{ year.year }}"{% if not loop.first %} hidden{% endif %}><h3><a href="{{ year.url }}">{{ year.title }}</a></h3><ol>{% for month in year.months %}<li><a href="{{ month.url }}">{{ month.title }}</a><span>{{ month.items.length }} item{% if month.items.length != 1 %}s{% endif %}</span></li>{% endfor %}</ol></section>{% endfor %}</div></div>

{% if not collections.vaultYears.length %}
No archives are available yet.
{% endif %}
