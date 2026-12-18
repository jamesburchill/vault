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

On Monday I promise to send you a proposal by Friday. Friday afternoon rolls around and you check your inbox.

Still no proposal.

If I were automating your email, I'd probably start by deciding what to do when a message arrives. In this case, the email that deserves your attention is the one that didn't.

You remembered my commitment. Would your software?

## Where does the next piece of work come from?

I started this series by [questioning why we give AI agents job descriptions](/content/2026/12/dont-copy-the-form-understand-the-principle/). I then explored [letting the work determine the structure of the organization](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/).

That still left me with the job of deciding what everyone should be working on.

In [Business as Code](/content/2026/12/business-as-code/), I described how I could write down some of the decisions I make as a business owner in a form that software could use.

It occurred to me that every time I specify what I expect to happen, I'm also giving the business a way to discover work for itself.

## About that first receipt

In the last article, I used a Bookkeeper Bound simulation to explore why customers might be leaving. One question I wanted answered was whether they'd ever seen their first receipt appear in their spreadsheet.

Why wait until they cancel to ask?

Let's run a little thought experiment. The times and figures here are illustrative.

Suppose Bookkeeper Bound accepts a receipt at 9:02 on Monday morning. I've decided that, within ten minutes, the customer should be able to open their spreadsheet, see the expense and follow a link back to the original receipt.

At 9:12, Bookkeeper Bound still has no confirmation that the entry was added.

That's what I mean by **drift** in this example. What's happening has diverged far enough from what I expected to warrant a closer look.

The obvious thing to do is try again. If the expense is already there, we've just entered it twice.

## How do you know it's missing?

Suppose the spreadsheet accepted the entry at 9:03, but the connection dropped before Bookkeeper Bound received confirmation. The customer can see the expense. All my software knows is that it's still waiting for an answer.

I'd want Synthetic Enterprise Architecture (SEA) to check before doing anything that could change the customer's records.

Now consider three possible results of checking the spreadsheet using the receipt's unique reference.

| What SEA can establish | What I'd want it to do |
|---|---|
| The entry exists and the source link works. | Record the missing confirmation and leave the expense alone. |
| The entry is absent and the original attempt has definitively failed. | Retry once if authorized, using the same reference, then verify the result. |
| The spreadsheet can't be reached. | Keep the outcome open, schedule a bounded recheck and escalate if it remains unresolved. |

The third row is easy to overlook.

**"I couldn't find it" and "I couldn't look" are two very different answers.**

## One receipt or forty-seven?

At 9:13, suppose SEA discovers another 46 overdue receipts. All 47 went through the same spreadsheet connection.

We have 47 promises to keep and possibly one problem to investigate.

I'd start by looking at what those transactions have in common. If the evidence points to more than one cause, we can divide the work accordingly. That's a practical example of letting the work determine how we organize ourselves.

At 9:25, the connection comes back up. A test receipt goes through perfectly. The dashboard turns green.

That tells me we can process a new receipt. I'd still like to see what happened to the original 47.

## When does the work end?

If 46 expenses are accounted for and one is still missing, the service may be healthy again, but somebody's books are still wrong.

That last receipt needs an owner, a next action and a time by which someone will check again. Otherwise, all I've managed to do is automate the process of forgetting about it.

This is where drift detection fits into the business I'm designing.

For each commitment worth monitoring, I want to record what I expect, when I expect it, what evidence would satisfy me and how far the system can go to put things right.

Then I want it to go back and check.

Which brings me back to that proposal I promised you on Monday.

By Friday afternoon, your AI assistant might have checked your inbox, looked for a revised delivery date and drafted a polite reminder.

I'd be happy for it to draft the reminder. Before it sends me an email on your behalf, there's one more question.

**Who gave it permission to do that?**

---

[Previous — Part 3. Business as Code](/content/2026/12/business-as-code/)

[Next — Part 5. Who Gives an Autonomous Business Permission?](/content/2026/12/who-gives-an-autonomous-business-permission/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
