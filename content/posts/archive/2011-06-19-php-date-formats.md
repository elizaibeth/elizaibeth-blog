+++
date = "2011-06-19"
draft = false
title = "PHP Date Formats"
url = "/2011/06/19/php-date-formats/"
categories = ["Code"]
tags = ["php","programming"]
+++

<div> <em>Archived image unavailable: Typography_08_Sm</em>
</div>
<table>
<caption><b>The following characters are recognized in the<br> <i>format</i> parameter string</b></caption>
<thead><tr>
<th>
<i>format</i> character</th>
<th>Description</th>
<th>Example returned values</th>
</tr></thead>
<tbody>
<tr>
<td><em>Day</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>d</i></td>
<td>Day of the month, 2 digits with leading zeros</td>
<td>
<i>01</i> to <i>31</i>
</td>
</tr>
<tr>
<td><i>D</i></td>
<td>A textual representation of a day, three letters</td>
<td>
<i>Mon</i> through <i>Sun</i>
</td>
</tr>
<tr>
<td><i>j</i></td>
<td>Day of the month without leading zeros</td>
<td>
<i>1</i> to <i>31</i>
</td>
</tr>
<tr>
<td>
<i>l</i> (lowercase ‘L’)</td>
<td>A full textual representation of the day of the week</td>
<td>
<i>Sunday</i> through <i>Saturday</i>
</td>
</tr>
<tr>
<td><i>N</i></td>
<td>ISO-8601 numeric representation of the day of the week (added in<br> PHP 5.1.0)</td>
<td>
<i>1</i> (for Monday) through <i>7</i> (for Sunday)</td>
</tr>
<tr>
<td><i>S</i></td>
<td>English ordinal suffix for the day of the month, 2 characters</td>
<td> <i>st</i>, <i>nd</i>, <i>rd</i> or<br> <i>th</i>.  Works well with <i>j</i>
</td>
</tr>
<tr>
<td><i>w</i></td>
<td>Numeric representation of the day of the week</td>
<td>
<i>0</i> (for Sunday) through <i>6</i> (for Saturday)</td>
</tr>
<tr>
<td><i>z</i></td>
<td>The day of the year (starting from 0)</td>
<td>
<i>0</i> through <i>365</i>
</td>
</tr>
<tr>
<td><em>Week</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>W</i></td>
<td>ISO-8601 week number of year, weeks starting on Monday (added in PHP 4.1.0)</td>
<td>Example: <i>42</i> (the 42nd week in the year)</td>
</tr>
<tr>
<td><em>Month</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>F</i></td>
<td>A full textual representation of a month, such as January or March</td>
<td>
<i>January</i> through <i>December</i>
</td>
</tr>
<tr>
<td><i>m</i></td>
<td>Numeric representation of a month, with leading zeros</td>
<td>
<i>01</i> through <i>12</i>
</td>
</tr>
<tr>
<td><i>M</i></td>
<td>A short textual representation of a month, three letters</td>
<td>
<i>Jan</i> through <i>Dec</i>
</td>
</tr>
<tr>
<td><i>n</i></td>
<td>Numeric representation of a month, without leading zeros</td>
<td>
<i>1</i> through <i>12</i>
</td>
</tr>
<tr>
<td><i>t</i></td>
<td>Number of days in the given month</td>
<td>
<i>28</i> through <i>31</i>
</td>
</tr>
<tr>
<td><em>Year</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>L</i></td>
<td>Whether it’s a leap year</td>
<td>
<i>1</i> if it is a leap year, <i>0</i> otherwise.</td>
</tr>
<tr>
<td><i>o</i></td>
<td>ISO-8601 year number. This has the same value as<br> <i>Y</i>, except that if the ISO week number<br> (<i>W</i>) belongs to the previous or next year, that year<br> is used instead. (added in PHP 5.1.0)</td>
<td>Examples: <i>1999</i> or <i>2003</i>
</td>
</tr>
<tr>
<td><i>Y</i></td>
<td>A full numeric representation of a year, 4 digits</td>
<td>Examples: <i>1999</i> or <i>2003</i>
</td>
</tr>
<tr>
<td><i>y</i></td>
<td>A two digit representation of a year</td>
<td>Examples: <i>99</i> or <i>03</i>
</td>
</tr>
<tr>
<td><em>Time</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>a</i></td>
<td>Lowercase Ante meridiem and Post meridiem</td>
<td>
<i>am</i> or <i>pm</i>
</td>
</tr>
<tr>
<td><i>A</i></td>
<td>Uppercase Ante meridiem and Post meridiem</td>
<td>
<i>AM</i> or <i>PM</i>
</td>
</tr>
<tr>
<td><i>B</i></td>
<td>Swatch Internet time</td>
<td>
<i>000</i> through <i>999</i>
</td>
</tr>
<tr>
<td><i>g</i></td>
<td>12-hour format of an hour without leading zeros</td>
<td>
<i>1</i> through <i>12</i>
</td>
</tr>
<tr>
<td><i>G</i></td>
<td>24-hour format of an hour without leading zeros</td>
<td>
<i>0</i> through <i>23</i>
</td>
</tr>
<tr>
<td><i>h</i></td>
<td>12-hour format of an hour with leading zeros</td>
<td>
<i>01</i> through <i>12</i>
</td>
</tr>
<tr>
<td><i>H</i></td>
<td>24-hour format of an hour with leading zeros</td>
<td>
<i>00</i> through <i>23</i>
</td>
</tr>
<tr>
<td><i>i</i></td>
<td>Minutes with leading zeros</td>
<td>
<i>00</i> to <i>59</i>
</td>
</tr>
<tr>
<td><i>s</i></td>
<td>Seconds, with leading zeros</td>
<td>
<i>00</i> through <i>59</i>
</td>
</tr>
<tr>
<td><i>u</i></td>
<td>Microseconds (added in PHP 5.2.2)</td>
<td>Example: <i>654321</i>
</td>
</tr>
<tr>
<td><em>Timezone</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>e</i></td>
<td>Timezone identifier (added in PHP 5.1.0)</td>
<td>Examples: <i>UTC</i>, <i>GMT</i>, <i>Atlantic/Azores</i>
</td>
</tr>
<tr>
<td>
<i>I</i> (capital i)</td>
<td>Whether or not the date is in daylight saving time</td>
<td>
<i>1</i> if Daylight Saving Time, <i>0</i> otherwise.</td>
</tr>
<tr>
<td><i>O</i></td>
<td>Difference to Greenwich time (GMT) in hours</td>
<td>Example: <i>+0200</i>
</td>
</tr>
<tr>
<td><i>P</i></td>
<td>Difference to Greenwich time (GMT) with colon between hours and minutes (added in PHP 5.1.3)</td>
<td>Example: <i>+02:00</i>
</td>
</tr>
<tr>
<td><i>T</i></td>
<td>Timezone abbreviation</td>
<td>Examples: <i>EST</i>, <i>MDT</i> …</td>
</tr>
<tr>
<td><i>Z</i></td>
<td>Timezone offset in seconds. The offset for timezones west of UTC is always<br> negative, and for those east of UTC is always positive.</td>
<td>
<i>-43200</i> through <i>50400</i>
</td>
</tr>
<tr>
<td><em>Full Date/Time</em></td>
<td>—</td>
<td>—</td>
</tr>
<tr>
<td><i>c</i></td>
<td>ISO 8601 date (added in PHP 5)</td>
<td>2004-02-12T15:19:21+00:00</td>
</tr>
<tr>
<td><i>r</i></td>
<td>
<a href="http://www.faqs.org/rfcs/rfc2822">» RFC 2822</a> formatted date</td>
<td>Example: <i>Thu, 21 Dec 2000 16:01:07 +0200</i>
</td>
</tr>
<tr>
<td><i>U</i></td>
<td>Seconds since the Unix Epoch (January 1 1970 00:00:00 GMT)</td>
<td>See also time()</td>
</tr>
</tbody>
</table>
<pre>
&lt;?php
// set the default timezone to use. Available since PHP 5.1
date_default_timezone_set('UTC');

// Prints something like: Monday
echo date("l");

// Prints something like: Monday 8th of August 2005 03:12:46 PM
echo date('l jS \of F Y h:i:s A');

// Prints: July 1, 2000 is on a Saturday
echo "July 1, 2000 is on a " . date("l", mktime(0, 0, 0, 7, 1, 2000));

/* use the constants in the format parameter */
// prints something like: Mon, 15 Aug 2005 15:12:46 UTC
echo date(DATE_RFC822);

// prints something like: 2000-07-01T00:00:00+00:00
echo date(DATE_ATOM, mktime(0, 0, 0, 7, 1, 2000));
?&gt;
</pre>
