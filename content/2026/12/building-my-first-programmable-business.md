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

It sounds like a simple request. If you were standing beside me, I'd probably know which Tuesday you meant and whether you wanted the reminder at nine in the morning or nine at night.

Software needs enough information to make the same decision. It also needs to leave Friday's reminder alone.

That's where I decided to start.

## The part I can show you

I've been developing an idea I call [The Programmable Business](https://theprogrammablebusiness.com/). Synthetic Enterprise Architecture, or SEA, is the name I've given the work I'm doing to put the idea into practice.

I've used two different examples in this series. It's worth being very clear about what each one tells us.

I used RememberThis.Email for my first engineering pilot. The question I wanted to explore was whether a change to a reminder could be checked independently.

Imagine we've already established that you mean 9 a.m. next Tuesday in Toronto. You get a reassuring reply confirming exactly that.

The reply tells you what the software said it did. I'd like to check the time it actually stored.

In a simulation, we deliberately supplied an incorrect time. The independent check caught the discrepancy. Once the time was corrected, the check passed and the alert closed. We also checked that the other reminder stayed put.

That gives me evidence that we can detect a scheduling error in the simulation. To establish whether the email reached your inbox at nine, I'd need to check delivery separately.

## The part you can play with

Open [the Bookkeeper Bound example](https://theprogrammablebusiness.com/#bookkeeper-bound) and move the slider to two. Then move it to three.

In this simulation, we start the month with a hundred paying customers and replace every customer who leaves. The price and customer figures are illustrative. Monthly recurring revenue stays at $1,995.

At two departures, the software proposes testing how we explain receipt forwarding to prospective customers. At three, the recommendation changes. I'd like to investigate whether the customers who left ever saw their first receipt appear in the spreadsheet.

The slider tells you exactly when I'd start asking that question. It can't tell you why anyone left.

You may disagree with my choice of 3%. Good. We can discuss the business decision and see what changing it would do before we spend money acting on it.

## What would convince me?

I'd like to take a particular Tuesday off.

On Wednesday, I'd pick one of the cases where something went wrong and review it over coffee.

I'd want to be able to follow the story from the customer's original request through to the point where we could both agree the matter was settled.

If the business had to ask me for help, what did it need me to decide? How long did the customer wait while I was out? Could I reasonably have made that decision on Monday?

And if everything appeared to go swimmingly, I'd be inclined to ask the customer.

There's a world of difference between an empty inbox and a satisfied customer. For all I know, she's been trying to reach me by phone.

I'd want to repeat the exercise often enough to include some thoroughly inconvenient days. I'd want to know what it cost, who else had to put in extra time and whether the business was still worth owning afterwards.

I haven't established all of that. A successful check and a working illustration give me somewhere to start.

## Back to the bird

I opened [the first essay](/content/2026/12/dont-copy-the-form-understand-the-principle/) with a flying machine.

I've spent this series wondering how much of the organization chart, the meeting schedule and the job description we'd invent all over again if we started with the job the customer wanted done.

I keep coming back to the same little test.

If you asked me to remind you at nine on Tuesday, you probably wouldn't care how many people I employed, which software I used or where I happened to be that morning.

At nine, you'd like your reminder.

And I'd like to be out for breakfast.

---

[Previous — Part 9. The One-Person Holding Company](/content/2026/12/the-one-person-holding-company/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
