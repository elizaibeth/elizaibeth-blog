+++
date = "2010-11-16"
draft = false
title = "SVN Merges boo :("
url = "/2010/11/16/svn-merges-boo/"
categories = ["Code"]
tags = ["subversion","version control"]
+++

<p>There are a million ways to do this…. this is my way</p>
<p>In the working copy get the revisions to merge in<br>
<code>svn log | less</code><br>
Switch to trunk or whatever copy you wish to merge into (i am merging my newbranch into trunk)<br>
<code>svn switch https://svn.mysite.com/svn/site/trunk</code><br>
Do a dry run to make sure the merge isnt going to do anything crazy<br>
<code>svn merge --dry-run -r 100:101 https://svn.mysite.com/svn/site/branches/newbranch</code><br>
Do it for real<br>
<code>svn merge -r 100:101 https://svn.mysite.com/svn/site/branches/newbranch</code><br>
Commit the merged version of trunk back to the repo<br>
<code>svn commit -m "commiting a merged version of newbranch and trunk back to trunk"</code></p>
