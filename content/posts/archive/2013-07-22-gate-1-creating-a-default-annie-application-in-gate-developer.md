+++
date = "2013-07-22"
draft = false
title = "Gate 1. Creating a default ANNIE application in Gate Developer"
url = "/gate-1-creating-a-default-annie-application-in-gate-developer/"
categories = ["Code"]
tags = ["gate developer","natural language processing","tutorials","programming"]
+++

<p>This is part one of a set of Gate Developer tutorials written to remind me how to make a Gate Pipeline which can be used on the Gate Cloud.<br>
I have written this primarily for myself. So if anyone out there has a better method that will make this task easier please leave a comment below.</p>
<p>This first tutorial examines how to run the default ANNIE Application, including creating a GATE corpus, loading language resources and running the application.</p>
<p><strong>Step 1.</strong><br>
Organise Organise Organise.<br>
Create a directory for your project e.g. ‘jokes_pipeline’.<br>
In that directory create a folder called ‘resources’.<br>
And in that folder create a folder called ‘clean’.<br>
Put all the documents you wish to annotate in this ‘clean’ directory.</p>
<p><strong>Step 2.</strong><br>
Open Gate Developer.</p>
<div>
<em>Archived image unavailable: gate developer tutorial - open gate</em><p>gate developer tutorial – open gate</p>
</div>
<p><strong>Step 3. </strong><br>
Load the ANNIE application with defaults.</p>
<div>
<em>Archived image unavailable: gate developer tutorial - load annie with defaults</em><p>gate developer tutorial – load annie with defaults</p>
</div>
<p><strong>Step 4.</strong><br>
Create and populate a Gate Corpus with the documents to be annotated.</p>
<ol>
<li>Click language resources</li>
<li>Right click to view the language resource menu</li>
<li>Select New &gt;&gt; Gate Corpus</li>
<div>
<em>Archived image unavailable: gate developer tutorial - new gate corpus</em><p>gate developer tutorial – new gate corpus</p>
</div>
<li>Name the corpus and press ‘OK’</li>
<div>
<em>Archived image unavailable: gate developer tutorial - name the corpus</em><p>gate developer tutorial – name the corpus</p>
</div>
<li>In the language resources menu right click the newly created corpus</li>
<li>Select ‘Populate’ from the list</li>
<div>
<em>Archived image unavailable: gate developer tutorial - populate corpus</em><p>gate developer tutorial – populate corpus</p>
</div>
<li>Navigate to your documents (in the clean folder)</li>
<li>Fill in the values</li>
<div>
<em>Archived image unavailable: gate developer tutorial - populate corpus form</em><p>gate developer tutorial – populate corpus form</p>
</div>
<li>Press ‘OK’ to load the documents</li>
<li>The documents should now be in the side bar under the language resources</li>
</ol>
<div>
<em>Archived image unavailable: gate developer tutorial - corpus populated</em><p>gate developer tutorial – corpus populated</p>
</div>
<p><strong>Step 5.</strong><br>
Run the application.</p>
<ol>
<li>Click on ANNIE below the Applications item on the menu</li>
<div>
<em>Archived image unavailable: gate developer tutorial - click ANNIE application</em><p>gate developer tutorial – click ANNIE application</p>
</div>
<li>Make sure the corpus is selected</li>
<li>Press ‘run application’</li>
</ol>
<p><strong>Step 6.</strong><br>
View the results.</p>
<p>Results can be view in the following way.</p>
<div>
<em>Archived image unavailable: gate developer tutorial - click one language resource file to open</em><p>gate developer tutorial – click one language resource file to open</p>
</div>
<div>
<em>Archived image unavailable: gate developer tutorial - click annotation sets to view all annotations</em><p>gate developer tutorial – click annotation sets to view all annotations</p>
</div>
<div>
<em>Archived image unavailable: gate developer tutorial - check and uncheck boxes to toggle annotations on the main  ui</em><p>gate developer tutorial – check and uncheck boxes to toggle annotations on the main  ui</p>
</div>
