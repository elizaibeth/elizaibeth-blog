+++
date = "2010-10-13"
draft = false
title = "IPTC extraction and insertion using ImageMagick"
url = "/2010/10/13/iptc-extraction-and-insertion-using-imagemagick/"
categories = ["Code"]
tags = ["convert", "imagemagick", "iptc", "mogrify"]
+++

<p>To extract the iptc from images using imagemagick…</p>
<p><code>convert image.jpg 8BIMTEXT:iptc.txt</code></p>
<p>To write the iptc back into an image from a text file</p>
<p><code>mogrify -profile 8BIMTEXT:iptc.txt image.jpg</code></p>
