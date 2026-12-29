(function () {
  'use strict';

  const root = document.documentElement;
  const script = document.currentScript;

  // Mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }

  // Light and dark theme. The first paint is handled by the inline script in <head>.
  const themeToggle = document.querySelector('.theme-toggle');
  function labelThemeToggle() {
    const dark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (themeToggle) {
    labelThemeToggle();
    themeToggle.addEventListener('click', function () {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (error) { /* private browsing */ }
      labelThemeToggle();
    });
  }

  // Press "/" anywhere to search.
  const searchLink = document.querySelector('.search-link');
  document.addEventListener('keydown', function (event) {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target.closest('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    const searchInput = document.querySelector('#search-input');
    if (searchInput) { searchInput.focus(); return; }
    if (searchLink) location.href = searchLink.href;
  });
  if (document.querySelector('#search-input') && !location.search) {
    document.querySelector('#search-input').focus();
  }

  // Lucky dip: jump to a random post. Without JavaScript the link goes to the archive.
  const luckyUrl = script && script.dataset.luckyUrl;
  let luckyPosts = null;
  document.querySelectorAll('[data-lucky]').forEach(function (button) {
    button.addEventListener('click', function (event) {
      if (!luckyUrl) return;
      event.preventDefault();
      const load = luckyPosts ? Promise.resolve(luckyPosts) : fetch(luckyUrl).then(function (response) {
        if (!response.ok) throw new Error('Lucky dip list did not load');
        return response.json();
      });
      load.then(function (posts) {
        luckyPosts = posts;
        const others = posts.filter(function (url) { return url !== location.pathname; });
        location.href = others[Math.floor(Math.random() * others.length)];
      }).catch(function () { location.href = button.href; });
    });
  });

  // Archive: the category legend doubles as a filter.
  const filterButtons = document.querySelectorAll('.archive-filter [data-filter]');
  if (filterButtons.length) {
    const years = document.querySelectorAll('.archive-year');
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const filter = button.dataset.filter;
        filterButtons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
        years.forEach(function (year) {
          let visible = 0;
          year.querySelectorAll('li').forEach(function (item) {
            const show = !filter || item.dataset.cats.split(' ').includes(filter);
            item.hidden = !show;
            if (show) visible += 1;
          });
          year.hidden = visible === 0;
          const count = year.querySelector('h2 span');
          if (count) count.textContent = visible + (visible === 1 ? ' post' : ' posts');
        });
      });
    });
  }

  // Posts: build an "On this page" list when a post has enough headings to need one.
  const content = document.querySelector('.post-content');
  if (content) {
    const headings = Array.from(content.querySelectorAll('h2, h3')).filter(function (heading) {
      return heading.textContent.trim();
    });
    if (headings.length >= 3) {
      const toc = document.createElement('nav');
      toc.className = 'post-toc';
      toc.setAttribute('aria-label', 'On this page');
      const title = document.createElement('p');
      title.textContent = 'On this page';
      const list = document.createElement('ol');
      headings.forEach(function (heading, index) {
        if (!heading.id) heading.id = 'section-' + (index + 1);
        const item = document.createElement('li');
        if (heading.tagName === 'H3') item.className = 'is-sub';
        const link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = heading.textContent.trim();
        item.append(link);
        list.append(item);
      });
      toc.append(title, list);
      content.before(toc);
    }

    // Copy buttons on code blocks.
    if (navigator.clipboard) {
      content.querySelectorAll('pre').forEach(function (block) {
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block';
        block.before(wrapper);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy-button';
        button.textContent = 'Copy';
        button.addEventListener('click', function () {
          navigator.clipboard.writeText(block.textContent).then(function () {
            button.textContent = 'Copied';
            setTimeout(function () { button.textContent = 'Copy'; }, 1600);
          });
        });
        wrapper.append(block, button);
      });
    }
  }
})();
