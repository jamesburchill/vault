---
title: Search
description: Search the full text of Vault articles and filter by subject, format or year.
permalink: /search/
---

# Search

Search inside articles or browse by subject, format or year. Not sure where to begin? Choose a [reading path](/reading-paths/).

<div class="search-panel" data-vault-search>
  <form class="search-form" role="search" data-search-form>
    <label for="vault-search-query">Search terms</label>
    <div class="search-control">
      <input id="vault-search-query" type="search" name="q" autocomplete="off" placeholder="Try field note, delegated authority, agents…" data-search-input>
      <button type="submit">Search</button>
    </div>
    <div class="search-filters">
      <label>Subject<select name="subject"><option value="">All subjects</option>{% for subject in subjects %}<option>{{ subject.title }}</option>{% endfor %}</select></label>
      <label>Format<select name="format"><option value="">All formats</option>{% for format in formats %}<option value="{{ format.name }}">{{ format.title }}</option>{% endfor %}</select></label>
      <label>Year<select name="year"><option value="">All years</option></select></label>
      <label>Sort by<select name="sort"><option value="">Relevance</option><option value="date">Newest first</option></select></label>
    </div>
    <button class="search-reset" type="reset">Clear search and filters</button>
  </form>
  <p class="search-status" role="status" data-search-status>Loading search index...</p>
  <ol class="search-results" data-search-results></ol>
  <button class="md-button" type="button" data-more hidden>Show more results</button>
</div>

<script src="/assets/search.js?v=2" defer></script>
