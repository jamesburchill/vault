---
title: "Building My First Programmable Business"
date: 2026-12-12
slug: building-my-first-programmable-business
summary: "James Burchill explains what a simulated reminder check and a customer churn experiment can show, and what it would take to trust a business with his Tuesday off."
topics:
  - synthetic-enterprise
  - business-as-code
  - first-principles
status: published
original_url: ""
featured_image: "/assets/2026/12/building-my-first-programmable-business.webp"
canonical_url: ""
---

# Building My First Programmable Business

![A mechanical bird spreads its wings on a workbench beside a loose gear and tools.](/assets/2026/12/building-my-first-programmable-business.webp)

*Part 10 of the Synthetic Enterprise Architecture series*

“Move my Tuesday reminder to nine.”

That's a rather modest opening for an article entitled *Building My First Programmable Business*.

I could have gone with a photograph of a yacht and a paragraph about earning money in my sleep. Unfortunately, I'd still have to explain what happened to the reminder.

So let's start there.

Which Tuesday? Nine in the morning or nine at night? Nine where? And what happened to the reminder I had scheduled for Friday?

If I can't tell you with some confidence what the business did with that sentence, I'm going to have a difficult time convincing you to let it look after anything more important.

## The part I can show you

I've been developing an idea I call [The Programmable Business](https://theprogrammablebusiness.com/). Synthetic Enterprise Architecture, or SEA, is the name I've given the work I'm doing to put the idea into practice.

I've used two different examples in this series. It's worth being very clear about what each one tells us.

RememberThis.Email is my first engineering pilot. The question I wanted to explore was whether a change to a reminder could be checked independently.

Imagine we've already established that you mean 9 a.m. next Tuesday in Toronto. You get a reassuring reply confirming exactly that.

Wonderful. What time did we actually store?

In a simulation, we deliberately supplied an incorrect time. The independent check caught the discrepancy. Once the time was corrected, the check passed and the alert closed. We also checked that the other reminder stayed put.

I'm pleased with that result. If you ask me whether the email arrived in your inbox at nine, I'll need different evidence.

You can see why I started small.

## The part you can play with

Open [the Bookkeeper Bound example](https://theprogrammablebusiness.com/#bookkeeper-bound) and move the slider to two. Then move it to three.

Keep an eye on the revenue.

In this illustration, we start the month with a hundred customers. Every customer who leaves is replaced. The price is made up for the exercise, as are the customer numbers.

At two departures, the proposed experiment concerns how we explain the service to prospective customers. At three, I'd like to find out what happened to the people we already had.

Did they ever see their first receipt appear in the spreadsheet?

I have absolutely no idea. That's why it's a question.

What you're watching is a decision I made in advance about when I'd want to investigate. You can disagree with the figure, move the slider back and forth and see precisely where my decision takes effect.

I'd much rather have that argument with you now than have it after we've spent a month attracting customers to a service they're having trouble using.

## What would convince me?

I'd like to take a particular Tuesday off.

On Wednesday, I'd sit down with my coffee and pick one customer at random. Preferably someone for whom something went wrong.

I'd want to be able to follow the story from the customer's original request through to the point where we could both agree the matter was settled.

If the business had to ask me for help, what did it need me to decide? How long did the customer wait while I was out? Could I reasonably have made that decision on Monday?

And if everything appeared to go swimmingly, I'd be inclined to ask the customer.

There's a world of difference between an empty inbox and a satisfied customer. For all I know, she's been trying to reach me by phone.

I'd want to repeat the exercise often enough to include some thoroughly inconvenient days. I'd want to know what it cost, who else had to put in extra time and whether the business was still worth owning afterwards.

I haven't established all of that. A successful check and a working illustration give me somewhere to start.

## Back to the bird

I opened [the first essay](/content/2026/12/dont-copy-the-form-understand-the-principle/) with a flying machine.

I've spent the intervening nine essays wondering how much of the organization chart, the meeting schedule and the job description we'd invent all over again if we started with the job the customer wanted done.

I keep coming back to the same little test.

If you asked me to remind you at nine on Tuesday, you probably wouldn't care how many people I employed, which software I used or where I happened to be that morning.

At nine, you'd like your reminder.

And I'd like to be out for breakfast.

---

[Previous — Part 9. The One-Person Holding Company](/content/2026/12/the-one-person-holding-company/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
