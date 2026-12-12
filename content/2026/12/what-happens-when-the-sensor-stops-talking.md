---
title: "What Happens When the Sensor Stops Talking?"
date: 2026-12-12
slug: what-happens-when-the-sensor-stops-talking
summary: "A reading can be perfectly accurate and hours out of date. A stopped clock makes a useful monitoring test."
topics: ["monitoring", "drift-detection", "systems-architecture", "because-drift-happens"]
content_type: "Field Note"
projects: ["telemetry"]
status: published
original_url: ""
featured_image: "/assets/2026/12/what-happens-when-the-sensor-stops-talking.jpg"
featured_image_alt: "A green chart recorder with a red trace ending before the edge of the paper."
canonical_url: ""
---

# What Happens When the Sensor Stops Talking?

![A green chart recorder with a red trace ending before the edge of the paper.](/assets/2026/12/what-happens-when-the-sensor-stops-talking.jpg)

At 8:03 the display says 4.2°C.

At 8:13 it says 4.2°C.

At 11:47 it still says 4.2°C.

You’ve either got a wonderfully stable environment or a lovely photograph of 8:03.

## A small favour

The next time somebody shows you a monitoring dashboard, ask them to point to the time of the last measurement.

Then ask them to refresh the page.

Which time changed?

There are at least three clocks involved. One tells you when the device took the reading. Another tells you when the monitoring service received it. The third tells you when your browser drew the page.

I can refresh a page every five seconds and spend the entire morning looking at yesterday.

## A test I’d put in the proposal

Suppose a test device normally reports once a minute. Agree in advance how many missing reports warrant a call. For this exercise, let’s say five.

Pause the simulated feed just after 8:03. Leave the dashboard open. At 8:08 I’d like to know who heard about it, what they were told and what the display now says about that 4.2°C.

There’s a second half to the test. At 8:10, deliver a reading taken at 8:04.

Did the warning disappear?

The connection has done something useful. It’s delivered a piece of history. I’m still waiting to find out what’s happening now.

That distinction affects how I’d scope a Telemetry Sentinel project. I’d ask the person responsible for the site how long they could reasonably go without a fresh observation and what they’d do when that time was up.

It’s a surprisingly productive conversation to have before anyone orders a sensor.
