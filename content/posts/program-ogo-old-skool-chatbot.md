+++
date = '2026-12-30T08:00:00+00:00'
draft = false
title = 'My old skool chatbot Program OGo'
description = 'I wanted a chatbot that was not an LLM, to test a theory: with millions of data points the best non LLM chatbot could be at least as good as the worst LLM chatbot.'
categories = ["Code","Projects"]
tags = ["chatbots","aiml","programming","robots"]
+++

![A white cartoon bunny in pixel sunglasses peeping over a laptop with a code symbol on the lid](/images/program-ogo-bunny.jpg)

Welcome to my Christmas project - Program OGo an old skool AIML chatbot. 

I wanted a non-llm chatbot for a number of reasons; something safe for smaller children, something basically free to use, fast technology and most interestingly I wanted to test a theory that "with millions of data points the best non-LLM chatbot could be at least as good as the worst LLM chatbot". So I am testing this theory out.

Also why do I need to make an LLM request if I say hello, or how are you, or what is the capital of France? Why do we need LLMs for any of those types of interactions? It is Paris. It has been Paris for AGES and nobody needs a data centre to tell you that.

AIML is XML, and yes I said XML, I did tell you it was old skool. You write what somebody might type and what the bot should say back, like this.

```xml
<category>
  <pattern>WHO IS YOUR DEVELOPER</pattern>
  <template>Elizaibeth is my developer. Elizaibeth lives in Nottingham, UK.</template>
</category>
```

The bot on this blog has about 51,000 of these so far, and yes I know that is not millions yet.... I am working on it.

Matching what you typed to one of those patterns is intent classification, and the intent classifier here is a pattern matcher. When all is said and done Program OGo is a pattern matching intent classifier and an AIML parser.

I wrote it in Go as it can hold the graph in its memory. The old Program-O was PHP and MySQL and it had to ask the database for a match for every message.

If you have 5 minutes to spare press the Chat button on this page and talk to it, and when I say talk I mean STRESS IT OUT.... I need it putting through its paces.

I will be making the repo public as soon as it's safe, so keep an eye on my [GitHub](https://github.com/elizaibeth).
