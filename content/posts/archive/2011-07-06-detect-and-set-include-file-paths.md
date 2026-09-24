+++
date = "2011-07-06"
draft = false
title = "Detect And Set Include File Paths"
url = "/2011/07/06/detect-and-set-include-file-paths/"
categories = ["Code"]
tags = ["code snippets","programming","web development","php"]
+++

<div> <img width="240" height="300" src="/images/archive/2011/07/peter-falk-240x300.jpg" alt="peter falk" title="peter falk" loading="lazy">
</div>
<p>If you ever need to set absolute include paths but do not want to hard code the absolute path in to your program, you can put this php code in a file and it will dynamically detect folder the file is in and the also the parent folder</p>
<p>For example<br> If you put the code in config.php in /home/www/mysite/configdir/config.php</p>
<p>$thisConfigFolder = /home/www/mysite/configdir/<br> $thisConfigParentFolder = /home/www/mysite/</p>
<pre>

	chdir( dirname ( __FILE__ ) );
	$thisConfigFolder = dirname( realpath( __FILE__ ) ) . DIRECTORY_SEPARATOR;
	$thisConfigParentFolder = preg_replace( '~[/\\\\][^/\\\\]*[/\\\\]$~' , DIRECTORY_SEPARATOR , $thisConfigFolder);
</pre>
