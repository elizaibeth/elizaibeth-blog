+++
date = "2012-09-06"
draft = false
title = "Gate Developer – Annie + Custom Gazetteer"
url = "/2012/09/06/gate-developer-annie-custom-gazetteer-gate-developer-annie-custom-gazetteer/"
categories = ["Code"]
tags = ["web development","programming","gate developer","natural language processing","tutorials"]
+++

<p>I have written this small tutorial mainly for my own benefit but it may help others out there who are just starting with the Gate Developer application.<br>
The first step in this process is loading a custom gazetteer into the default Annie application and running it to see what happens.<br>
I have included some example public domain documents for you to use.</p>
<p>Download files<em> (archived file unavailable)</em></p>
<p><strong>Step 1. – Simple enough OPEN GATE!</strong><br>
</p>
<div>
<em>Archived image unavailable: Open Gate Developer</em><p>Open Gate Developer</p>
</div>
<br>
Gate is a completely free open source application for text engineering you can download it from here <a href="http://gate.ac.uk/download/" title="download gate developer">http://gate.ac.uk/download/</a>
<p><strong>Step 2. – Load the Annie Application with defaults!</strong><br>
</p>
<div>
<em>Archived image unavailable: Load Annie with defaults</em><p>Load Annie with defaults</p>
</div>
<br>
Press the Annie Icon <em>Archived image unavailable: Annie Icon</em> and select “with defaults”.<br>
Once loaded the resources window should now look like the screenshot below.
<div>
<em>Archived image unavailable: Gate Tutorial - Annie Loaded</em><p>Gate with Annie + defaults loaded</p>
</div>
<p><strong>Step 3. – Create a Gate Corpus from a folder of documents!</strong><br>
</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - create a corpus</em><p>Create a corpus</p>
</div>
<p>Right click “Language Resources” in the resources pane and then select “New”. To load documents from a directory into the corpus select “Gate Corpus” from the menu.<br>
In the dialogue box that pops up enter a name for your corpus and press “OK”<br>
</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Create new corpus</em><p>Enter a name and press ‘OK’</p>
</div>
<p>Once you have ‘OK’-ed it the corpus should now appear the resources pane below the “Language Resources” heading.</p>
<p>By right clicking the corpus name and selecting “Populate” you will now be able to locate your directory and load all your documents into the corpus.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - load documents into corpus from directory</em><p>Load documents into corpus from directory</p>
</div>
<p>Use the buttons in the dialogue box that appears to locate your directory and enter file information before the import.<br>
You only really need to enter file extensions if your directory contains a mixture of documents, some of which you may not want to import.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - load files from a directory into the corpus</em><p>Enter as much information as possible</p>
</div>
<p>Once you press ‘OK’ the documents will be loaded into the language resources and added to the corpus.<br>
By clicking on the corpus name you can see the list of documents it contains in the main window.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Corpus Loaded!</em><p>Corpus Loaded!</p>
</div>
<p><strong>Step 4. – Load the custom gazetteer</strong><br>
In order to use a new gazetteer you must first add the file to the gazetteer list definitions file.<br>
Right click the Annie Gazetteer processing resource.<br>
Select “Show” from the menu.<br>
This will open the list.defs files in the main window.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Adding a custom gazetteer</em><p>Adding a custom gazetteer</p>
</div>
<p>At this point it is worth noting you will only be able to add your custom gazetteer to the list if it is in the same folder as the default Annie gazetteer lists.<br>
If you wanted to keep them seperate, you can do so by creating a new gazetteer processing resource with a new lists.def pointing to your new folder. But for the purposes of this demonstration I am just adding it to the Annie lists.</p>
<p>In the main window you should now be able to see the files included in the gazetteer resource.<br>
To add the custom gazetteer to this list, open list.def in a text editor and manually add it to the list.<br>
My copy of list.def is located in<br>
C:\Program Files\GATE_Developer_7.0\plugins\ANNIE\resources\gazetteer</p>
<p>The format of my entry is<br>
filename:feature_1:feature_2:Annotation Label<br>
e.g.<br>
politicians.lst:FullName::Politician</p>
<p>Indicating that the file is named politicians.lst<br>
The major feature of a record is the politicians fullname, the minor feature does not exist, and annotation label is Politician </p>
<p>Save the file.</p>
<p>Then reinitialise the Annie Gazetteer resource by right clicking the resource name in the resource pane and selecting “Reinitialise” from the list.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Reinitialise the resource to load the gazetteer</em><p>Reinitialise the resource to load the gazetteer</p>
</div>
<p>Once reloaded the custom file will appear in the list and double clicking it will open the file data in the third window.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Gazetteer loaded and ready to use</em><p>Gazetteer loaded and ready to use</p>
</div>
<p>Finally to make the annotated documents easier to read, change the annotation type to “Politicians” then save and reinitialise the resource once more.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - Change the annotation type</em><p>Change the annotation type</p>
</div>
<p>Our application is now ready to run!</p>
<p><strong>Step 5. – Run Application</strong></p>
<p>Right click on “Annie” under Applications in the resources pane.<br>
This will set Annie off to annotate the documents in the corpus using the custom gazetteer (+ Annie default gazetteers).</p>
<p><em>Archived image unavailable</em></p>
<p><strong>Step 6. – View the results</strong><br>
To view the annotated document just click on the item in the resources pane, which will open it in the main window.<br>
Press the “Text” and “Annotation Sets” tabs and tick the “Politician” checkbox from the annotation sets list.</p>
<div>
<em>Archived image unavailable: Gate Developer Tutorial - View the results</em><p>View the results</p>
</div>
<p>As you can see this has identified annotated the politicians.<br>
This is obviously just a first step in identifying and annotating politicians for example it will not recognise names such as Mr Cameron. But I will be sure to post further adventures in Gate. But I hope this is helpful to someone out there! (not just me :D )</p>
<p>If you know of a better/simpler way to achieve the above then please leave a comment below.</p>
