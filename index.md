---
title: The Vault | Field Notes by James Burchill
description: Field notes from building intelligent business systems. James Burchill shares what he learns helping founders whose businesses have outgrown the way they work.
featured_image: /assets/vault-social-2026-11-17.png
featured_image_alt: "The Vault by James Burchill. Essays and field notes."
permalink: /
---

<div class="home-masthead">
  <img src="/assets/theVault.png" alt="The Vault" width="400" height="150">
</div>

# Field Notes from Building Intelligent Business Systems

<div class="button-row">
  {% if subscription.url %}<a class="md-button md-button--primary" href="{{ subscription.url }}">Get Vault updates by email</a>
  <a class="md-button" href="/field-notes/">Read the field notes</a>
  {% else %}<a class="md-button md-button--primary" href="/field-notes/">Read the field notes</a>
  <a class="md-button" href="/reading-paths/">Start with a question</a>{% endif %}
</div>

I’m [James Burchill](https://jamesburchill.com/). I build intelligent business systems for founders whose businesses have outgrown the way they work.

Over four decades, I’ve built companies, led engineering teams, written software and taught people how to put technology to work.

The Vault is my working notebook. This is where I write about the decisions I’ve had to make, what surprised me and what I’d do differently next time.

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

[Explore the project notes](/projects/) to see which decisions I tested, which I simulated and what remains an open question.

## Working with me

I take on selected consulting, systems architecture and implementation projects through [James Media Group](https://jamesmediagroup.ca/services/).

Tell me a little about your business, what you’re trying to accomplish and what’s getting in the way. I personally review each enquiry and will invite you to a conversation if I think I can help.

[Tell me about your project →](https://jamesmediagroup.ca/services/#contact)

{% include "follow.njk" %}
