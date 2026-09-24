+++
date = "2012-09-18"
draft = false
title = "OpenCorporates API + jQuery Autocomplete"
url = "/2012/09/18/opencorporates-api-jquery-autocomplete/"
categories = ["Projects"]
tags = ["code snippets","programming","web development","web experiments","jquery","javascript","apis"]
+++

<p>Here is an example of the a jQuery UI auto complete field.<br>
This field has been linked to the Open Corporates API and compiles a list of suggested active companies based upon the search.<br>
Give it a go below and if you want the code its all there!<br>
</p>
<p><a href="/code-demos/opencorp_jquery.html">Demo the Open Corporates Auto Complete</a></p>
<p>You will need to sign up for an <b>OpenCorporates</b>.com account so you can get an API key, but it is so simple and quick I wouldn’t worry about that.<br>
<a href="http://opencorporates.com/users/sign_in" title="http://opencorporates.com/users/sign_in">http://<i>opencorporates</i>.com/users/sign_in</a>  </p>


		<pre><code>&lt;html&gt;
&lt;head&gt;
	&lt;link rel="stylesheet" href="http://code.jquery.com/ui/1.8.23/themes/base/jquery-ui.css" type="text/css" media="all" /&gt;
	&lt;link rel="stylesheet" href="http://static.jquery.com/ui/css/demo-docs-theme/ui.theme.css" type="text/css" media="all" /&gt;
	&lt;script src="http://ajax.googleapis.com/ajax/libs/jquery/1.8.0/jquery.min.js" type="text/javascript"&gt;&lt;/script&gt;
	&lt;script src="http://code.jquery.com/ui/1.8.23/jquery-ui.min.js" type="text/javascript"&gt;&lt;/script&gt;
	
	&lt;script&gt;
	$(function() {
		$( "#search" ).autocomplete({
			source: function( request, response ) {
				$.getJSON('http://api.opencorporates.com/companies/search?callback=?',
					{
						api_key:'YOUR_API_KEY',
						current_status:'Active',
						q: request.term
					},
					function( data ) {
						response( $.map( data.companies, function( item ) {
						console.log(item);
						return {
								label: item.company.name +" ("+item.company.jurisdiction_code+")",
								value: item.company.name
							}
						}));
					}
				);
			},
			minLength: 2,
		});
	});
	&lt;/script&gt;
  &lt;meta http-equiv="Content-type" content="text/html; charset=utf-8"&gt;
  &lt;title&gt;OpenCorporates test&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
	&lt;div class="ui-widget"&gt;
		&lt;label for="search"&gt;Company: &lt;/label&gt;
		&lt;input id="search" /&gt;
	&lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
