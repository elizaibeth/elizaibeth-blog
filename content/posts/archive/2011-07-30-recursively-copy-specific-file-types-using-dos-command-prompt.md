+++
date = "2011-07-30"
draft = false
title = "Recursively copy specific file types using DOS command prompt"
url = "/2011/07/30/recursively-copy-specific-file-types-using-dos-command-prompt/"
categories = ["Code"]
tags = ["operating systems","windows","command line","file management"]
+++

<p><a href="http://www.istockphoto.com/sarahperu"><img src="https://www.istockphoto.com/images/referral_badges/languages/english/728x90.gif" alt="View My Portfolio"></a><br></p>

	
	


	<div> 
<img width="300" height="293" src="/images/archive/2011/07/ms-dos-logo1.jpg" alt="ms-dos-logo1" title="ms-dos-logo1" loading="lazy">
</div>	
<br><br>






<p>I am currently having the monumental task of wiping a load of hard drives before I sell them on eBay. This would be simple at work on my Linux machine (I never thought I would say that), but at home I only have a Windoze machine. The hard drives contain loads of information I want to keep but trawling through gigabytes of folders is just not possible. So I have used this recursively copy files with a specific file type into a new folder. YAY. This little DOS command has saved me a weekend of pulling my hair out. Hopefully it will save someone else out there a lot of time and effort.</p>
<p>Navigate to the folder you wish to recursively search through.</p>
<pre>for /r %x in (*.jpeg, *jpg) do copy "%x" "C:\savetofolder" /y</pre>
