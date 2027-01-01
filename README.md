# Elizaibeth - me, myself and ai

This is my personal blog [elizaibeth](https://elizaibeth.com/).

## So I can remember;

### Run locally

```bash
hugo server
```

Visit `http://localhost:1313` to view the site.

### Create a new post

```bash
hugo new posts/my-post-title.md
```

Edit the file in `content/posts/` and set `draft = false` when ready to publish.

### Build for production

```bash
hugo
```

The site is generated into the `public/` directory.

### Check for broken links and images

```bash
hugo && python3 scripts/check-links.py public
```

The deploy runs this too, and stops if a post points at a page or image on this site that does not exist.
Links to other websites are checked weekly by the "Check external links" workflow, as a report only.

### Writing posts

- Code: use a fenced block with a language name (` ```python `) to get colours.
- Images: `![alt text](/images/picture.jpg "Optional caption")` on its own line.
- Video: `{{< youtube id=VIDEO_ID loading=lazy >}}` or `{{< vimeo VIDEO_ID >}}`.

## Theme

This site uses the [elizaibeth-theme](https://github.com/elizaibeth/elizaibeth-theme), included as a Git submodule. To pull the latest theme updates:

```bash
git submodule update --remote
```

## License

THE "PISS OFF, BOTS" LICENSE

## Chat window

The Chat button on every page opens a chat with a Program OGo bot. The page calls `/api/chat` on this site. That address is the function in `functions/api/chat.js`, which adds the API key and forwards the message to the chat service. The key is never in the page or in this repository.

The deploy uploads the `functions` folder with the site. The function reads three settings from the Cloudflare Pages project `elizaibeth` (Settings > Variables and Secrets, Production):

| Name | Value |
| --- | --- |
| `CHAT_API_URL` | The chat service address, ending in `/api/chat` |
| `CHAT_API_KEY` | The API key of this blog's client. Add it as a secret |
| `CHAT_BOT_ID` | The bot to talk to, for example `ogo` |

Create the key in the `programogo-bot` project with `make api-key-add NAME=elizaibeth-blog BOTS=<bot_id>`. Set the three values before the deploy that should use them. Without them, the chat window says that it is not working.

The words in the chat window (`name`, `title`, `greeting`) are in `[params.chat]` in `hugo.toml`. Set `enabled = false` there to hide the chat.

`hugo server` does not run the function, so the chat does not answer in the normal preview. To try it locally, build the site, put the three settings in a `.dev.vars` file (it is gitignored), and run:

```bash
hugo && npx wrangler@3 pages dev public
```

## Search engines

- `sitemap.xml` lists the posts, the home page, the plain pages, the categories and the archive. Topic (tag) pages are left out. `robots.txt` points to it.
- A topic (tag) page with fewer than three posts is marked `noindex` and left out of the sitemap, as are the search page and the 404 page. Change the number in `themes/elizaibeth-2026/layouts/partials/is-thin.html`.
- Each post carries structured data (`BlogPosting`) with its title, dates, picture, category and tags. The home page describes the blog and its author.
- The description in search results is a post's `description` front matter if it has one, otherwise its opening words. The home page and lists use `description` in `[params]` in `hugo.toml`.

After a change, the sitemap address to give Google Search Console or Bing Webmaster Tools is `https://elizaibeth.com/sitemap.xml`.
