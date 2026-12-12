---
title: "Drift as a Trigger for Action"
date: 2026-12-11
slug: drift-as-a-trigger-for-action
summary: "A customer forwards a receipt. Ten minutes later, there's still no confirmation it reached the spreadsheet. What should an AI-run business do next, and how would it know when to stop?"
topics:
  - drift-detection
  - synthetic-enterprise
  - systems-architecture
  - ai-governance
status: published
original_url: ""
featured_image: "/assets/2026/12/drift-as-a-trigger-for-action.webp"
canonical_url: ""
---

# Drift as a Trigger for Action

![A brass chart recorder lights up as two ink traces begin to diverge.](/assets/2026/12/drift-as-a-trigger-for-action.webp)

*Part 4 of the Synthetic Enterprise Architecture series*

If I tell you on Monday that I'll send you a proposal by Friday, when do you start wondering where the hell it is?

Probably sometime Friday afternoon.

Now, what happened in your inbox at that precise moment to make you think of me?

Absolutely nothing.

You remembered a commitment I'd made, glanced at the clock and realized you were still waiting.

I find that rather interesting because, if I were automating your inbox, one of the first things I'd probably do is set up a rule to trigger a workflow when an email arrives.

In this particular instance, the email that deserves your attention is the one that didn't.

## Where does the next piece of work come from?

I started this series by [questioning why we give AI agents job descriptions](/content/2026/12/dont-copy-the-form-understand-the-principle/). I then explored [letting the work determine the structure of the organization](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/).

That still left me with the job of deciding what everyone should be working on.

In [Business as Code](/content/2026/12/business-as-code/), I described how I could write down some of the decisions I make as a business owner in a form that software could use.

It occurred to me that every time I specify what I expect to happen, I'm also giving the business a way to discover work for itself.

## About that first receipt

In the last article, I used Bookkeeper Bound to explore why customers might be leaving. One question I wanted answered was whether they'd ever seen their first receipt appear in their spreadsheet.

Why wait until they cancel to ask?

Let's run a little thought experiment. The times and figures here are illustrative.

Suppose Bookkeeper Bound accepts a receipt at 9:02 on Monday morning. I've decided that, within ten minutes, the customer should be able to open their spreadsheet, see the expense and follow a link back to the original receipt.

At 9:12, Bookkeeper Bound still has no confirmation that the entry was added.

That's what I mean by **drift** in this example. What's happening has diverged far enough from what I expected to warrant a closer look.

So, what should my Synthetic Enterprise Architecture (SEA) do about it?

Well, if I'd simply told it to make sure every receipt ended up in the spreadsheet, it might have another go at adding the expense.

Which could be a bloody nuisance if the expense was already there.

## How do you know it's missing?

Suppose the spreadsheet accepted the entry at 9:03, but the connection dropped before Bookkeeper Bound received confirmation.

From the customer's perspective, everything worked beautifully.

From my end, I've got an outstanding receipt and a piece of software keen to have another crack at it.

Now consider three possible results of checking the spreadsheet using the receipt's unique reference.

| What SEA can establish | What I'd want it to do |
|---|---|
| The entry exists and the source link works. | Record the missing confirmation and leave the expense alone. |
| The entry is absent and the original attempt has definitively failed. | Retry once if authorized, using the same reference, then verify the result. |
| The spreadsheet can't be reached. | Keep the outcome open, schedule a bounded recheck and escalate if it remains unresolved. |

The bit I particularly care about is the third row.

**"I couldn't find it" and "I couldn't look" are two very different answers.**

I'd like my business to know the difference.

## One receipt or forty-seven?

At 9:13, suppose SEA discovers another 46 overdue receipts. They belong to different customers, and every one of them went through the same spreadsheet connection.

How many jobs have we got?

I'd argue we've got 47 promises to keep and, quite possibly, one problem to investigate.

I'd like SEA to open one investigation, associate all 47 receipts with it and check what those transactions have in common. If the evidence points elsewhere, it can split the investigation.

Now we have a practical reason to let the organizational structure emerge at runtime. The work required to reconcile one missing confirmation is quite different from the work required to investigate a service interruption affecting dozens of customers.

Here's where it gets interesting.

At 9:25, the connection comes back up. A test receipt goes through perfectly. The dashboard turns green.

Are we done?

I'd like to see what happened to the original 47 receipts.

## When does the work end?

If 46 expenses are accounted for and one is still missing, the service may be healthy again, but somebody's books are still wrong.

That last receipt needs an owner, a next action and a time by which someone will check again. Otherwise, all I've managed to do is automate the process of forgetting about it.

This is where drift detection fits into the business I'm designing.

For each commitment worth monitoring, I want to record what I expect, when I expect it, what evidence would satisfy me and how far the system can go to put things right.

Then I want it to go back and check.

Which brings me back to that proposal I promised you on Monday.

By Friday afternoon, your AI assistant might have checked your inbox, looked for a revised delivery date and drafted a polite reminder.

I'd be quite happy for it to do all three.

Whether you're happy for it to send me the email is another matter entirely.

**Who gave it permission to do that?**

---

[Previous — Part 3. Business as Code](/content/2026/12/business-as-code/)

[Next — Part 5. Who Gives an Autonomous Business Permission?](/content/2026/12/who-gives-an-autonomous-business-permission/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
