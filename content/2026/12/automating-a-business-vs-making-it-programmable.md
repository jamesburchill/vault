---
title: "Automating a Business and Making a Business Programmable Are Two Very Different Things"
date: 2026-12-23
slug: automating-a-business-vs-making-it-programmable
summary: "A coffee shop can reorder cups automatically. What happens when the owner changes the purchasing rules halfway through an order?"
topics: ["programmable-business", "business-as-code", "automation", "delegated-authority", "agent-addressability"]
projects: ["programmable-business"]
status: published
original_url: ""
featured_image: "/assets/2026/12/automating-a-business-vs-making-it-programmable.webp"
featured_image_alt: "A conveyor carries takeaway coffee cups towards two delivery routes leading to different suppliers."
canonical_url: ""
---

# Automating a Business and Making a Business Programmable Are Two Very Different Things

![A conveyor carries takeaway coffee cups towards two delivery routes leading to different suppliers.](/assets/2026/12/automating-a-business-vs-making-it-programmable.webp)

Suppose you own three coffee shops and you've given each manager permission to spend up to $500 without calling you.

On Monday morning, all three managers order $400 worth of paper cups.

Did you just authorize a $1,200 purchase?

I'd be inclined to say yes. You might have a rather different opinion, particularly if you've only got $800 in the bank.

Now replace the three managers with AI agents.

How much time do you suppose you've got between the first purchase and the third to clarify what you meant by $500?

## Meanwhile, on Facebook

This morning I saw a post claiming that Anthropic had released a 37-minute guide to building AI agents that could automate an entire business.

Naturally, I was curious.

The [workshop](https://www.youtube.com/watch?v=19HDQ9HppOA) is about building an agent to investigate a software incident. It can go through logs, check what changed and track down the bit of code that likely caused the problem. As someone who's spent a good deal of his career in software development, I can appreciate the appeal.

Getting from there to running an entire company requires a little imagination.

Mind you, the headline did get me thinking. If I automated every single task in your company, would I have made your business programmable?

Possibly. I'd have a few questions first.

## Where do I change the $500?

We've been able to program a computer to reorder cups when stock falls below a certain level for decades. You could quite happily add a second supplier, compare prices and factor in delivery dates. You could do the whole thing without AI.

Now suppose you call your managers on Monday morning and say, "Until Friday, I want to approve anything that takes our combined spending on supplies over $500. We've got payroll on Thursday."

Where do you make that change in your business?

Perhaps you update a setting in your purchasing software. Does that cover the standing order for milk? What about the manager who buys cleaning supplies on the company credit card? And has anyone told the bookkeeper who orders the coffee filters?

There's a reasonable chance the only place all those activities come together is in your head.

**Automation lets me specify how a task gets done. Programmability lets me change how the business behaves by changing the rules it operates under.**

The two overlap. The interesting bit for me is whether I can change one business decision, see where it applies and test the consequences before I let it loose.

## I'd like to run Monday morning twice

The first time through, each shop has its own $500 limit. All three orders go through.

The second time, we apply the temporary rule. The first shop commits $400. That leaves $100 of purchasing authority for the other two shops combined. Their orders come to you for approval.

Incidentally, if all three agents check the same $500 balance before any of them records a purchase, you could still spend $1,200. The system has to reserve the money as part of approving the order. Writing a beautifully worded instruction for an AI agent won't do that for you.

Now for the bit I find more interesting.

The first shop has enough cups to last a fortnight. The third shop runs out at lunchtime.

Congratulations. We've complied with your purchasing policy and may have to close a coffee shop.

Would you have approved the first order if you'd known about the third shop? Could somebody put a couple of sleeves of cups in the van that's already going over there this morning?

That's a fairly ordinary decision for a business owner. Look at how much you knew about your business to make it.

## What happens when the supplier is programmable too?

In [The Programmable Business Lab](https://theprogrammablebusiness.com/#lab), I'm building a small synthetic economy to explore questions like these.

Bert runs a coffee roasting company. He buys bags from two competing packaging suppliers, Ernie and Oscar. Oscar is a penny cheaper per bag. On 10,000 bags, that's $100. Unfortunately, in our [first scenario](/content/2026/12/programmable-business-lab-field-notes-001-building-a-synthetic-economy/), Oscar can deliver on Thursday and Bert runs out on Wednesday.

Suppose Bert's agent asks Oscar's agent, "How many can you get to me by Tuesday?"

Oscar might have 500 bags sitting in his warehouse. Whether he can sell them to Bert is another matter. He may have promised them to somebody else.

That's where [agent addressability](https://agentaddressable.com/) comes in. Bert needs a way to find and talk to Oscar's agent. Then each business has to decide what its agent can promise, record the commitment and notice if circumstances change.

I'm using three matching servers so I can hold the infrastructure constant. I want to replay the same trading conditions, change one purchasing rule and measure what happens to cost, missed deliveries and the number of times Bert has to get involved.

I don't know yet which rule will produce the best result. I do know I'd like to find out before anyone buys 10,000 bags.

## A question for the business owner

Think about the last time somebody interrupted you to ask, "What do you want me to do about this?"

What did you know that they didn't? What were you prepared to trade off? How much authority would you have been comfortable giving them? And under what circumstances would you want them to call you anyway?

I'd start there.

You may discover that a perfectly good solution involves giving a manager access to the inventory at the other two shops and permission to move a box of cups.

I'd be quite happy with that.

After all, the poor sod standing at the counter just wants his coffee.

