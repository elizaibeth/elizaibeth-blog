+++
date = "2011-05-25"
draft = false
title = "Ebay Sales Lister Hack"
url = "/2011/05/25/ebay-sales-lister-hack/"
categories = ["Deals"]
tags = ["ebay","ecommerce"]
+++

<p>I have decided all the stuff inside my house is distracting me. I would like to get rid of millions of hard drives, excess sofas, my ultra trendy clothes, my wild shoes, and computing books left over from my degree course. There is really only one thing for it – sell everything on ebay. </p>
<p>I have finally got the Ebay Sales Lister on the side bar to work. But had to hack it apart in order for it to display any of my listings. I think the issue I had is the php function simplexml_load_file() is blocked on my host so I the plugin cannot receive a response from the eBay API. I tried all most all of the eBay WordPress plugins and it was the same for the lot. Very Fustrating ARGHGHGHG </p>
<p>Fortunately after a bit of hacking of the <a href="http://wordpress.org/extend/plugins/ebay-sales-lister/"><br>
Ebay Sales Lister</a> plugin my stuff finally appeared.</p>
<p>Here is what I did:</p>
<p>In the file:</p>
<blockquote><p>
ebay-sales-lister/GetAllSalesAPI.php</p></blockquote>
<p>Find the line:</p>
<pre> // load the call and capture the document returned by the Shopping API
    $resp = @simplexml_load_file($apicall);</pre>
<p>And replace with</p>
<pre>
        $ch = curl_init();    // initialize curl handle
	curl_setopt($ch, CURLOPT_URL,$apicall); // set url to post to
	curl_setopt($ch, CURLOPT_RETURNTRANSFER,1); // return into a variable
	curl_setopt($ch, CURLOPT_TIMEOUT, 10); // times out after 4s

	$resp = curl_exec($ch); // run the whole process
	curl_close($ch);

        // load the call and capture the document returned by the Shopping API
       $resp = @simplexml_load_string($resp);</pre>
<p>And bing bata boom it works. </p>
<p>Here is the link for the plugin:</p>

<p>http://wordpress.org/extend/plugins/ebay-sales-lister/</p>
