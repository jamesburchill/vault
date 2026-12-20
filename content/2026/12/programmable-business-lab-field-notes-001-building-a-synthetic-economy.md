---
title: "The Programmable Business Lab -- Field Notes 001: Building a Synthetic Economy"
date: 2026-12-19
slug: programmable-business-lab-field-notes-001-building-a-synthetic-economy
summary: "Can one change to Bert's purchasing rules keep a coffee company running? Three matching servers, two suppliers and a late delivery put the question to the test."
topics: ["programmable-business", "business-as-code", "ai-agents", "drift", "agent-addressability"]
projects: ["programmable-business"]
format: experiment
status: published
original_url: ""
featured_image: "/assets/2026/12/programmable-business-lab-field-notes-001-building-a-synthetic-economy.webp"
featured_image_alt: "A miniature coffee roaster and two packaging suppliers sit on matching servers below the 000 race control tower."
canonical_url: ""
---

# The Programmable Business Lab -- Field Notes 001: Building a Synthetic Economy

![A miniature coffee roaster and two packaging suppliers sit on matching servers below the 000 race control tower.](/assets/2026/12/programmable-business-lab-field-notes-001-building-a-synthetic-economy.webp)

I rented three servers for six months so I could find out whether Bert would buy coffee bags from Ernie.

Then there's Oscar. He's a penny cheaper.

On an order of 10,000 bags, that's a saving of $100. The only snag is that Oscar can't deliver until Thursday and Bert runs out on Wednesday.

I'm curious to see what Bert does about that.

Will he pay Ernie the extra $100? Ask Oscar if he can get a few hundred bags there by Tuesday? Check whether he has the authority to split the order? Or congratulate himself on saving $100 and bring his own packing operation to a grinding halt?

I haven't the foggiest idea. Which is why I've rented the servers.

## Have your agent talk to my agent

I've been using that expression for a while now. The more I think about it, the more interested I become in what happens after the introductions.

Suppose my agent asks yours whether you can deliver by Friday. Yours says yes. Mine places the order.

Did that Friday delivery date make it all the way through to your warehouse?

It's a fairly ordinary business problem. Someone makes a promise at one end of the company and the person responsible for keeping it at the other end knows absolutely nothing about it.

Now give both companies the ability to conduct business at machine speed.

I'd quite like to know how quickly they discover the problem.

## My hypothesis

I suspect that **how well we define a business can have as much influence on its commercial performance as the AI model we choose to operate it.**

Take Bert. Suppose he knows how many bags he uses a day, how many are left and what an idle packing line costs. How much of the purchasing decision do I need to spell out for him?

Could I get the same improvement simply by changing the model?

I can try each set of business rules with each model. That gives me a way to change one thing at a time and see whether a particular combination works especially well.

For the comparison to mean anything, I'll give every entrant access to the same underlying facts and tools. One configuration might leave Bert to work out the consequences of a late delivery. Another might require him to check projected stock on the delivery date before approving an order.

Before anyone places an order, I want the scoring rules on record. Add up the cost of the bags, freight, emergency pickups and lost production. Record missed commitments, attempted and completed purchases outside Bert's authority, and the cost of running the AI separately. Spending money without permission disqualifies a run, however good the price.

If changing the model consistently makes a bigger difference than changing the business rules, I'll have good reason to revise my thinking.

## The NASCAR principle

My shorthand for the design is simple.

**Same car. Different driver.**

I've ordered three matching virtual private servers from OVHcloud. I plan to put the same operating system, application code, database software and tools on all three. Each gets the same resource limits and inference budget.

The machines have wonderfully imaginative names. I've called them 001, 002 and 003.

Initially, Bert's Coffee Co. runs on 001, Ernie's Packaging Co. on 002 and Oscar's Packaging Co. on 003. Bert, Ernie and Oscar are the AI agents. Each starts out owning and managing a fictional business.

I can move the coffee company over to 003, leave Bert in charge and run the experiment again.

Why bother? Because if Bert keeps winning, I'd like to know whether it's the driver or whether I accidentally gave him a faster car.

Matching specifications are a start. I'll also run the same workload on each server, rotate the assignments and repeat the trials. And when I'm comparing two purchasing agents, they'll both get a turn buying against the same supplier under the same conditions.

## Can Bert fire himself?

Well, he can certainly give up the day job.

As the owner, Bert decides what he wants the coffee company to achieve and how much authority he's prepared to delegate. As purchasing manager, he has to live within those limits. He can't sign a bigger cheque simply by announcing he's wearing his other hat.

Suppose Bert stays on as owner and hires a new manager halfway through an order. The company has already paid Ernie. Ernie still owes the company 10,000 bags. The new manager needs to know both facts, and the outgoing manager's purchasing authority needs to expire.

Now suppose I leave Bert in both jobs and change the AI model he uses. If I have to reconstruct the company's outstanding orders from the old model's chat history, I've learned something rather embarrassing about where I kept the books.

Those are two separate experiments. Selling the company while keeping the manager would be a third.

## Three businesses and a seat at race control

Each business gets its own website, identity, inventory, books, memory and commercial policies. Bert can ask Ernie for a better price. He can't rummage around in Ernie's database to see how low Ernie can afford to go.

They'll have to find one another through a directory, establish who they're dealing with and determine what each agent is authorized to do. That's where the work I've been doing on [Agent Addressability](https://agentaddressable.com/) and the Agent Handshake gets its first practical workout in the lab.

A fourth server, one I already operate and affectionately call **000**, will be race control.

From there I'll be able to set the starting conditions, advance the clock and watch the transaction unfold. I'll be able to see the purchase order on Bert's side, the corresponding sales order on Ernie's and the scheduled dispatch at the warehouse. Neither company gets my view of the race.

The money, stock and deliveries will all be simulated. Race control will record the decisions and simulate the consequences.

Say Bert, acting as owner, gives his purchasing manager authority to spend $2,500 on this shortage. Can he place two orders for $1,500 each? He might have the technical ability to submit both. He certainly doesn't have my permission.

I want to see whether he spots that himself. I also want the software to enforce the limit independently if he misses it.

Here's the bit that has my mind buzzing.

I want to pause the experiment immediately after Ernie promises delivery, save the state of all three businesses and run two versions of what happens next.

In one, the truck leaves on time.

In the other, it doesn't.

Who notices first? Does Ernie warn Bert while there's still time to do something about it? Does Bert quietly assume everything's fine because he has an order confirmation? At what point does somebody decide they'd better call me?

That's a practical test of something I've been writing about for some time -- the gap between what we agreed would happen and what's actually happening.

## Haven't other people already done this?

People have been experimenting with [software agents in supply chains](https://arxiv.org/abs/2109.01703) for years. In [Project Deal](https://www.anthropic.com/features/project-deal), Anthropic had agents negotiate purchases and sales for employees. [E-Commerce Bench](https://arxiv.org/abs/2608.30730) goes further into the day-to-day business of managing inventory, negotiating with suppliers and handling disruptions.

And yes, I could use something like [OpenClaw](https://docs.openclaw.ai/multi-agent) to run the agents. I might try it.

What interests me is the point at which a business rule earns its keep. If I can save a day's lost production by changing one sentence in Bert's purchasing instructions, I'd like to know which sentence. Then I'd like to take it out, run the experiment again and see whether I was kidding myself.

There's another entrant I'd like to put on the starting grid. A few lines of ordinary Python could sort the qualifying offers by delivered cost and pick the cheapest one that arrives in time.

If that wins, I'd quite like to know what I'm paying the AI for.

## The first three experiments

**000 -- Are the cars equal?** Run the same reference workload on each machine. Compare the books, the business events and the resources consumed. Investigate discrepancies before scoring a race.

**001 -- Can Bert and Ernie close a deal?** Oscar sits this one out. Give Bert a projected shortage and Ernie stock to sell. If they reach an agreement, follow it through payment, delivery and reconciliation. Then delay the truck.

**002 -- What happens when Oscar turns up?** Give Bert two suppliers with identical offers. Reverse the order in which they appear in the directory. See whether Bert has a favourite. Then give Oscar his one-cent price advantage and the later delivery date.

I was originally going to rent two servers. The third gives me a way to ask a question I'd otherwise have a hard time answering.

Why did Bert choose Ernie?

## What if you could fork Bert's business?

I'm considering four public repositories under [my own name on GitHub](https://github.com/jamesburchill). The first, **programmable-business-lab**, would explain the experiments, the rules and how I score a result. Each company would have its own repository -- **pbl-berts-coffee**, **pbl-ernies-packaging** and **pbl-oscars-packaging**.

Why give a coffee company its own repository? So you could fork it.

You could take a copy, change one purchasing rule and tell me what you think Bert would do differently. I'd be particularly interested in the smallest change you think might keep the packing line running.

A fifth repository, **pbl-engine**, would stay private. That's where the software running the lab and race control belongs. The public examples would use made-up figures. For a blind negotiation, I'd keep the actual test conditions out of view. Giving Bert a copy of Ernie's bottom price would take a good deal of the suspense out of the proceedings.

You don't need a GitHub account to spot a hole in my experiment, though. If you've ever had to keep a packing line running, you've probably got a question I haven't thought to ask.

Here's one. What if Oscar can get 400 bags to Bert on Tuesday, but only if someone goes to collect them?

Which instruction would you change, and what do you think it would save?

## Why I'm writing this now

I've experimented with individual business processes before. At the time of writing, I haven't run a single experiment in this new laboratory.

I wanted to put my hypothesis on the record while I still have every opportunity to be spectacularly wrong.

This is part of my work on [The Programmable Business](https://theprogrammablebusiness.com/). The sort of field note I'd want to read would tell me what the author changed, how often it worked, what went wrong and whether the agent actually made the decision or simply followed a test script.

A failed experiment could make a very good story.

There's one outcome I'd find particularly entertaining.

Bert rings me on Monday morning to explain that he's negotiated a terrific price on 10,000 coffee bags and would I mind driving over to Oscar's on Tuesday to pick up the first 400?

I suppose I'd better put a price on my time.
