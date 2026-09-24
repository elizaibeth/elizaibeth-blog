+++
date = "2011-04-13"
draft = false
title = "dr—–r-t privileges – drrty chmod"
url = "/2011/04/13/dr-r-t-privileges-drrty-chmod/"
categories = ["Code"]
tags = ["linux","command line","programming"]
+++

<div>
<em>Archived image unavailable: Jeremy Kyle</em><p>Don't look into his eyes</p>
</div>
<p>This took me 15 minutes to work out. So hopefully this little tip will save someone else 15 minutes of their life so they can do something more interesting like watch Jeremy Kyle.</p>
<p>In my php script was the call to create a directory on the fly</p>

<div><div><pre>$mode = "0755";
 
mkdir($mypath, $mode);</pre></div></div>


<p>So to get to work correctly.</p>

<div><div><pre>$mode = 0755;
 
mkdir($mypath, $mode);</pre></div></div>

<p>Now hurry those lie detector results are back in…..</p>
