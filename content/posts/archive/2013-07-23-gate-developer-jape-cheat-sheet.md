+++
date = "2013-07-23"
draft = false
title = "Gate developer – JAPE grammar cheat sheet"
url = "/gate-developer-jape-cheat-sheet/"
categories = ["Code"]
tags = ["gate developer","natural language processing","tutorials","programming"]
+++

<p>Below is a list of the the JAPE grammars I most commonly use in Gate Developer.<br>
Mainly for my own personal reference, so if you know a better way to do something, or have a useful jape then please let me know in the comments below.<br>
This list will grow over time so please check back.</p>
<p><strong>Extract everything between two tokens</strong><br>
The example below extracts all the text between two speech marks and applies the punchline annotation label.</p>


		<pre><code>

Phase:   PunchlineDetect
Input:  Lookup Token
Options: control = appelt

Rule: Punchlinedetect
({Token.string == "\""}):left
(
(
{Token.kind == word}|
{Token.kind == punctuation}
)+
)
({Token.string == "\""}):right
--&gt;
{
  Node start = ((AnnotationSet) bindings.get("left"))
               .lastNode();
  Node end   = ((AnnotationSet) bindings.get("right"))
               .firstNode();

  FeatureMap features = Factory.newFeatureMap();
  features.put("rule", "punchline_detected");

  outputAS.add(start, end, "Punchline", features);
}
</code></pre>


<p><strong>Annotating a part of a sentence based upon their parts of speech</strong><br>
The example annotates parts of a sentance such as “walks into a bar” with the JokeAction label and applies the rule “JokeActionIntoA”.</p>


		<pre><code>

Phase: jokeActionIntoA
Input: Token
Options: control = appelt

Rule: JokeActionIntoA
(
({Token.category == "VBP"} | {Token.category == "VBZ"} )
{Token.category == "IN"} 
{Token.category == "DT"} 
{Token.category == "NN"} 
):jokeaction 
--&gt;
:jokeaction.JokeAction = 
{kind = "joke_action", majorType="intoA" rule = "JokeActionIntoA"} 
</code></pre>
