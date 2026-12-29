// Google Analytics. It is skipped for the local preview and for browsers set
// to Do Not Track, the same as on weary.ai.
(function () {
  'use strict';

  const script = document.currentScript;
  const id = script && script.dataset.id;
  if (!id) return;
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;

  const dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
  if (dnt === '1' || dnt === 'yes') return;

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.append(tag);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
})();
