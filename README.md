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