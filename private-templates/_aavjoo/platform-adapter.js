// Pratham platform adapter - bridges all Aavjoo templates to Pratham Invitation
(function () {
  var AT = window.AavjooTemplate;
  if (!AT) return;

  var match = /[#&]platform=([A-Za-z0-9_-]+)/.exec(location.hash);
  if (!match) return; // Stand-alone / demo mode

  var payload;
  try {
    var b64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    payload = JSON.parse(decodeURIComponent(escape(atob(b64))));
  } catch (_) {
    return;
  }

  function deepMerge(base, over) {
    if (Array.isArray(base) || Array.isArray(over)) return over !== undefined ? over : base;
    if (typeof base !== 'object' || base === null) return over !== undefined ? over : base;
    if (typeof over !== 'object' || over === null) return base;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = deepMerge(base[k], over[k]); });
    Object.keys(over).forEach(function (k) { if (!(k in base)) out[k] = over[k]; });
    return out;
  }

  var event = payload.event || {};
  var overrides = payload.sectionOverrides || {};

  AT.commonLink = !!event.commonLink;
  AT.hasPublished = event.status !== 'draft';
  AT.guestName = (payload.guest && (payload.guest.name || payload.guest.greeting)) || '';
  AT.hideNameField = !!AT.guestName;

  var cfg = deepMerge(AT.DEFAULTS, overrides.__templateConfig || {});

  if (!overrides.__templateConfig) {
    if (Array.isArray(event.hostNames) && event.hostNames.length >= 2) {
      cfg.bride = Object.assign({}, cfg.bride, { first: event.hostNames[0], full: event.hostNames[0] });
      cfg.groom = Object.assign({}, cfg.groom, { first: event.hostNames[1], full: event.hostNames[1] });
    }
    if (event.date) cfg.date = event.date;
  }

  AT.config = cfg;
  AT.platform = true;
  if (typeof AT.syncDerived === 'function') AT.syncDerived();

  AT.platformHash = function () {
    var next = Object.assign({}, payload, {
      sectionOverrides: Object.assign({}, overrides, {
        __templateConfig: JSON.parse(JSON.stringify(AT.config)),
      }),
    });
    var json = JSON.stringify(next);
    var b64 = btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return '#platform=' + b64;
  };

  window.parent.postMessage({ type: 'sutra:mode', mode: AT.mode }, '*');

  if (AT.mode === 'edit') {
    AT.save = function () {
      if (typeof AT.syncDerived === 'function') AT.syncDerived();
      window.parent.postMessage(
        { type: 'sutra:save', config: JSON.parse(JSON.stringify(AT.config)) }, '*'
      );
      return true;
    };

    if (event.id) {
      AT.uploadUrl = '/api/invitations/' + encodeURIComponent(event.id) + '/media';
      AT.audioUploadUrl = '/api/invitations/' + encodeURIComponent(event.id) + '/audio';
    }
  }
})();
