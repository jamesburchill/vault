---
title: "Why I Open-Sourced All Three JMG Products"
date: 2026-12-19
slug: why-i-open-sourced-all-three-jmg-products
summary: "A dictation shortcut, three public GitHub repos and a delivery promised for Friday explain where I think the commercial value of software is going."
topics: ["programmable-business", "open-source", "software-development", "business-as-code"]
projects: ["programmable-business"]
status: published
original_url: ""
featured_image: "/assets/2026/12/why-i-open-sourced-all-three-jmg-products.webp"
featured_image_alt: "James Media Group's open-source announcement with a toggle switched on above Bookkeeper Bound, RememberThis.Email and Driftinel."
canonical_url: ""
---

# Why I Open-Sourced All Three JMG Products

![James Media Group's open-source announcement with a toggle switched on above Bookkeeper Bound, RememberThis.Email and Driftinel.](/assets/2026/12/why-i-open-sourced-all-three-jmg-products.webp)

Yesterday, I open-sourced all three of James Media Group's software products.

This morning, a fellow on LinkedIn explained why.

He was talking about dictation.

Clayton Creed had been paying for Wispr Flow. He'd put the cursor where he wanted some text, hold down a key and talk. Then he discovered he could switch on Quick Write in Claude and do much the same thing. He flipped the switch and, as he tells it, hasn't looked back.

Incidentally, I'm a paying Wispr Flow customer. I think it's an excellent product.

What caught my attention was Clayton's comment that Wispr probably did a whole lot more. He just wasn't using it for any of those things.

I've spent decades designing, developing and selling software. I can just imagine how much fun I'd have explaining to a departing customer all the wonderful things my software does that he doesn't need.

Clayton put it rather well.

> If your whole product is one button inside someone else's roadmap, you do not have a company. You have a head start.

## So what did I give away?

You can download and run self-hosted editions of all three products. I've released the code under the Apache 2.0 licence.

**[Bookkeeper Bound](https://github.com/jamesburchill/bookkeeper-bound-public)** reads receipts and invoices, including the ones you've photographed with your phone. You can check what it extracted against the original and export the approved expenses to Excel.

**[RememberThis.Email](https://github.com/jamesburchill/rememberthis-email-public)** reads a message, works out what you need to remember and when, and schedules the reminders. If the dates are ambiguous, it can ask for clarification.

**[Driftinel](https://github.com/jamesburchill/driftinel-public)** looks through correspondence for promises people have made, tracks changes and flags commitments that need attention. You can go back to the exact words that prompted the alert.

All three solve problems I think are worth solving. So why give away the code?

Well, there's a question I've been asking myself lately.

**If I were starting James Media Group today, how much of my time would I spend trying to persuade people to pay for another monthly subscription?**

Apparently, a good deal less than I thought.

## "We'll have it there by Friday"

Imagine you run a small manufacturing company. On Monday, one of your salespeople sends a customer an email promising delivery by Friday.

Driftinel picks up the commitment. Lovely.

It's now Wednesday afternoon. The order is sitting on the loading dock. The truck leaves at four.

Should anyone be worried?

That depends. Is the customer ten minutes down the road or a two-day drive away? Has the carrier confirmed the pickup? Does the customer need the shipment by Friday afternoon, or are they counting on it to start a production run at seven o'clock Friday morning?

And here's a little wrinkle. Your order management system considers the order fulfilled the moment it leaves your building.

Your customer has a slightly different opinion.

I could spend the next six months adding features to Driftinel. Or I could sit down with the people in sales, shipping and production and ask them to walk me through the last order that went sideways.

I'd start with one question.

**When was the last point at which somebody could have done something about it?**

If the answer is Wednesday at three, a perfectly accurate reminder on Friday morning is about as much use as a chocolate teapot.

## Where I'd spend the money

In this example, I'd want the system to compare the delivery promise with the carrier's schedule while there's still time to book another truck.

Perhaps the shipping manager can authorize an extra $150 in freight. Anything over that needs the owner's approval. If nobody responds within 20 minutes, somebody needs to pick up the phone. And before we tell the customer everything's sorted, I'd like confirmation that the carrier has actually accepted the booking.

Now we have something I could put a price on. I'd want to know how often this happens, what a missed delivery costs and how much we spend expediting orders that would have arrived on time anyway.

It's entirely possible that the best place to make the first change is the screen the salesperson uses on Monday, before anyone promises Friday delivery.

That's the bit of this business I find fascinating. You start out discussing a better reminder and end up changing how a company makes a promise.

## The Programmable Business

This is what I'm getting at when I talk about [The Programmable Business](https://theprogrammablebusiness.com).

I want to be able to describe what the business is trying to accomplish, what information it can draw on, who's authorized to do what and how we'll know it worked. Then I want the freedom to change any of the software involved.

Including mine.

Suppose the customer's existing email system gets very good at spotting commitments next month. Terrific. If it does the job better, I'd happily take Driftinel out of the equation. We still need to know what counts as delivery, when to intervene and who can spend the money.

Open-sourcing the three products gives people the opportunity to use them, pull them apart and decide for themselves whether they're useful. It also gives prospective clients a pretty good look at how I think and what I build.

Some people will download the software, get exactly what they need and never spend a penny with me. I'm quite comfortable with that.

The conversation I'd like to have starts with someone saying, "James, we knew on Wednesday that order was going to be late. How the hell did we manage to surprise the customer on Friday?"

My bet is that as software becomes a commodity, the most valuable thing I can do for that owner is figure out what needs to happen on Wednesday.

That's where I'm placing my chips.
