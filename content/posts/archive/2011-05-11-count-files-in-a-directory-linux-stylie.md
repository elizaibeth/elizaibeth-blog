+++
date = "2011-05-11"
draft = false
title = "Count files in a directory Linux stylie"
url = "/2011/05/11/count-files-in-a-directory-linux-stylie/"
categories = ["Code"]
tags = ["linux","command line","file management","programming"]
+++

<p>Another quickie so I never ever ever have to Google this again.</p>
<p>This is command to count the number of files in a directory.</p>
<pre><code>ls -1 | wc -l</code></pre>
<p>Where</p>
<ul>
<li>ls = list files </li>
<li>-1 = (number 1) only one entry per line</li>
<li>or -1a to include hidden files</li>
<li>| = pipe into</li>
<li>wc = wordcount</li>
<li>-l = (letter l) count lines</li>
</ul>
