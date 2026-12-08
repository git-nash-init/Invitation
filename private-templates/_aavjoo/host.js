// Self-hosted Turbopack module host & Pratham Invitation shims for Aavjoo templates.
(function () {
  'use strict';

  if (typeof globalThis.process === 'undefined') {
    globalThis.process = { env: { NODE_ENV: 'production' } };
  }

  var vendor = window.__AavjooVendor;
  if (!vendor) {
    console.error('[AavjooHost] Missing window.__AavjooVendor');
    return;
  }

  var React = vendor.React;
  var ReactDOM = vendor.ReactDOM;
  var ReactDOMClient = vendor.ReactDOMClient;
  var JsxRuntime = vendor.JsxRuntime;

  var factories = new Map();
  var cache = new Map();

  function parseExports(bindings) {
    var out = {};
    var i = 0;
    while (i < bindings.length) {
      var name = bindings[i];
      var second = bindings[i + 1];
      if (typeof second === 'function') {
        Object.defineProperty(out, name, { enumerable: true, configurable: true, get: second });
        i += 2;
      } else {
        out[name] = bindings[i + 2];
        i += 3;
      }
    }
    return out;
  }

  function requireMod(id) {
    var key = String(id);
    if (cache.has(key)) return cache.get(key);
    var fn = factories.get(key);
    if (!fn) {
      console.warn('[AavjooHost] Missing module:', key);
      var empty = {};
      cache.set(key, empty);
      return empty;
    }
    var exportsObj = {};
    cache.set(key, exportsObj);
    var ctx = {
      i: function (depId) { return requireMod(depId); },
      s: function (bindings, targetId) {
        var tid = targetId !== undefined ? String(targetId) : key;
        var parsed = parseExports(bindings);
        var target = cache.get(tid);
        if (!target) {
          target = {};
          cache.set(tid, target);
        }
        var descs = Object.getOwnPropertyDescriptors(parsed);
        Object.defineProperties(target, descs);
        if (tid === key) exportsObj = target;
      },
      r: function () {}
    };
    fn(ctx);
    return cache.get(key) || exportsObj;
  }

  // Intercept TURBOPACK.push
  function registerPush(arr) {
    if (!Array.isArray(arr)) return;
    var i = 1;
    while (i < arr.length) {
      var ids = [];
      while (i < arr.length && typeof arr[i] !== 'function') {
        ids.push(String(arr[i]));
        i++;
      }
      var fn = arr[i];
      i++;
      if (typeof fn === 'function') {
        for (var j = 0; j < ids.length; j++) {
          factories.set(ids[j], fn);
        }
      }
    }
  }

  var existing = globalThis.TURBOPACK || [];
  for (var k = 0; k < existing.length; k++) registerPush(existing[k]);
  globalThis.TURBOPACK = {
    push: function (arr) { registerPush(arr); }
  };

  // ---- Built-in & Pratham shim modules -------------------------------------
  function resolveArtUrl(src) {
    if (!src) return '';
    if (typeof src !== 'string') return src;
    if (src.startsWith('/art/')) return '../_aavjoo' + src;
    if (src.startsWith('art/')) return '../_aavjoo/' + src;
    return src;
  }

  function LocalImage(props) {
    var rest = Object.assign({}, props);
    var src = resolveArtUrl(rest.src);
    var fill = !!rest.fill;
    delete rest.fill;
    delete rest.priority;
    delete rest.sizes;
    delete rest.unoptimized;
    delete rest.quality;
    delete rest.loader;
    delete rest.placeholder;
    delete rest.blurDataURL;
    rest.src = src;
    if (fill) {
      rest.style = Object.assign(
        { position: 'absolute', height: '100%', width: '100%', inset: '0px', color: 'transparent' },
        rest.style || {}
      );
    }
    return React.createElement('img', rest);
  }

  function LocalLink(props) {
    var href = props.href || '#';
    // When running on Pratham Invitation platform, hide the template's own brand link
    // because Pratham's official #pratham-credit footer is injected by the server.
    if (href === '/' && window.AavjooTemplate && window.AavjooTemplate.platform) {
      return null;
    }
    var rest = Object.assign({}, props);
    if (href === '/') {
      return React.createElement('span', { className: rest.className, style: rest.style }, rest.children);
    }
    return React.createElement('a', rest);
  }

  cache.set('43476', JsxRuntime);
  cache.set('71645', React);
  cache.set('74080', ReactDOM);
  cache.set('47167', {});
  cache.set('18566', {
    useRouter: function () { return { push: function () {}, replace: function () {}, back: function () {} }; },
    usePathname: function () { return location.pathname; },
    useSearchParams: function () { return new URLSearchParams(location.search); }
  });
  cache.set('95187', {
    createServerReference: function () { return async function () { return { error: 'offline' }; }; },
    callServer: async function () { return {}; },
    findSourceMapURL: function () { return null; }
  });
  cache.set('22016', { default: LocalLink });
  cache.set('85437', { Image: LocalImage, default: LocalImage });
  cache.set('98194', { default: LocalImage });
  cache.set('9754', {
    B: {
      name: 'Pratham Invitation',
      url: '/',
      tagline: 'Interactive wedding invitations',
      hours: '9 am to 9 pm IST'
    },
    O: function (n) { return '₹' + n; },
    H: function (n) { return n > 0 ? '₹' + n : 'Free'; },
    x: function () { return '#'; }
  });

  // Override RSVP recording to bridge with Pratham's parent window (sutra:rsvp)
  cache.set('35605', {
    f: async function (data) {
      var AT = window.AavjooTemplate;
      if (!AT || !AT.platform) return { ok: true };
      var events = (AT.config && AT.config.events) || [];
      var selected = Array.isArray(data.functions) ? data.functions : [];
      var responses = events.map(function (ev, idx) {
        var attending = data.coming && (events.length <= 1 || selected.indexOf(ev.name) !== -1 || selected.length === 0);
        return {
          rsvpEventId: String(idx),
          status: attending ? 'attending' : 'not-attending',
          guestCount: attending ? (Number(data.guests) || 1) : null
        };
      });
      if (!responses.length) {
        responses.push({
          rsvpEventId: '0',
          status: data.coming ? 'attending' : 'not-attending',
          guestCount: data.coming ? (Number(data.guests) || 1) : null
        });
      }
      window.parent.postMessage({
        type: 'sutra:rsvp',
        name: data.name || '',
        contact: '',
        message: data.note || '',
        responses: responses
      }, '*');
      return { ok: true };
    }
  });

  window.__AavjooHost = {
    require: requireMod,
    resolveArtUrl: resolveArtUrl,
    boot: function () {
      // Patch music module (62383) so file:/music/... resolves to ../music/...
      var musicMod = requireMod(62383);
      if (musicMod && typeof musicMod.e === 'function') {
        var origResolve = musicMod.e;
        musicMod.e = function (v) {
          if (!v) return '';
          if (typeof v === 'object' && v.src) v = v.src;
          if (typeof v !== 'string') return '';
          if (v.startsWith('file:/music/')) return '../music/' + v.slice('file:/music/'.length);
          if (v.startsWith('/music/')) return '../music/' + v.slice('/music/'.length);
          return origResolve(v);
        };
      }

      // Patch shared UI module (50125) RSVP component for seamless Pratham platform mode
      var uiMod = requireMod(50125);
      var localesMod = requireMod(9442);
      var coupleMod = requireMod(67766);
      var rsvpMod = requireMod(35605);
      if (uiMod && uiMod.u) {
        var OrigRsvp = uiMod.u;
        uiMod.u = function PrathamRsvpWrapper(props) {
          var AT = window.AavjooTemplate;
          if (!AT || !AT.platform) {
            return React.createElement(OrigRsvp, props);
          }
          var invite = props.invite;
          var theme = props.theme;
          var ctx = localesMod.G();
          var t = ctx.t;
          var d = ctx.d;
          var pair = coupleMod.g(invite);
          var lead = pair[0];
          var partner = pair[1];
          var defaultName = (AT.guestName && !AT.commonLink) ? AT.guestName : '';
          var nameState = React.useState(defaultName);
          var name = nameState[0], setName = nameState[1];
          var guestsState = React.useState(2);
          var guests = guestsState[0], setGuests = guestsState[1];
          var comingState = React.useState('yes');
          var coming = comingState[0], setComing = comingState[1];
          var eventNames = (invite.events || []).map(function (ev) { return ev.name; });
          var pickedState = React.useState([]);
          var picked = pickedState[0], setPicked = pickedState[1];
          var pickErrState = React.useState(false);
          var pickErr = pickErrState[0], setPickErr = pickErrState[1];
          var noteState = React.useState('');
          var note = noteState[0], setNote = noteState[1];
          var sentState = React.useState(false);
          var sent = sentState[0], setSent = sentState[1];

          function onSubmit(e) {
            e.preventDefault();
            if (AT.mode === 'edit') return;
            if (coming === 'yes' && eventNames.length > 1 && picked.length === 0) {
              setPickErr(true);
              return;
            }
            var chosen = eventNames.length <= 1 ? eventNames : eventNames.filter(function (n) { return picked.indexOf(n) !== -1; });
            rsvpMod.f({
              slug: invite.slug,
              name: name,
              coming: coming === 'yes',
              guests: guests,
              functions: coming === 'yes' ? chosen : [],
              note: note
            });
            setSent(true);
          }

          var Title = theme.Title;
          return React.createElement('section', { className: theme.ui.section, id: 'rsvp' },
            React.createElement(uiMod.b, null,
              React.createElement(Title, { kicker: t.rsvpKicker, plain: invite.rsvpPlain }, invite.rsvpTitle || t.rsvpTitle),
              invite.rsvp && invite.rsvp.by && React.createElement('p', { className: 'mt-3 text-center text-[3.6cqw] ' + theme.ui.muted }, t.replyBy(d.dayMonthYear(invite.rsvp.by)))
            ),
            React.createElement(uiMod.b, { delay: 0.1 },
              React.createElement('form', { onSubmit: onSubmit, className: theme.ui.card + ' mt-8 space-y-[5cqw] p-[6cqw]' },
                React.createElement('div', { className: 'grid grid-cols-2 gap-[2.5cqw]' },
                  ['yes', 'no'].map(function (opt) {
                    return React.createElement('button', {
                      key: opt,
                      type: 'button',
                      onClick: function () { setComing(opt); },
                      'aria-pressed': coming === opt,
                      className: (coming === opt ? theme.ui.chipOn : theme.ui.chip) + ' py-[3cqw] text-[3.6cqw]'
                    }, opt === 'yes' ? t.accept : t.decline);
                  })
                ),
                !AT.hideNameField && React.createElement('label', { className: 'block' },
                  React.createElement('span', { className: 'inv-label text-[2.5cqw] opacity-70' }, t.yourName),
                  React.createElement('input', {
                    required: true,
                    value: name,
                    onChange: function (ev) { setName(ev.target.value); },
                    placeholder: t.namePlaceholder,
                    className: theme.ui.input + ' mt-2'
                  })
                ),
                coming === 'yes' && React.createElement(React.Fragment, null,
                  React.createElement('div', { className: 'flex items-center justify-between' },
                    React.createElement('span', { className: 'inv-label text-[2.5cqw] opacity-70' }, t.guests),
                    React.createElement('div', { className: 'flex items-center gap-[3cqw]' },
                      React.createElement('button', { type: 'button', 'aria-label': 'Fewer guests', onClick: function () { setGuests(function (g) { return Math.max(1, g - 1); }); }, className: theme.ui.chip + ' size-[9cqw] text-[5cqw] leading-none' }, '−'),
                      React.createElement('span', { className: 'inv-serif w-[6cqw] text-center text-[6cqw] tabular-nums' }, guests),
                      React.createElement('button', { type: 'button', 'aria-label': 'More guests', onClick: function () { setGuests(function (g) { return Math.min(12, g + 1); }); }, className: theme.ui.chip + ' size-[9cqw] text-[5cqw] leading-none' }, '+')
                    )
                  ),
                  eventNames.length > 1 && React.createElement('div', null,
                    React.createElement('span', { className: 'inv-label text-[2.5cqw] opacity-70' }, t.attendingAt),
                    React.createElement('p', { className: 'mt-1 text-[3cqw] ' + theme.ui.muted }, t.tapToPick),
                    React.createElement('div', { className: 'mt-2 flex flex-wrap gap-[2cqw]' },
                      eventNames.map(function (evName) {
                        var isOn = picked.indexOf(evName) !== -1;
                        return React.createElement('button', {
                          key: evName,
                          type: 'button',
                          onClick: function () {
                            setPickErr(false);
                            setPicked(function (prev) { return isOn ? prev.filter(function (x) { return x !== evName; }) : prev.concat([evName]); });
                          },
                          'aria-pressed': isOn,
                          className: (isOn ? theme.ui.chipOn : theme.ui.chip) + ' inline-flex items-center gap-[1.5cqw] px-[3.5cqw] py-[1.8cqw] text-[3.2cqw]'
                        }, evName);
                      })
                    ),
                    pickErr && React.createElement('p', { role: 'alert', className: 'mt-2 text-[3.2cqw] font-medium text-[#c0392b]' }, t.pickOne)
                  )
                ),
                React.createElement('label', { className: 'block' },
                  React.createElement('span', { className: 'inv-label text-[2.5cqw] opacity-70' }, t.note),
                  React.createElement('textarea', {
                    value: note,
                    onChange: function (ev) { setNote(ev.target.value); },
                    rows: 2,
                    placeholder: t.optional,
                    className: theme.ui.input + ' mt-2 resize-none'
                  })
                ),
                React.createElement('button', {
                  type: 'submit',
                  className: theme.ui.button + ' w-full justify-center py-[3.6cqw] text-[3.8cqw]'
                }, sent ? 'RSVP sent ✓' : 'Confirm RSVP'),
                sent && React.createElement('p', {
                  role: 'status',
                  className: 'rounded-[3cqw] bg-black/5 px-[4cqw] py-[3cqw] text-center text-[3.4cqw] leading-snug'
                }, 'Thank you! Your response for ' + lead.first + ' & ' + partner.first + ' has been saved.')
              )
            )
          );
        };
      }

      return {
        React: React,
        ReactDOMClient: ReactDOMClient,
        InviteRenderer: requireMod(23949).InviteRenderer,
        InvitePreview: requireMod(3583).InvitePreview,
        getDemoInvite: requireMod(16487).K,
        musicCatalog: requireMod(62383),
        themes: requireMod(47517).g
      };
    }
  };
})();
