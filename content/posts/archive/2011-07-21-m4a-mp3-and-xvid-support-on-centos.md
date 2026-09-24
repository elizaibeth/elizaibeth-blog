+++
date = "2011-07-21"
draft = false
title = "M4a, MP3 and XVID support on Centos"
url = "/2011/07/21/m4a-mp3-and-xvid-support-on-centos/"
categories = ["Code"]
tags = ["centos","linux","operating systems","command line","programming"]
+++

<div> 
<em>Archived image unavailable: linuxmusic_300x200</em>
</div>	

<p>I hate Centos. But I have to use it. One of the main drawbacks for a soundgirl like me is that I cant listen to m4a formats using Rhythmbox.</p>
<p>Well after 4 years of using Centos I have finally got off my backside to find a player that will.</p>
<p>So if you are using Centos and want better multimedia support (including XVID, flash, mp3, m4a) just run the following….</p>

<pre>yum install compat-libstdc++-33 libdvdcss libdvdread libdvdplay libdvdnav lsdvd libquicktime
yum install flash-plugin mplayerplug-in mplayer mplayer-gui gstreamer-ffmpeg gstreamer-plugins-bad gstreamer-plugins-ugly</pre>
<p>Though to get it to work on my system I had to </p>
<pre>yum install --skip-broken flash-plugin mplayerplug-in mplayer mplayer-gui gstreamer-ffmpeg gstreamer-plugins-bad gstreamer-plugins-ugly</pre>
<p>Now run…</p>
<pre>wget www1.mplayerhq.hu/MPlayer/releases/codecs/mplayer-codecs-20061022-1.i386.rpm
rpm -ivh mplayer-codecs-20061022-1.i386.rpm
wget www1.mplayerhq.hu/MPlayer/releases/codecs/mplayer-codecs-extra-20061022-1.i386.rpm
rpm -ivh mplayer-codecs-extra-20061022-1.i386.rpm</pre>
<p>You should now have full multimedia and video support for most popular formats. Though it didnt make Rhythmbox m4a friendly but it did install an application called MPlayer which is.</p>
<p>Have fun everyone…..</p>
