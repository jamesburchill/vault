---
title: "Who Gives an Autonomous Business Permission?"
date: 2026-12-12
slug: who-gives-an-autonomous-business-permission
summary: "A polite reminder, a $20 credit and 47 missing receipts expose a gap in the instructions we give an AI agent. Who can authorize it to act, and when does that permission expire?"
topics:
  - synthetic-enterprise
  - delegated-authority
  - ai-governance
  - because-drift-happens
status: published
original_url: ""
featured_image: "/assets/2026/12/who-gives-an-autonomous-business-permission.webp"
canonical_url: ""
---

# Who Gives an Autonomous Business Permission?

![A brass key sits in the lock of a mechanical mailer holding a sealed envelope.](/assets/2026/12/who-gives-an-autonomous-business-permission.webp)

*Part 5 of the Synthetic Enterprise Architecture series*

Your AI assistant drafts an email asking me when you can expect the proposal I promised you on Monday. You read it and say, “Looks good.”

Did you just authorize it to send me the email?

In [Drift as a Trigger for Action](/content/2026/12/drift-as-a-trigger-for-action/), I left you with that email sitting in your drafts folder. Let's give your assistant a little more latitude.

“Go ahead and send James a reminder if the proposal hasn't arrived by four.”

At 3:58 on Friday afternoon, I call you. We agree that Tuesday will be fine.

Two minutes later, I get your email asking where the proposal is.

## What changed in those two minutes?

You and I both knew about Tuesday. Your assistant was still working with Friday's deadline. It could produce a complete record of the instructions you gave it and show you exactly how it followed them.

I think that's an important distinction for anyone designing a business around AI. You can have an accurate record of a decision that's no longer valid.

I'd like to be able to change the due date on my phone while we're talking. That one change should take care of the reminder as well. I have very little interest in maintaining a second calendar of things I've given a machine permission to do.

In the business I'm designing, the software would check the commitment again just before sending. If the date has changed, the original instruction expires.

Whether it can send a reminder on Tuesday depends on what you authorized. “Follow up on overdue proposals” and “Send James an email on Friday” give your assistant different responsibilities.

## How much is a $20 decision worth?

Let's go back to the 47 receipts we were investigating in the last article.

Suppose, in the Bookkeeper Bound simulation, I give the software permission to issue a $20 credit to a customer inconvenienced by a service interruption.

How much money have I just authorized it to spend?

If you said $940, you've assumed each receipt belongs to a different customer.

What if one bookkeeper forwarded all 47?

For that matter, what if the bookkeeper looks after six companies and only three of them pay me directly?

I gave you a dollar amount and left you to figure out what I meant by a customer. I've done exactly the same thing to the software.

Here's a version I'd be more comfortable trying in a simulation.

> For this interruption, issue one $20 credit per affected paying account once we've verified the delay. Allow up to $200 in total. If the proposed credits exceed $200, bring me the whole list before issuing any of them.

Suppose eleven customers qualify. If I let the software issue credits until it reaches $200, the customer who happens to be last on the list gets nothing.

**I've just allowed the order in which a computer processes a list to determine my customer service policy.**

I'd like to make that decision myself.

## Can the business change its mind?

When I started this series, I [questioned the wisdom of giving AI agents job descriptions](/content/2026/12/dont-copy-the-form-understand-the-principle/). Then I wondered whether [the business could organize itself around the work](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/).

If the team investigating the receipts comes together on Friday and disbands on Saturday, who decides whether the credits can still be issued?

That's one reason I want the owner's instructions to stay with the business, as I described in [Business as Code](/content/2026/12/business-as-code/).

I'd give Synthetic Enterprise Architecture (SEA) the flexibility to group receipts by account, check for previous credits and verify the total. It could even point out that increasing the limit to $220 would resolve all eleven cases.

I'd still have to approve the increase.

The part I'd like to see demonstrated is what happens when I withdraw permission halfway through the job. Show me which credits went through, which are still pending and which, if any, we're unsure about. Check the uncertain ones against the billing records before anybody tries again.

Here's the question I'd want the person responsible for the business to be able to answer six months later.

“Who gave the system permission to issue this particular credit?”

If it was me, show me the instruction I approved, the account it applied to and the evidence that the instruction was still in force when the money moved.

## What does it cost to ask me?

I could insist on approving every credit. That's easy enough to arrange.

But one of my reasons for developing [The Programmable Business](https://theprogrammablebusiness.com/) was to be able to take Tuesday off. If I spend the morning approving $20 credits on my phone, I've simply changed where I work.

**How much should I be willing to spend to get my Tuesday back?**

---

[Previous — Part 4. Drift as a Trigger for Action](/content/2026/12/drift-as-a-trigger-for-action/)

[Next — Part 6. The Economics of a Synthetic Enterprise](/content/2026/12/the-economics-of-a-synthetic-enterprise/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
