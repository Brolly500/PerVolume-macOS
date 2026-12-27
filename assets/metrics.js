// Google Analytics with a consent choice, and the events marked on the page.
// Where the law asks for consent, the counter waits for it; elsewhere it works from the start.
// "No, thanks" switches it off everywhere.
(() => {
  const ID = 'GTM-KHBD68WW'; // Google tag ID; its destination, the Analytics stream, is set in the tag settings
  const KEY = 'pv-consent'; // the visitor's choice: 'yes' or 'no'
  const DAYS = 180; // how long the choice is kept

  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return saved && Date.now() - saved.at < DAYS * 864e5 ? saved.value : null;
    } catch {
      return null;
    }
  };
  const write = (value) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
    } catch {
      // The browser refuses storage: the choice holds for this page only.
    }
  };

  window.dataLayer = window.dataLayer || [];
  const gtag = (window.gtag = window.gtag || function () { dataLayer.push(arguments); });
  // Where the counter waits for an answer: the European Economic Area, the United Kingdom, Switzerland, Canada, Brazil.
  const ASK = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH', 'CA', 'BR'];
  const NO_ADS = { ad_user_data: 'denied', ad_personalization: 'denied' };
  // Consent comes first, before the counter loads. Advertising stays off everywhere.
  gtag('consent', 'default', { ...NO_ADS, ad_storage: 'denied', analytics_storage: 'denied', region: ASK });
  gtag('consent', 'default', { ...NO_ADS, ad_storage: 'granted', analytics_storage: 'granted' });

  let choice = read();
  let loaded = false;

  const allow = () => gtag('consent', 'update', { ad_storage: 'granted', analytics_storage: 'granted' });
  const refuse = () => {
    gtag('consent', 'update', { ad_storage: 'denied', analytics_storage: 'denied' });
    window.gtag = function () {}; // the events marked on this page stop here
    // Whatever the counter put into the browser earlier goes as well.
    document.cookie.split(';').map((cookie) => cookie.trim().split('=')[0]).filter((name) => name.startsWith('_ga')).forEach((name) => {
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    });
  };
  const load = (whenLoaded) => {
    if (loaded) return;
    loaded = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID;
    if (whenLoaded) script.addEventListener('load', whenLoaded);
    document.head.appendChild(script);
    gtag('js', new Date());
  };

  // ---- The cookie note ----
  // It appears once the counter is really there: where Google cannot be reached, nothing asks.
  const banner = document.querySelector('.cookies');
  const showNote = () => {
    if (banner && choice === null) banner.hidden = false;
  };
  if (choice !== 'no') {
    if (choice === 'yes') allow();
    load(showNote);
  }
  if (banner) {
    const answer = (value) => {
      choice = value;
      write(value);
      if (value === 'yes') {
        allow();
        load();
      } else {
        refuse();
      }
      banner.hidden = true;
    };
    banner.querySelector('[data-yes]').addEventListener('click', () => answer('yes'));
    banner.querySelector('[data-no]').addEventListener('click', () => answer('no'));
    document.querySelectorAll('[data-cookies]').forEach((link) => {
      link.hidden = false;
      link.addEventListener('click', () => { banner.hidden = false; });
    });
  }

  // ---- Events ----
  const seen = new Set();
  const send = (name, params) => window.gtag('event', name, params);
  const place = (link) => {
    const box = link.closest('.site-head, .hero, #price');
    return !box ? 'other' : box.classList.contains('site-head') ? 'header' : box.classList.contains('hero') ? 'hero' : 'price';
  };

  // The main one: a press on any of the Download buttons, which lead to the releases on GitHub.
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.includes('PerVolume-macOS/releases')) send('download_click', { button_place: place(link) });
    else if (href === '#install') send('install_click', { link_place: place(link) === 'header' ? 'header' : 'hero' });
  });

  // Which questions people open: the question itself is the value.
  document.querySelectorAll('.faq details').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) send('faq_open', { faq_question: item.querySelector('summary').textContent.trim().slice(0, 100) });
    });
  });

  // First touch of the live panel counts once.
  const panel = document.querySelector('.panel');
  if (panel) {
    const first = (action) => {
      if (seen.has('demo')) return;
      seen.add('demo');
      send('demo_play', { demo_action: action });
    };
    panel.addEventListener('input', (event) => {
      if (event.target.matches('input')) first('slider');
    });
    panel.addEventListener('click', (event) => {
      if (event.target.closest('.app-row')) first('row');
    });
  }

  // Half of the price section came into view, once. A scroll check, not IntersectionObserver, so that a jump
  // past the section (End key, scrollbar) counts as well.
  const price = document.querySelector('#price');
  if (price) {
    const reached = () => {
      if (seen.has('price')) return;
      const box = price.getBoundingClientRect();
      const visible = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
      if (visible < box.height / 2 && box.bottom > innerHeight) return;
      seen.add('price');
      window.removeEventListener('scroll', reached);
      send('price_view');
    };
    window.addEventListener('scroll', reached, { passive: true });
    reached();
  }
})();
