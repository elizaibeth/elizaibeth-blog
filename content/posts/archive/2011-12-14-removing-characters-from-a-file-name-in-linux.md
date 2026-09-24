+++
date = "2011-12-14"
draft = false
title = "Removing characters from a file name in linux"
url = "/2011/12/14/removing-characters-from-a-file-name-in-linux/"
categories = ["Code"]
tags = ["centos","linux","command line","file management","programming"]
+++

<p>Below is a little snippet to rename files in a linux directory.<br>
This code will loop through all the text files in a directory and remove the first 10 characters<br>
<br>
[bash]<br>
#!/bin/bash<br>
for i in *.txt<br>
do<br>
mv $i ${i:(10)}<br>
done<br>
[bash]</p>
<p>To remove everything before the last 10 characters<br>
[bash]<br>
#!/bin/bash<br>
for i in *.txt<br>
do<br>
mv $i ${i:(-10)}<br>
done<br>
[bash]</p>
