---
title: "Business as Code"
date: 2026-12-11
slug: business-as-code
summary: "What would I have to write down for software to help run a business? I tried it with Bookkeeper Bound, three small files and two scenarios with identical revenue."
topics:
  - systems-architecture
  - business-as-code
  - synthetic-enterprise
  - drift-detection
status: published
original_url: ""
featured_image: "/assets/2026/12/business-as-code.webp"
canonical_url: ""
---

# Business as Code

![Three punched cards control a miniature brass machine that turns a paper receipt into a ledger.](/assets/2026/12/business-as-code.webp)

*Part 3 of the Synthetic Enterprise Architecture series*

If I gave you the source code for Bookkeeper Bound, you could work out what happens when someone emails a receipt.

Where would you look to find out how much I'm prepared to spend to acquire a customer? Or how many customers I'm prepared to lose in a month before I want someone to investigate?

You'd probably ask me. That's a problem if I'm trying to build a business that can operate while I'm away.

## What's still in my head?

I started this series [wondering why we were giving AI agents job descriptions](/content/2026/12/dont-copy-the-form-understand-the-principle/). That led me to ask whether [the structure of an organization could be a runtime decision](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/).

If the team and the way it works can change with each assignment, what does the business need to remember?

I decided to try writing a minimum viable specification for one of my own businesses.

## A shoebox full of receipts

Bookkeeper Bound is a product I'm developing for people who have every intention of keeping their expense records up to date.

You know the ones. They buy something in February, pop the receipt somewhere safe and spend a perfectly good Sunday the following April trying to remember where that was.

The idea is simple. Email your receipts and invoices to a private address. The details go into an online spreadsheet, along with links to the original documents. You can export the lot for your bookkeeper.

That's a reasonable description of the product. I could give it to a developer and we'd have plenty to talk about.

Now suppose I want my Synthetic Enterprise Architecture (SEA) to help me operate the business.

What else does it need to know?

## I ended up with three files

I put the rules that apply across James Media Group into `constitution.yaml`. Who can commit the company to an expense? Who can publish something on our behalf? What requires my approval?

In `business.yaml`, I described Bookkeeper Bound. Who it's for, what we're promising them, how we intend to make money and how I'll judge whether it's working.

The third file, `strategy.yaml`, describes what to try next, under what circumstances and when to stop.

I'd give SEA some latitude to revise the strategy. I'd reserve the right to change the company's rules and the promises we've made to our customers.

For example, if we miss our customer retention target, I want SEA to investigate. Lowering the target would certainly improve the report. I'd still like to know why the customers left.

**That's what I mean by Business as Code.** I want to express enough of my decisions as an owner that software can apply them, show me what it did and tell me when it's run out of authority.

## Same revenue. Different problem.

We put together a small working example using synthetic data. The price and targets are illustrative. These figures aren't Bookkeeper Bound's actual sales.

Suppose a subscription costs CAD $19.95 a month. I start the month with 100 paying customers and I'd like to keep monthly customer churn below 3%.

Here's how that last decision appears in the business file.

```yaml
objective:
  max_churn_exclusive_bps: 300
```

That's 300 basis points. The word `exclusive` matters. If three of those 100 customers leave, I want to know about it.

Here are two ways the month could play out.

| Monthly activity | Scenario A | Scenario B |
|---|---:|---:|
| Customers at the start | 100 | 100 |
| Customers who left | 5 | 2 |
| New customers | 5 | 2 |
| Customers at the end | 100 | 100 |
| Monthly recurring revenue | $1,995 | $1,995 |
| Customer churn | 5% | 2% |

If you'd sent me a report showing subscriber count and monthly recurring revenue, I'd have seen exactly the same thing in both cases.

Now imagine I'd been paying someone to bring in new customers. In the first scenario, they'd have brought me two and a half times as many as in the second.

I might even have congratulated them.

Meanwhile, five customers had walked out the back door.

In the first run, the software proposed reviewing what happens when a new customer submits their first receipt. In the second, it proposed testing how we explain receipt forwarding to prospective customers.

A few lines of Python and a rule I'd supplied were enough to make that distinction.

The example didn't establish why anyone left. For all I know, every one of those customers had been happily forwarding receipts for six months. I'd want to check that before spending a penny redesigning the first five minutes of their experience.

And there's the next piece of work. Find out whether the customers who left ever got as far as seeing their first receipt appear in the spreadsheet.

## Who gets to change what?

Imagine SEA follows that trail and discovers people are struggling to forward receipts from their phones.

Within the authority I've given it, SEA could draft clearer instructions, put together a test and tell me what evidence would justify changing the product.

Suppose it also suggests we offer to do our customers' bookkeeping.

That might be a good idea. It's also a different business. I'd want to make that decision myself.

## A useful test

Give someone your operating instructions and a month's worth of figures. Ask them what they'd do on Monday morning, what they're authorized to do and when they'd need to call you.

Every time you say, “Oh, I should probably have mentioned that,” you've found another piece of the business that's still running in your head.

---

[Previous — Part 2. What If Your Organizational Structure Was a Runtime Decision?](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/)

[Next — Part 4. Drift as a Trigger for Action](/content/2026/12/drift-as-a-trigger-for-action/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
