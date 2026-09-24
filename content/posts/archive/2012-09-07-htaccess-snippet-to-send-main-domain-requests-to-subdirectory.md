+++
date = "2012-09-07"
draft = false
title = ".htaccess snippet to send main domain requests to subdirectory"
url = "/2012/09/07/htaccess-snippet-to-send-main-domain-requests-to-subdirectory/"
categories = ["Code"]
tags = ["code snippets","programming","web development","apache"]
+++

<p>Below is a snippet that will redirect a website place in a directory to look as if it is coming from the root directory of the domain.<br>
</p>
<p>So when a website page has the real address www.mysite.com/mysite_subdirectory/index.html<br>
the address is shown to the user is www.mysite.com/index.html</p>


		<pre><code>RewriteEngine on
RewriteCond %{HTTP_HOST} ^(www.)?mysite.com$
RewriteCond %{REQUEST_URI} !^/mysite_subdirectory/
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /mysite_subdirectory/$1
RewriteCond %{HTTP_HOST} ^(www.)?mysite.com$
RewriteRule ^(/)?$ mysite_subdirectory/index.html [L]</code></pre>
