+++
date = "2013-06-03"
draft = false
title = "Kill hanging processes from the windows command line"
url = "/kill-hanging-processes-from-the-windows-command-line/"
categories = ["Code"]
tags = ["code snippets","programming","tutorials","windows","command line"]
+++

<p>I have recently started to use Selenium with Chromedriver to run automated UI tests.<br>
I noticed an issue that when the chromedriver processes start they remain active in the background, and all the chrome.exe processes which also open silently remain in the processlist.<br>
To completely kill the current selenium test job and all open background processes and threads just the command prompt and type the following:</p>
<p><code>taskkill /IM java.exe /IM chrome.exe /IM chromedriver.exe /F</code></p>
<p>This command will perform like a unix kill command but on windows.<br>
What a relief!</p>
