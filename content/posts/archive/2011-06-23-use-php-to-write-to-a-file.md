+++
date = "2011-06-23"
draft = false
title = "Use PHP to write to a file"
url = "/2011/06/23/use-php-to-write-to-a-file/"
categories = ["Code"]
tags = ["code snippets","programming","php"]
+++

<div> <em>Archived image unavailable: article-page-main-ehow-images-a06-g1-e1-use-php-write-text-file-800x800</em>
</div>
<p>This is how you write to a file in PHP.</p>
<p>The first example overwrites any existing data in the file.<br> </p>
<pre>
$myFile = "test.txt";
$fh = fopen($myFile, 'w') or die("can't open file");
$stringData = "hi\n";
fwrite($fh, $stringData);
fclose($fh);
</pre>
<p>This example will append the data to the bottom of the existing file.</p>
<pre>
$myFile = "test.txt";
$fh = fopen($myFile, 'a') or die("can't open file");
$stringData = "Bye\n";
fwrite($fh, $stringData);
fclose($fh);
</pre>
<p>Happy file writing.</p>
