---
title: "What If Your Business Had Its Own Search Engine?"
date: 2026-12-18
slug: what-if-your-business-had-its-own-search-engine
summary: "What would my business know today if I’d sent an agent out for a walk around the Internet two years ago and kept the research?"
topics: ["programmable-business", "business-as-code", "search", "because-drift-happens"]
projects: ["programmable-business"]
status: published
original_url: ""
featured_image: "/assets/2026/12/what-if-your-business-had-its-own-search-engine.jpg"
featured_image_alt: "A small brass scout carries an index card from a factory town to a wooden card catalogue."
canonical_url: ""
---

# What If Your Business Had Its Own Search Engine?

![A small brass scout carries an index card from a factory town to a wooden card catalogue.](/assets/2026/12/what-if-your-business-had-its-own-search-engine.jpg)

Apparently, Google would like to know who I am before it shows me what's on page four of its search results.

My first thought was, who the hell goes to page four?

My second thought was, quite a few of the machines we’ve been building lately.

According to [a recent report in The Verge](https://www.theverge.com/tech/1057988/google-is-limiting-search-results-for-users-who-arent-signed-in), Google has begun restricting desktop users who aren't signed in to the first 30 search results. If you'd like to see more, you'll need to identify yourself.

Google is understandably interested in protecting its infrastructure from automated abuse.

There's a certain irony in a company that built one of the most valuable businesses in history by sending machines around the Internet to read other people's websites taking exception to other machines reading its search results.

However, that's a discussion for another day.

I'm rather more interested in what happens when you build a business process around something somebody else can change while you're having lunch.

## What exactly did you buy?

Imagine you've built a piece of software that periodically searches the Internet for potential business opportunities.

It identifies companies, researches their activities, examines their websites and looks for evidence that they might benefit from something you sell.

Perhaps it does this every morning before you get out of bed.

Yesterday, one of its information providers returned 100 results for each enquiry.

Today, it returns 30.

Your software still works. The scheduled process runs successfully. Your AI agent produces a beautifully written report and delivers it to your inbox at precisely 7 a.m.

As far as your monitoring software is concerned, everything is working perfectly.

Except you've just lost access to 70% of the results you previously examined.

Would you even know?

I've written quite a bit about drift and the problems associated with intelligent systems that continue functioning long after the assumptions underpinning their behaviour have changed.

Here's a rather nice example.

You haven't changed your software. You haven't changed your instructions. You haven't changed your business objectives.

Somebody else's business decision has changed the behaviour of your business.

## Freedom of substitution

One of the principles I've been developing as part of The Programmable Business is what I call **[freedom of substitution](/content/2026/12/if-a-company-is-a-technology-why-arent-we-programming-it/)**.

I want to be able to replace the components of my business without having to reconstruct the business itself.

If I change my email delivery provider, I shouldn't have to redesign my marketing strategy.

If I change my AI provider, I shouldn't lose everything my business has learned about its customers.

If I change my accounting software, I shouldn't have to rethink how I make money.

And if I change my search provider, why should I lose my ability to discover business opportunities?

There's an obvious architectural answer to the last question. Build an abstraction layer that allows you to substitute one search provider for another.

Google today. Bing tomorrow. Brave next Tuesday.

Fair enough.

But that still leaves me dependent on somebody else's opinion of what's worth finding.

Which got me thinking.

## Why don't I send my own agent out for a walk?

Seriously.

Why don't I create an agent whose job is to wander around the Internet looking for things that interest my business?

Google has a rather challenging assignment. It has to anticipate what billions of people might be interested in finding.

My requirements are considerably more modest.

I have a reasonably good idea of what I'm interested in.

I know the industries I work in, the technologies I use, the problems I enjoy solving, the sorts of companies I like doing business with and the geographical markets I'm prepared to serve.

I also know a fair amount about what I'm *not* interested in.

Why wouldn't I give an agent that information and have it go exploring?

I could start it off with a few hundred websites, industry associations, trade publications, government resources, company directories, technical documentation sites and public data feeds.

Let it follow interesting links. Discover additional sources. Revisit websites periodically. Determine what's changed. Keep track of where it found things and when it found them.

Respect the access rules of the sites it visits, of course.

Give it a budget and some instructions about how far it's allowed to wander.

Then have it build me a searchable index of what it discovers.

Basically, my own little search engine.

## I don't need a copy of the Internet

Before somebody writes to explain the considerable expense associated with crawling and indexing the World Wide Web, I agree.

Fortunately, I have absolutely no interest in indexing the World Wide Web.

I might be quite happy with 10,000 carefully selected websites.

For some businesses, 500 might be more than sufficient.

Consider a company that sells specialized equipment to Canadian manufacturers.

How much of the Internet does that company actually need to pay attention to?

It might be interested in factory expansions, municipal planning applications, equipment purchases, government funding announcements, executive appointments, new product lines and certain types of employment postings.

That's a reasonably well-defined research assignment.

And here's where things get interesting.

## What happened since I last looked?

Suppose my agent discovers a company advertising for somebody to manually reconcile information between two software systems.

That's mildly interesting to me. I build software that can automate that sort of thing.

Six months later, the same company advertises for a second person to perform essentially the same function.

Now I'm considerably more interested.

Three months after that, the company announces it's opening another location.

I'd probably like to have a closer look at that business.

Each piece of information was publicly available at some point. The original employment advertisement may have disappeared months ago.

My little search engine remembers it.

More importantly, it remembers *why I was interested in it*.

Try asking a conventional search engine which companies have experienced a recurring operational problem over the last nine months that you happen to be particularly well equipped to solve.

Good luck.

## Search is usually something we do when we have a question

What I'm proposing is that we give our businesses the ability to conduct research continuously, in anticipation of questions we haven't thought to ask yet.

There's a rather significant difference between asking an AI agent to research a company this afternoon and asking it what it's learned about that company over the last two years.

In the second instance, we've given the business a memory of the outside world.

We could also teach it something about the value of its discoveries.

Which opportunities did I investigate?

Which ones did I dismiss?

Why?

Which sources consistently produced useful information?

Which ones wasted my time?

Did anything we discovered eventually result in a customer, a partnership, a product idea or a decision to avoid a particularly expensive mistake?

Over time, I'd expect my search engine to develop some fairly peculiar opinions about what's important.

I'd be disappointed if it didn't.

It's working for me.

## Who owns the research?

This brings me back to freedom of substitution.

I'd want to own the index, the source references, the research history, the business rules and the record of decisions made as a consequence of that research.

I'd want to be able to replace the software that visits the websites.

I'd want to be able to replace the AI model that interprets what it finds.

I'd want to be able to replace the database, the hosting provider and the application I use to interrogate the information.

I might even continue paying several commercial search providers to help my agent discover new sources.

They're exceptionally useful.

But if one of them changes its pricing, restricts access or disappears altogether, I'd quite like to retain the benefit of the research I've already paid for.

There's another consideration.

If I've spent five years teaching a system what constitutes an interesting business opportunity, why on earth would I want to start that education all over again because I've changed software suppliers?

## A personal search index

I suspect we've become so accustomed to the idea that search is a service provided by a handful of enormous technology companies that we've stopped considering whether it might also be a useful business function to own.

We already maintain private databases of our customers, suppliers, products, transactions and correspondence.

Why wouldn't we maintain a private, continuously updated index of the external environment in which our business operates?

And if you're running several programmable businesses, each could have its own particular interests while sharing much of the underlying research infrastructure.

That opens up some rather interesting possibilities for the [one-person holding company](/content/2026/12/the-one-person-holding-company/) I wrote about recently.

I started reading an article this morning about Google making it more difficult to get to page four of its search results.

I seem to have ended up designing another piece of software.

That happens.

*Part of [The Programmable Business](/subjects/programmable-business/) series by James Burchill.*
