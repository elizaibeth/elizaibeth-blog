+++
date = "2013-07-22"
draft = false
title = "Gate 2. Loading custom gazetteer lists into a default ANNIE application in Gate Developer"
url = "/gate-2-custom-gazetteer-lists-and-annie-in-gate-developer/"
categories = ["Code"]
tags = ["gate developer","natural language processing","tutorials","programming"]
+++

<p>This is part two of a set of tutorials written to remind myself how to make a Gate Pipeline which can be used on the Gate Cloud.<br>
I have written this primarily for myself. So if anyone out there has a better method that will make this task easier please leave a comment below.</p>
<p>This second tutorial examines how to add custom gazetteer list to the default ANNIE Application.</p>
<p>If you wish to find out how to <a href="/gate-1-creating-a-default-annie-application-in-gate-developer/" title="Gate 1. Creating a default ANNIE application in Gate Developer">create a default ANNIE Application click here</a>.</p>
<p>The tutorial assumes that you have a default ANNIE Application already set up (see <a href="/gate-1-creating-a-default-annie-application-in-gate-developer/" title="Gate 1. Creating a default ANNIE application in Gate Developer">Tutorial 1</a>).</p>
<p><strong>Step 1.</strong><br>
Create your gazetteer lists.<br>
These lists are just lists with each record on a new line.<br>
The extension for these files is .lst</p>
<p><strong>Step 2.</strong><br>
Create your entries for the lists.def file.<br>
The lists.def file tells gate which gazetteer lists to load up.<br>
Is it in the following format</p>

		<pre><code>

File:MajorType:MinorType:Language:AnnotationLabel
</code></pre>

<p>My entries are …</p>


		<pre><code>

insects.lst:insect:::Insects
food.lst:food:::Food
tools.lst:tools:::Tools
</code></pre>


<p>If you are not defining a major/minorType or language just leave these values blank.</p>
<p><strong>Step 3.</strong><br>
Add your .lst files to the ANNIE PLUGIN Gazetteer directory. On my machine this is here…</p>

		<pre><code>

C:\Program Files\GATE_Developer_7.1\plugins\ANNIE\resources\gazetteer
</code></pre>


<p><strong>Step 4.</strong><br>
In the same directory open lists.def and add your entries to the bottom of the file.</p>
<p>Step 5.<br>
Reinitialise the ANNIE Gazetteer.</p>
<ol>
<li>Click on the Processing Resources menu item</li>
<li>Click on ANNIE Gazetteer from the list</li>
<div>
<em>Archived image unavailable: gate developer tutorial - click on ANNIE Gazetteer</em><p>gate developer tutorial – click on ANNIE Gazetteer</p>
</div>
<li>Right click the ANNIE Gazetteer option to load open the sub menu</li>
<li>Click ‘Reinitialise’ to reload the gazetteer with your new files</li>
</ol>
<div>
<em>Archived image unavailable: gate developer tutorial - click Reinitialise to reload the ANNIE Gazetteer</em><p>gate developer tutorial – click Reinitialise to reload the ANNIE Gazetteer</p>
</div>
<p>Step 6.<br>
Run the ANNIE Application and make sure all the changes have gone through.</p>
<div>
<em>Archived image unavailable: gate developer tutorial - run ANNIE Application to ensure changes have been successful</em><p>gate developer tutorial – run ANNIE Application to ensure changes have been successful</p>
</div>
