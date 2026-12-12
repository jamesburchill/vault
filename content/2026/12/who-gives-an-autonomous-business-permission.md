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

It's Friday afternoon. You're still waiting for the proposal I promised you on Monday.

Your AI assistant has drafted a perfectly reasonable email asking me when you can expect it.

You read it and say, “Looks good.”

Did you just authorize it to send me the email?

I'd suggest we settle that question before either of us goes home for the weekend.

In [Drift as a Trigger for Action](/content/2026/12/drift-as-a-trigger-for-action/), I left you with that email sitting in your drafts folder. Let's give your assistant a little more latitude.

“Go ahead and send James a reminder if the proposal hasn't arrived by four.”

At 3:58 I call you. We have a lovely chat. You agree to give me until Tuesday.

At four o'clock I get your email.

Well, that was a short extension.

## Who knew what at four o'clock?

You knew about Tuesday. I knew about Tuesday. The one party to this arrangement capable of sending several thousand emails an hour was still working on Friday.

Your assistant could show you the original instruction, the empty inbox and the exact time it sent the message. You'd have a lovely audit trail explaining how you managed to annoy me.

So what would I change?

For a start, I'd like to be able to open the commitment on my phone while we're talking and move it to Tuesday. That one change should take care of the reminder as well.

I have very little interest in maintaining a second calendar of things I've given a machine permission to do.

In the business I'm designing, that Friday instruction belongs to a particular version of a commitment. Change the due date and the old instruction expires. Just before sending, the software has to check that the commitment is still current and the proposal is still outstanding.

Tuesday rolls around. Does the assistant get to send another reminder?

That depends. Did you tell it to follow up on all overdue proposals, or did you tell it to send James one email on Friday?

There's quite a business hiding in the difference between those two sentences.

## How much is a $20 decision worth?

Let's go back to the 47 receipts that went missing in the last article.

Suppose I give the software running Bookkeeper Bound permission to issue a $20 credit to a customer inconvenienced by a service interruption.

How much money have I just authorized it to spend?

If you said $940, you've assumed each receipt belongs to a different customer.

What if one bookkeeper forwarded all 47?

For that matter, what if the bookkeeper looks after six companies and only three of them pay me directly?

I gave you a dollar amount and left you to figure out what I meant by a customer. I've done exactly the same thing to the software.

Here's a version I'd be more comfortable trying in a simulation.

> For this interruption, issue one $20 credit per affected paying account once we've verified the delay. Allow up to $200 in total. If the proposed credits exceed $200, bring me the whole list before issuing any of them.

Why the whole list?

Because I'd rather decide how to treat eleven customers in the same predicament than explain to the eleventh why the first ten got their money and she didn't.

There's a customer service policy buried in the order in which a computer processes a list.

I'd like to have a say in it.

## Can the business change its mind?

When I started this series, I [questioned the wisdom of giving AI agents job descriptions](/content/2026/12/dont-copy-the-form-understand-the-principle/). Then I wondered whether [the business could organize itself around the work](/content/2026/12/what-if-your-organizational-structure-was-a-runtime-decision/).

That raises an interesting problem. If the team that investigates the receipts comes together on Friday and disappears on Saturday, where does the authority to issue those credits live?

My answer is in the instructions I described in [Business as Code](/content/2026/12/business-as-code/).

I want Synthetic Enterprise Architecture (SEA) to be able to change how it does the work. It could group the receipts by account, check for previous credits and ask a second process to verify the total. If it finds a quicker way to do all that, wonderful.

If it discovers that a limit of $220 would save it the trouble of calling me, I'd be delighted to hear the suggestion.

I would be considerably less delighted to discover it had approved its own suggestion.

The part I'd like to see demonstrated is what happens when I withdraw permission halfway through the job. Show me which credits went through, which are still pending and which, if any, we're unsure about. Check the uncertain ones against the billing records before anybody tries again.

Here's the question I'd want the person responsible for the business to be able to answer six months later.

“Who gave the system permission to issue this particular credit?”

If it was me, show me the instruction I approved, the account it applied to and the evidence that the instruction was still in force when the money moved.

## What does it cost to ask me?

I could save myself quite a bit of programming by insisting that every credit come to me for approval.

Of course, I'd have to be available to approve every credit.

Which brings me back to that Tuesday off I wanted when I started [The Programmable Business](https://theprogrammablebusiness.com/).

If I spend Tuesday morning on my phone approving a succession of perfectly reasonable $20 decisions, I've built myself a rather elaborate way of going to work.

Now I'm curious about the economics of the thing.

**How much should I be willing to spend to get my Tuesday back?**

---

[Previous — Part 4. Drift as a Trigger for Action](/content/2026/12/drift-as-a-trigger-for-action/)

[Next — Part 6. The Economics of a Synthetic Enterprise](/content/2026/12/the-economics-of-a-synthetic-enterprise/)

[All ten essays in The Programmable Business](https://theprogrammablebusiness.com/#essays)
