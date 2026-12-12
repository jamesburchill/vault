---
title: The Vault | Field Notes by James Burchill
description: Field notes from building intelligent business systems. James Burchill explores software, automation and the decisions people still need to make.
featured_image: /assets/vault-social-2026-11-17.png
featured_image_alt: "The Vault by James Burchill. Essays and field notes."
permalink: /
---

<div class="home-masthead">
  <img src="/assets/theVault.png" alt="The Vault" width="400" height="150">
</div>

# Field Notes from Building Intelligent Business Systems

<div class="button-row">
  {% if subscription.url %}<a class="md-button md-button--primary" href="{{ subscription.url }}">Sign up for Vault updates by email</a>
  <a class="md-button" href="/field-notes/">Read the field notes</a>
  {% else %}<a class="md-button md-button--primary" href="/field-notes/">Read the field notes</a>
  <a class="md-button" href="/reading-paths/">Start with a question</a>{% endif %}
</div>

I’m [James Burchill](https://jamesburchill.com/), a systems architect, entrepreneur and author. I build software and run businesses. This is where I write about the decisions I had to make, what surprised me and what I’d do differently next time.

## What I’m Exploring Now

- [Could I take Tuesday off?](/content/2026/12/building-my-first-programmable-business/) Which decisions could the business make while I’m out for breakfast?
- [How do you spot something that didn’t happen?](/content/2026/12/drift-as-a-trigger-for-action/) A customer sent a receipt ten minutes ago. Where’s the spreadsheet entry?
- [How much authority should an AI assistant have?](/content/2026/12/who-gives-an-autonomous-business-permission/) A $20 credit is a surprisingly good place to start.

## Latest Writing

{% for item in collections.vaultContent.slice(0, 3) %}
- [{{ item.data.title }}]({{ item.url }})<br>
  <small>{{ (item.data | formatFor).name }} · {{ item.data.date | readableDate }}</small><br>
  {{ item.data | summary }}
{% endfor %}

[Browse all writing by date or format](/content/)

## Explore by Subject

<nav class="browse-links" aria-label="Subjects">{% for subject in subjects %}<a href="/subjects/{{ subject.id }}/">{{ subject.title }}</a>{% endfor %}</nav>

## Featured Collections

- [The Programmable Business](https://theprogrammablebusiness.com/#essays) — Ten essays about taking the decisions in an owner’s head and writing them down precisely enough to run a business.
- [Because Drift Happens](https://becausedrifthappens.com/) — How small exceptions become the way things work. [Governing Intelligent Systems](/governing-intelligent-systems/) takes the idea into software.
- [Inside the Architecture](/content/2026/07/why-deployment-should-be-boring/) — Seven engineering decisions and what they mean for the people who depend on them.

## From the Workbench

[RememberThis.Email](/projects/#rememberthis) and [Bookkeeper Bound](/projects/#bookkeeper-bound) both start with a forwarded email. One gives you a reminder. The other gives you a spreadsheet entry.

[Driftinel](/projects/#driftinel) and [Telemetry Sentinel](/projects/#telemetry) tackle a different problem. How soon would you know if a promise went unfulfilled or a device stopped reporting?

[Explore the projects and the writing behind them](/projects/)

## Work With Me

If your business has outgrown its systems, [see how I can help through James Media Group](https://jamesmediagroup.ca/services/).

{% include "follow.njk" %}
