---
title: "What a Power Failure Teaches You About Software Architecture"
date: 2026-12-12
slug: what-a-power-failure-teaches-you-about-software-architecture
summary: "An order can be safely stored while the person at the counter has no way to tell whether it went through."
topics: ["architecture", "operational-resilience", "infrastructure"]
content_type: "Field Note"
projects: ["telemetry"]
status: published
original_url: ""
featured_image: "/assets/2026/12/what-a-power-failure-teaches-you-about-software-architecture.jpg"
featured_image_alt: "A finger hovers over a red key on a dark shop till."
canonical_url: ""
---

# What a Power Failure Teaches You About Software Architecture

![A finger hovers over a red key on a dark shop till.](/assets/2026/12/what-a-power-failure-teaches-you-about-software-architecture.jpg)

The most interesting question you can ask during a power failure may be, “Should I press that again?”

Imagine you’re at a counter. You’ve just put an order through. The screen goes black before the confirmation appears.

The lights come back on. The person on the other side of the counter is still there.

Well?

## Get a pencil

Draw a line across a piece of paper. At the left, write “I pressed the button.” At the right, write “I saw the confirmation.”

Somewhere in between, the system accepted the order.

Now put a big pencil mark just before that point. That’s when the power went out. What should the person at the counter do?

Move the mark a quarter of an inch to the right. Same black screen. Same customer. Entirely different answer.

I like this exercise because you can do it with the people who actually run the business. You’ll find out fairly quickly whether they have any way of looking up the order without entering it again.

## What would I put on battery backup?

That depends on where the answer lives.

If the computer stays up but the network switch goes down, can I still look up the order? If the connection to the outside world disappears, what can the person at the counter see locally? When a queued order finally goes through, how does the receiving end recognize it’s seen that order before?

There’s a practical test here. In an isolated test environment, interrupt the reply after a sample order has been accepted. Have somebody who didn’t write the software recover the order. Count the orders at the other end and ask the operator how they knew it was safe to continue.

I’d happily sit through a conversation about battery capacity after that.

Until then, I’m still standing at the counter with my finger over the button.
