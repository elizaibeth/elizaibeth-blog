+++
date = "2013-07-23"
draft = false
title = "Gate 3. Loading custom JAPE grammars into a default ANNIE application in Gate Developer"
url = "/gate-3-writing-japes-for-annie-in-gate-developer/"
categories = ["Code"]
tags = ["gate developer","natural language processing","tutorials","programming"]
+++

<p>This is part three of a set of tutorials written to remind myself how to make a Gate Pipeline which can be used on the Gate Cloud.<br>
I have written this primarily for myself. So if anyone out there has a better method that will make this task easier please leave a comment below.</p>
<p>This third tutorial examines how to add your custom JAPE grammars to the default ANNIE Application.</p>
<p>If you wish to find out how to <a href="/gate-1-creating-a-default-annie-application-in-gate-developer/" title="Gate 1. Creating a default ANNIE application in Gate Developer">create a default ANNIE Application click here</a>.</p>
<p>The tutorial assumes that you have a default ANNIE Application already set up (see <a href="/gate-1-creating-a-default-annie-application-in-gate-developer/" title="Gate 1. Creating a default ANNIE application in Gate Developer">Tutorial 1</a>).</p>
<p><strong>Step 1.</strong><br>
Create your JAPES.<br>
I am compiling a JAPE cheat sheet here so if you want an example of a JAPE grammar or more information about how to write them click here.</p>
<p><strong>Step 2.</strong><br>
Save your japes in a .jape file</p>
<p><strong>Step 3.</strong><br>
Add your file to the ANNIE NE Transducer directory.<br>
Mine is here,</p>


		<pre><code>

C:\Program Files\GATE_Developer_7.1\plugins\ANNIE\resources\NE
</code></pre>


<p><strong>Step 4.</strong><br>
Open main.jape and add the file name to the list.<br>
Be careful to add it in the correct position as this sets the order in which the japes are called and run.<br>
Mine is here,</p>

		<pre><code>

C:\Program Files\GATE_Developer_7.1\plugins\ANNIE\resources\NE\main.jape
</code></pre>


<p><strong>Step 5.</strong><br>
Now back in the UI run reinitialise the ANNIE NE Transducer</p>
<div>
<em>Archived image unavailable: gate developer tutorial - click Reinitialise to reload the new JAPE grammars</em><p>gate developer tutorial – click Reinitialise to reload the new JAPE grammars</p>
</div>
<p><strong>Step 6.</strong><br>
Run the ANNIE application and check the JAPES are successful.</p>
<div>
<em>Archived image unavailable: gate developer tutorial - run ANNIE Application to ensure changes have been successful</em><p>gate developer tutorial – run ANNIE Application to ensure changes have been successful</p>
</div>
