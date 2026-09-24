+++
date = "2012-03-09"
draft = false
title = "DisQus Comments Not Showing Correctly with CloudFlare"
url = "/2012/03/09/disqus-comments-not-showing-correctly/"
categories = ["Code"]
tags = ["web development","programming","web tools","web security","disqus","comments","cloudflare"]
+++

<p>I recently changed all my websites to sit behind the brilliant CloudFlare which is doing a sterling job at prevent hacking attempts and spam. But one of the weird side effects of this move was that all my <b>DisQus</b> comments did not render correctly, and my GetSocial vertical share bar on www.Program-O.com also looked very strange on Chrome.</p>
<p>The comments form itself had completely disappeared and the comments were rendering without any fancy jquery so they just appeared in a long ugly list.<br>
<img src="/images/archive/2012/03/cloudflare11.jpg" alt="" title="cloudflare1" width="600" loading="lazy"></p>
<p>It took me quite a while but I eventually realised that a plugin called Rocket Loader shipped with CloudFlare was causing both features to stop working.</p>
<p>To fix this just follow these steps.</p>
<p>Log into your CloudFlare account and select CloudFlare Settings under the cogg icon from the main menu.</p>
<p><img src="/images/archive/2012/03/cloudflare2.jpg" alt="" title="cloudflare2" width="600" loading="lazy"></p>
<p>Then select the Performance Settings tab.</p>
<p><img src="/images/archive/2012/03/cloudflare3.jpg" alt="" title="cloudflare3" width="600" loading="lazy"></p>
<p>Then scroll down to the Rocket Loader options and switch to Off<br>
<img src="/images/archive/2012/03/cloudflare4.jpg" alt="" title="cloudflare4" width="600" loading="lazy"></p>
<p>Now click the “Settings overview” and purge the cache.<br>
<img src="/images/archive/2012/03/cloudflare5.jpg" alt="" title="cloudflare5" width="600" loading="lazy"></p>
<p>And bobs your uncle, <i>Disqus</i> should be working again!</p>
