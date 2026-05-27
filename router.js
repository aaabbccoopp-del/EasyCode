/* ===========================
   Router — Hash-based routing
   No leading slashes (GitHub Pages safe)
   =========================== */
const Router = (() => {
  const routes = {};
  let currentPage = null;

  function getHash() {
    const hash = window.location.hash.replace('#', '').trim();
    if (!hash) return 'home';
    return hash.split('?')[0];
  }

  function getParams() {
    const hash = window.location.hash.replace('#', '');
    const qIndex = hash.indexOf('?');
    if (qIndex === -1) return {};
    const params = {};
    hash.slice(qIndex + 1).split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return params;
  }

  function navigate(page, params) {
    let hash = page;
    if (params && Object.keys(params).length) {
      const query = Object.entries(params).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
      hash += '?' + query;
    }
    window.location.hash = hash;
  }

  function resolve() {
    const page = getHash();
    const params = getParams();

    // Update active nav link
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page || el.getAttribute('href') === '#' + page);
    });

    // Close mobile menu
    document.getElementById('mobileMenu')?.classList.remove('open');

    if (routes[page]) {
      currentPage = page;
      routes[page](params);
    } else if (routes['home']) {
      routes['home'](params);
    }
  }

  function register(page, handler) {
    routes[page] = handler;
  }

  window.addEventListener('hashchange', resolve);

  return { navigate, resolve, register, getParams, getHash };
})();
