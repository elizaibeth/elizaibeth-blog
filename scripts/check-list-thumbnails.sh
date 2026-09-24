#!/bin/sh
set -eu

output_dir="${TMPDIR:-/tmp}/elizaibeth-list-thumbnail-check"
hugo --theme elizaibeth-2026 --destination "$output_dir" --cleanDestinationDir >/dev/null
projects_page="$output_dir/categories/projects/index.html"
topic_page="$output_dir/tags/social-media/index.html"
search_page="$output_dir/search/index.html"

grep -q 'class="story-thumb"' "$projects_page"
grep -q 'class="story-thumb" href="/2012/01/17/cupid-love-tweets/"' "$projects_page"
grep -q 'src="/images/archive/2011/07/cupid.jpg"' "$projects_page"
grep -q 'src="/images/archive/2011/12/iStock_000017527046Small.jpg"' "$projects_page"
grep -q 'class="story-thumb" href="/2012/01/17/cupid-love-tweets/"' "$topic_page"
grep -q '/images/archive/2011/07/cupid.jpg' "$search_page"

echo "Category, topic and search thumbnails rendered correctly."
