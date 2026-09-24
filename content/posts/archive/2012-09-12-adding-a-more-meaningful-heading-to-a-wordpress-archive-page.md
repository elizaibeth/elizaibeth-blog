+++
date = "2012-09-12"
draft = false
title = "Adding a more meaningful heading to a wordpress archive page"
url = "/2012/09/12/adding-a-more-meaningful-heading-to-a-wordpress-archive-page/"
categories = ["Code"]
tags = ["code snippets","programming","web development","wordpress","plugins"]
+++

<p>I have recently downloaded a wordpress theme who’s archive.php did not contain any headings.<br>
Below is a snippet of code to create a more meaningful title on a archive page so the user knows what they are searching for.</p>


		<pre><code>&lt;h2 class="archive"&gt;
	&lt;?php if ( is_day() ) : ?&gt;
			&lt;?php _e('Archive for','appthemes'); ?&gt; &lt;?php the_time('F jS, Y'); ?&gt;
	&lt;?php elseif ( is_month() ) : ?&gt;
			&lt;?php _e('Archive for','appthemes'); ?&gt; &lt;?php the_time('F, Y'); ?&gt;
	&lt;?php elseif ( is_year() ) : ?&gt;
			&lt;?php _e('Archive for','appthemes'); ?&gt; &lt;?php the_time('Y'); ?&gt;
	&lt;?php elseif ( is_category() ) : ?&gt;
			&lt;?php _e('Archive for','appthemes'); ?&gt; &lt;?php single_cat_title(); ?&gt;
	&lt;?php elseif ( is_tag() ) : ?&gt;
			&lt;?php printf( __( 'Posts Tagged with', 'appthemes' )); ?&gt; &amp;ldquo;&lt;?php single_tag_title(); ?&gt;&amp;rdquo;
	&lt;?php elseif ( is_author() ) : ?&gt;
			&lt;?php _e('Author Archive','appthemes'); ?&gt;
	&lt;?php else : ?&gt;
			&lt;?php _e( 'Archive', 'appthemes' ); ?&gt;
	&lt;?php endif; ?&gt;
&lt;/h2&gt;</code></pre>
