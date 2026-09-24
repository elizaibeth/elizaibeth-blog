+++
date = "2011-05-11"
draft = false
title = "MySQL Hokey Cokey"
url = "/2011/05/11/mysql-okey-cokey/"
categories = ["Code"]
tags = ["mysql","databases","programming"]
+++

<div>
<img src="/images/archive/2011/05/300px-I_IZ_SERIUS_ADMNIM_THIZ_IZ_SERIUS_BIZNIS_lolcat-150x150.jpg" alt="Seriuz Bizniz Lolcat" title="Seriuz Bizniz Lolcat" width="150" height="150" loading="lazy"><p>Seriuz Bizniz</p>
</div>
<p>Here are another two lines of code which I never ever ever want to search in Google to find out how to do ever again.<br>
To backup a database or table to an sql file use</p>
<pre><code>mysqldump -h host_name -u user_name -p database_name table_name &gt; file_name.sql</code></pre>
<p>Then to restore a database or table from an sql.file use</p>
<pre><code>mysql -h host_name -u user_name -p database_name &lt; file_name.sql </code></pre>
