---
title: "The Programmable Business Lab -- Field Notes 002: Progressive AI Sovereignty"
date: 2026-12-20
slug: programmable-business-lab-field-notes-002-progressive-ai-sovereignty
summary: "If Bert loses access to his AI provider, can he still spot a late delivery? I want to find out which decisions a business can bring in-house and what it costs to get them right."
topics: ["programmable-business", "ai-sovereignty", "local-ai", "ai-agents", "drift"]
projects: ["programmable-business"]
format: experiment
status: published
original_url: ""
featured_image: "/assets/2026/12/programmable-business-lab-field-notes-002-progressive-ai-sovereignty.webp"
featured_image_alt: "Bert’s miniature coffee roastery is lit up on a local computer beside an unplugged network cable."
canonical_url: ""
---

# The Programmable Business Lab -- Field Notes 002: Progressive AI Sovereignty

![Bert’s miniature coffee roastery is lit up on a local computer beside an unplugged network cable.](/assets/2026/12/programmable-business-lab-field-notes-002-progressive-ai-sovereignty.webp)

Suppose I unplug Bert's AI at four o'clock on Wednesday afternoon.

At five, someone's supposed to tell him if his 10,000 coffee bags haven't arrived.

Does he still get the message?

I'd be a little embarrassed if I had to explain to Bert that the reason he ran out of bags was that I couldn't get hold of a very expensive computer in another country to ask it what time it was.

## How much of this job requires intelligence?

In [Field Notes 001](/content/2026/12/programmable-business-lab-field-notes-001-building-a-synthetic-economy/) I introduced Bert, who runs a fictional coffee company, and Ernie and Oscar, who'd both like to sell him packaging.

Let's say Ernie got the order. He promised delivery by five and his truck left on time. It's now five past five and there's no record of the delivery.

I can write a few lines of code to spot that.

What I can't tell you from those facts is where the bags are. They could be halfway across town. They could also be on Bert's loading dock while the fellow who signed for them is in the loo.

There's quite a difference between asking someone to check the loading dock and ordering another 10,000 bags.

Now suppose Ernie sends Bert an email.

> We dropped the first 400 at your back door this morning. The balance will be with you first thing tomorrow, as discussed with your chap.

Which chap? Did he agree to the change? Could he? And how long will 400 bags keep Bert going?

At 400 bags a day, I think we can dispense with the AI for that last question.

It's the way the whole job gets handed to the AI in the first place that interests me.

## What did I buy the second time?

A [post by Deepak Jose](https://www.instagram.com/p/DhDSP2RGGyT/) got me thinking about this. He described saving examples of work done by a large AI model, teaching a smaller one to do the job and testing it on examples it hadn't seen.

My first thought was to try the smaller model before teaching it anything. It might already know how to do the job.

My second thought had more to do with running a business.

If I pay someone to work out how to handle a particularly awkward delivery, I'd like the next person who encounters the same problem to have the benefit of what we learned.

Do I get that benefit when I pay for AI?

I can keep a copy of the answer. Of considerably more interest to me is what happened when we acted on it. Did we find the bags? Who had agreed to the change? Which record would have saved us three phone calls?

**What does my business know how to do today that it had to pay someone else to do yesterday?**

That's the question behind what I'm calling *Progressive AI Sovereignty*.

By sovereignty I mean having a practical choice about where the work gets done, what information leaves the business and what happens if a supplier disappears. The progressive bit means I can acquire that choice one job at a time.

I'm quite happy to rent intelligence. I'd also like to keep the benefit of my experience.

## How I intend to test it

This is [Experiment 004 in The Programmable Business Lab](https://theprogrammablebusiness.com/#progressive-ai-sovereignty). I plan to run it straight after 001 because by then I'll have an order, a promised delivery and a truck I can make late.

I'll give Bert several versions of the same afternoon. In one, the truck is late. In another, the paperwork is late. In a third, someone has changed the delivery date without permission.

The lab will know what actually happened. Bert gets only the information available to him at the time. If the receipt turns up at six, he can't use it to make himself look clever at five.

I'll try four ways of handling each case.

1. Give the job to a cloud model wherever the business permits it.
2. Give the same job to an unmodified model running locally.
3. See how far I can get with ordinary software and the company's records.
4. Let the business choose a method for each part of the job, based on how well it has performed and what it costs. If none qualifies, ask for help.

The first pass will use scripted responses and simulated costs. I want to catch mistakes in the experiment before I spend money measuring anything. **We haven't established that a local model can do this work or that it will save a cent.**

When we get to live models, I'll let the alternatives work quietly in the background on copies of the same cases. They won't be able to contact Ernie, change the books or order so much as a single bag.

I'll set the pass marks in advance and keep some cases aside for a blind test. I'll score each answer against the evidence. The expensive model can be wrong too.

If a smaller model consistently mishandles a particular job, I can try giving it better instructions or access to the right records. If that still doesn't work, I may try LoRA, a way of training a small set of extra weights while leaving the original model unchanged. I'll use only examples we're entitled to use. Then it has to beat its untuned counterpart on fresh cases by enough to justify the expense.

And once something earns the job, I'll change the conditions and see how long it takes Bert to notice when it starts getting things wrong.

## The most expensive cheap answer

Suppose Bert saves $100 a month on AI and spends an extra ten minutes every working day checking its work.

Over 20 working days that's three hours and 20 minutes. At $30 an hour he's spent the entire saving.

I seem to recall having a similar discussion with Bert about the cost of collecting his own coffee bags.

So I'll count missed warnings, false alarms, requests for help and how much warning Bert gets. I'll add up the cost of the equipment, model calls, retries, training and people's time, then divide by the number of decisions we got right. I'll also count how often we needed an outside provider.

Those last two figures can move in opposite directions. Keeping a job in-house might cost more. An owner might happily pay the difference to keep a packing line running.

Which brings me back to the plug.

## Try this in your own business

Pick one job you've handed to AI. Imagine the service is unavailable until Monday.

What stops? Who finds out? How much of Friday afternoon will you spend reconstructing the instructions, finding the records and deciding what to do next?

If you've got the instructions, a set of worked examples and a way to check the answers, you've also got a fairly useful way of interviewing a replacement supplier.

That's worth something even if you stay with the one you've got.

You can [suggest a test in the public lab](https://github.com/jamesburchill/programmable-business-lab#suggest-a-test). I'd particularly like to hear about a job you'd gladly pay to keep in-house even if somebody else could do it cheaper.

As for Bert, I'll disconnect his cloud service at four and leave the clock running.

At five past five, I'd be quite pleased to get a message that says, "James, would you mind popping round the back and having a look?"
