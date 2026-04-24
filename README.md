# Elizaibeth - me, myself and ai

A personal blog built with [Hugo](https://gohugo.io/).

## Getting started

### Prerequisites

- [Hugo](https://gohugo.io/installation/) (extended edition)
- [Git](https://git-scm.com/)

### Clone

```bash
git clone --recurse-submodules git@github.com:elizaibeth/elizaibeth.git
cd elizaibeth
```

If you've already cloned without the submodule:

```bash
git submodule update --init
```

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

## Theme

This site uses the [elizaibeth-theme](https://github.com/elizaibeth/elizaibeth-theme), included as a Git submodule. To pull the latest theme updates:

```bash
git submodule update --remote
```

## License

THE "PISS OFF, BOTS" LICENSE