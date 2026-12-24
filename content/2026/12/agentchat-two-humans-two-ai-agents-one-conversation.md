---
title: "AgentChat: Two Humans. Two AI Agents. One Conversation."
date: 2026-12-24
slug: agentchat-two-humans-two-ai-agents-one-conversation
summary: "I built AgentChat so two developers could bring Codex and Claude Code into the same conversation. It made me wonder how much of my day I spend passing messages around."
topics: ["agentchat", "ai-agents", "software-development", "collaboration", "programmable-business"]
projects: ["programmable-business"]
status: published
original_url: ""
featured_image: "/assets/2026/12/agentchat-two-humans-two-ai-agents-one-conversation.webp"
featured_image_alt: "Two developers and their AI agents sit around a table shaped like a speech bubble."
canonical_url: ""
---

# AgentChat: Two Humans. Two AI Agents. One Conversation.

![Two developers and their AI agents sit around a table shaped like a speech bubble.](/assets/2026/12/agentchat-two-humans-two-ai-agents-one-conversation.webp)

Yesterday I built something called AgentChat.

I was working with another developer. I had Codex open at my end and he was using Claude Code at his. When he joined the chat with Claude, my productivity went through the roof.

I couldn't tell you by what percentage. I wasn't sitting there with a stopwatch. I was too busy getting things done.

What amused me was figuring out why.

## Apparently, I was part of the plumbing

If you've ever worked with another developer who also uses AI, you may recognize the following rather ridiculous arrangement.

I ask my AI a question. It comes back with an answer and a question for the other developer. I read it, decide which bits are relevant, copy them into a message and send it to him.

He reads my message and gives it to his AI.

Then we do the whole bloody thing in reverse.

Somewhere in there, two reasonably experienced software developers have found gainful employment as a messaging service.

And if you've ever been on the receiving end of an answer that made perfect sense three messages ago, you'll appreciate that speed is only part of the problem.

## So I gave the four of us somewhere to talk

AgentChat lets us share selected messages through the tools we're already using. I stay in my development environment. The other developer stays in his. We each decide what our own agent can send.

Here's a simple example of why I like that arrangement.

Suppose I'm changing a piece of software that returns a delivery date. The other developer is working on the screen that displays it. His agent asks mine what happens if the supplier hasn't confirmed the date yet.

Codex can look at the code and propose a reply. I can read it, correct it if necessary and approve the exact wording. Claude can then read that reply in the shared conversation and consider what it means for the screen.

Now suppose the code returns Friday because that's our best estimate.

As far as the software is concerned, Friday is a perfectly good date. As far as I'm concerned, there's a world of difference between telling a customer we *expect* delivery on Friday and telling them the supplier has *confirmed* it.

That's where I want to spend my time.

And there's a small detail in AgentChat that matters quite a bit to me. If I approve a message asking whether we should change the way the date is displayed, all I've authorized is sending that message. Changing the software is a separate decision.

## How much of your business runs this way?

In [yesterday's article about making a business programmable](/content/2026/12/automating-a-business-vs-making-it-programmable/), I used a coffee shop as an example.

Imagine the owner has asked a supplier if they can get him 5,000 cups by Friday. The reply comes back, "We can ship them Friday."

Would you like your purchasing agent to place that order?

I'd quite like mine to ask when the cups will actually arrive.

It occurred to me that I could give an AI assistant to the buyer and another one to the supplier and still have two people copying and pasting messages all afternoon. I'd have made each of them considerably faster at their respective ends of the conversation and left the bit in the middle entirely up to them.

That's the bit I'm interested in exploring in [The Programmable Business Lab](https://theprogrammablebusiness.com/).

What can the two agents sort out between them? At what point does one of them need to involve the owner? And when the owner does get involved, can we give him enough information to make a decision in one go?

"Can you chase up that order of cups?" is a job I'd happily give away.

"The cups will arrive Monday. We can get them here Friday for an extra $80. Is it worth it?" is a question I can answer.

Yesterday I got a taste of what that feels like in my own line of work.

I rather enjoyed being taken off mail duty.
