// Pratham Invitation runtime & full-featured editor bridge for all 24 Aavjoo templates.
(function () {
  'use strict';

  var AT = window.AavjooTemplate;
  if (!AT) return;

  var host = window.__AavjooHost && window.__AavjooHost.boot();
  if (!host) return;

  var React = host.React;
  var ReactDOMClient = host.ReactDOMClient;
  var InviteRenderer = host.InviteRenderer;
  var musicCatalog = host.musicCatalog;

  // Normalize music config so both Aavjoo string ("file:/music/x.mp3") and
  // Pratham object ({ enabled, src, volume }) work seamlessly.
  function resolveInviteForRender(cfg) {
    var copy = JSON.parse(JSON.stringify(cfg));
    if (AT.platform) {
      copy.noBranding = true;
    }
    // Resolve music field for InviteRenderer's useAudio hook
    if (copy.music && typeof copy.music === 'object') {
      if (copy.music.enabled === false) {
        copy.music = '';
      } else if (copy.music.src) {
        copy.music = copy.music.src;
      } else {
        copy.music = AT.defaultMusic || '';
      }
    } else if (!copy.music) {
      copy.music = AT.defaultMusic || '';
    }
    if (Array.isArray(copy.gallery)) {
      copy.gallery = copy.gallery.map(function (src) {
        if (typeof src === 'string' && src.startsWith('/art/')) return '../_aavjoo' + src;
        return src;
      });
    }
    if (Array.isArray(copy.events)) {
      copy.events = copy.events.map(function (ev) {
        if (ev && typeof ev.image === 'string' && ev.image.startsWith('/art/')) {
          return Object.assign({}, ev, { image: '../_aavjoo' + ev.image });
        }
        return ev;
      });
    }
    return copy;
  }

  // Convert ISO string like "2027-02-20T19:30:00+05:30" to <input type="datetime-local"> value
  function toLocalInput(iso) {
    if (!iso) return '';
    var m = String(iso).match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
    return m ? m[1] : '';
  }

  function fromLocalInput(val, fallback) {
    if (!val) return fallback || '';
    return val.length === 16 ? val + ':00+05:30' : val;
  }

  function toDateInput(iso) {
    if (!iso) return '';
    var m = String(iso).match(/^(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : '';
  }

  // ---- Interactive Editor Modal (for ?edit=1) --------------------------------
  var TABS = [
    { id: 'cover', label: 'Couple & Date' },
    { id: 'blessing', label: 'Families & Blessing' },
    { id: 'events', label: 'Functions' },
    { id: 'gallery', label: 'Photos' },
    { id: 'rsvp', label: 'RSVP & Sections' },
    { id: 'closing', label: 'Ending & Style' }
  ];

  var EVENT_KINDS = [
    'haldi', 'mehndi', 'sangeet', 'jaggo', 'baraat',
    'phere', 'muhurtham', 'anandkaraj', 'nikah', 'walima',
    'engagement', 'reception', 'other'
  ];

  var SECTION_MAP = {
    cover: 'cover',
    blessing: 'blessing',
    scratch: 'cover',
    countdown: 'rsvp',
    events: 'events',
    gallery: 'gallery',
    rsvp: 'rsvp',
    closing: 'closing'
  };

  function EditorModal(props) {
    var cfg = props.config;
    var activeTab = props.tab;
    var setTab = props.setTab;
    var onUpdate = props.onUpdate;
    var onClose = props.onClose;

    function patch(fn) {
      var next = JSON.parse(JSON.stringify(cfg));
      fn(next);
      onUpdate(next);
    }

    function pickPhoto(cb) {
      if (window.EditorKit && typeof window.EditorKit.pickPhoto === 'function') {
        window.EditorKit.pickPhoto(AT.uploadUrl, cb);
      }
    }

    var hiddenSet = new Set(Array.isArray(cfg.hide) ? cfg.hide : []);
    function toggleHide(key, show) {
      patch(function (c) {
        var arr = Array.isArray(c.hide) ? c.hide.slice() : [];
        if (show) arr = arr.filter(function (x) { return x !== key; });
        else if (arr.indexOf(key) === -1) arr.push(key);
        c.hide = arr;
      });
    }

    var body = null;
    if (activeTab === 'cover') {
      body = React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'aav-row2' },
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Bride first name'),
            React.createElement('input', {
              value: (cfg.bride && cfg.bride.first) || '',
              onChange: function (e) { patch(function (c) { c.bride = c.bride || {}; c.bride.first = e.target.value; }); }
            })
          ),
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Groom first name'),
            React.createElement('input', {
              value: (cfg.groom && cfg.groom.first) || '',
              onChange: function (e) { patch(function (c) { c.groom = c.groom || {}; c.groom.first = e.target.value; }); }
            })
          )
        ),
        React.createElement('div', { className: 'aav-row2' },
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Bride full name'),
            React.createElement('input', {
              value: (cfg.bride && cfg.bride.full) || '',
              onChange: function (e) { patch(function (c) { c.bride = c.bride || {}; c.bride.full = e.target.value; }); }
            })
          ),
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Groom full name'),
            React.createElement('input', {
              value: (cfg.groom && cfg.groom.full) || '',
              onChange: function (e) { patch(function (c) { c.groom = c.groom || {}; c.groom.full = e.target.value; }); }
            })
          )
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Bride parents line'),
          React.createElement('input', {
            value: (cfg.bride && cfg.bride.parents) || '',
            onChange: function (e) { patch(function (c) { c.bride = c.bride || {}; c.bride.parents = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Groom parents line'),
          React.createElement('input', {
            value: (cfg.groom && cfg.groom.parents) || '',
            onChange: function (e) { patch(function (c) { c.groom = c.groom || {}; c.groom.parents = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-row2' },
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Name order'),
            React.createElement('select', {
              value: cfg.lead || 'groom',
              onChange: function (e) { patch(function (c) { c.lead = e.target.value; }); }
            },
              React.createElement('option', { value: 'groom' }, 'Groom first'),
              React.createElement('option', { value: 'bride' }, 'Bride first')
            )
          ),
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Language'),
            React.createElement('select', {
              value: cfg.lang || 'en',
              onChange: function (e) { patch(function (c) { c.lang = e.target.value; }); }
            },
              React.createElement('option', { value: 'en' }, 'English'),
              React.createElement('option', { value: 'hi' }, 'हिन्दी (Hindi)'),
              React.createElement('option', { value: 'gu' }, 'ગુજરાતી (Gujarati)')
            )
          )
        ),
        React.createElement('div', { className: 'aav-row2' },
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'Main date & time'),
            React.createElement('input', {
              type: 'datetime-local',
              value: toLocalInput(cfg.date),
              onChange: function (e) { patch(function (c) { c.date = fromLocalInput(e.target.value, c.date); }); }
            })
          ),
          React.createElement('div', { className: 'aav-field' },
            React.createElement('label', null, 'City / Venue'),
            React.createElement('input', {
              value: cfg.city || '',
              onChange: function (e) { patch(function (c) { c.city = e.target.value; }); }
            })
          )
        )
      );
    } else if (activeTab === 'blessing') {
      body = React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Sacred invocation'),
          React.createElement('input', {
            value: cfg.invocation || '',
            onChange: function (e) { patch(function (c) { c.invocation = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Invocation subtitle'),
          React.createElement('input', {
            value: cfg.invocationMeaning || '',
            onChange: function (e) { patch(function (c) { c.invocationMeaning = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Host families'),
          React.createElement('input', {
            value: cfg.hosts || '',
            onChange: function (e) { patch(function (c) { c.hosts = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Invitation message'),
          React.createElement('textarea', {
            rows: 3,
            value: cfg.message || '',
            onChange: function (e) { patch(function (c) { c.message = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-toggle-row' },
          React.createElement('span', null, 'Show Families & Blessing section'),
          React.createElement('input', {
            type: 'checkbox',
            checked: !cfg.hideFamilies,
            onChange: function (e) { patch(function (c) { c.hideFamilies = !e.target.checked; }); }
          })
        )
      );
    } else if (activeTab === 'events') {
      var evList = Array.isArray(cfg.events) ? cfg.events : [];
      body = React.createElement(React.Fragment, null,
        evList.map(function (ev, idx) {
          return React.createElement('div', { key: idx, className: 'aav-card-box' },
            React.createElement('div', { className: 'aav-card-head' },
              React.createElement('span', null, (ev.name || ('Function ' + (idx + 1)))),
              evList.length > 1 && React.createElement('button', {
                type: 'button',
                className: 'aav-btn-danger',
                onClick: function () {
                  patch(function (c) { c.events.splice(idx, 1); });
                }
              }, 'Remove')
            ),
            React.createElement('div', { className: 'aav-row2' },
              React.createElement('div', { className: 'aav-field' },
                React.createElement('label', null, 'Function name'),
                React.createElement('input', {
                  value: ev.name || '',
                  onChange: function (e) { patch(function (c) { c.events[idx].name = e.target.value; }); }
                })
              ),
              React.createElement('div', { className: 'aav-field' },
                React.createElement('label', null, 'Category'),
                React.createElement('select', {
                  value: ev.kind || 'other',
                  onChange: function (e) { patch(function (c) { c.events[idx].kind = e.target.value; }); }
                }, EVENT_KINDS.map(function (k) {
                  return React.createElement('option', { key: k, value: k }, k);
                }))
              )
            ),
            React.createElement('div', { className: 'aav-row2' },
              React.createElement('div', { className: 'aav-field' },
                React.createElement('label', null, 'Date & Time'),
                React.createElement('input', {
                  type: 'datetime-local',
                  value: toLocalInput(ev.start),
                  onChange: function (e) { patch(function (c) { c.events[idx].start = fromLocalInput(e.target.value, c.events[idx].start); }); }
                })
              ),
              React.createElement('div', { className: 'aav-field' },
                React.createElement('label', null, 'Dress code'),
                React.createElement('input', {
                  value: ev.dress || '',
                  placeholder: 'Optional',
                  onChange: function (e) { patch(function (c) { c.events[idx].dress = e.target.value; }); }
                })
              )
            ),
            React.createElement('div', { className: 'aav-field' },
              React.createElement('label', null, 'Venue'),
              React.createElement('input', {
                value: ev.venue || '',
                onChange: function (e) { patch(function (c) { c.events[idx].venue = e.target.value; }); }
              })
            ),
            React.createElement('div', { className: 'aav-field' },
              React.createElement('label', null, 'Address'),
              React.createElement('input', {
                value: ev.address || '',
                onChange: function (e) { patch(function (c) { c.events[idx].address = e.target.value; }); }
              })
            ),
            React.createElement('div', { className: 'aav-field' },
              React.createElement('label', null, 'Google Maps link (optional)'),
              React.createElement('input', {
                type: 'url',
                value: ev.mapUrl || '',
                placeholder: 'https://maps.app.goo.gl/...',
                onChange: function (e) { patch(function (c) { c.events[idx].mapUrl = e.target.value; }); }
              })
            ),
            React.createElement('div', { className: 'aav-field' },
              React.createElement('label', null, 'Note (optional)'),
              React.createElement('input', {
                value: ev.note || '',
                onChange: function (e) { patch(function (c) { c.events[idx].note = e.target.value; }); }
              })
            )
          );
        }),
        React.createElement('button', {
          type: 'button',
          className: 'aav-btn-primary',
          onClick: function () {
            patch(function (c) {
              c.events = c.events || [];
              c.events.push({
                kind: 'other',
                name: 'Celebration',
                start: c.date || '2027-02-20T19:00:00+05:30',
                venue: c.city || 'Venue',
                address: '',
                dress: '',
                note: ''
              });
            });
          }
        }, '+ Add another function')
      );
    } else if (activeTab === 'gallery') {
      var photos = Array.isArray(cfg.gallery) ? cfg.gallery : [];
      body = React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'aav-toggle-row' },
          React.createElement('span', null, 'Show Photo Gallery'),
          React.createElement('input', {
            type: 'checkbox',
            checked: !hiddenSet.has('gallery'),
            onChange: function (e) { toggleHide('gallery', e.target.checked); }
          })
        ),
        React.createElement('div', { className: 'aav-gallery-grid' },
          photos.map(function (src, i) {
            var resolved = src.startsWith('/art/') ? '../_aavjoo' + src : src;
            return React.createElement('div', { key: i, className: 'aav-gallery-item' },
              React.createElement('img', { src: resolved, alt: 'Photo ' + (i + 1) }),
              React.createElement('div', { className: 'aav-gallery-actions' },
                React.createElement('button', {
                  type: 'button',
                  className: 'aav-btn-sm',
                  onClick: function () {
                    pickPhoto(function (url) {
                      patch(function (c) { c.gallery[i] = url; });
                    });
                  }
                }, 'Replace'),
                photos.length > 1 && React.createElement('button', {
                  type: 'button',
                  className: 'aav-btn-danger',
                  onClick: function () {
                    patch(function (c) { c.gallery.splice(i, 1); });
                  }
                }, '×')
              )
            );
          })
        ),
        React.createElement('button', {
          type: 'button',
          className: 'aav-btn-primary',
          onClick: function () {
            pickPhoto(function (url) {
              patch(function (c) {
                c.gallery = c.gallery || [];
                c.gallery.push(url);
              });
            });
          }
        }, '+ Upload a new photo')
      );
    } else if (activeTab === 'rsvp') {
      body = React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'aav-toggle-row' },
          React.createElement('span', null, 'Save the Date scratch / wheel card'),
          React.createElement('input', {
            type: 'checkbox',
            checked: !hiddenSet.has('scratch'),
            onChange: function (e) { toggleHide('scratch', e.target.checked); }
          })
        ),
        React.createElement('div', { className: 'aav-toggle-row' },
          React.createElement('span', null, 'Live Countdown timer'),
          React.createElement('input', {
            type: 'checkbox',
            checked: !hiddenSet.has('countdown'),
            onChange: function (e) { toggleHide('countdown', e.target.checked); }
          })
        ),
        React.createElement('div', { className: 'aav-toggle-row' },
          React.createElement('span', null, 'RSVP form'),
          React.createElement('input', {
            type: 'checkbox',
            checked: !hiddenSet.has('rsvp'),
            onChange: function (e) { toggleHide('rsvp', e.target.checked); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'RSVP deadline'),
          React.createElement('input', {
            type: 'date',
            value: toDateInput(cfg.rsvp && cfg.rsvp.by),
            onChange: function (e) {
              patch(function (c) {
                c.rsvp = c.rsvp || {};
                c.rsvp.by = e.target.value ? (e.target.value + 'T00:00:00+05:30') : '';
              });
            }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'RSVP contact name'),
          React.createElement('input', {
            value: (cfg.rsvp && cfg.rsvp.contact) || '',
            onChange: function (e) { patch(function (c) { c.rsvp = c.rsvp || {}; c.rsvp.contact = e.target.value; }); }
          })
        )
      );
    } else if (activeTab === 'closing') {
      var tracks = (musicCatalog && musicCatalog.x) || [];
      var currentMusic = (cfg.music && typeof cfg.music === 'object') ? (cfg.music.src || '') : (cfg.music || '');
      body = React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Closing blessing'),
          React.createElement('textarea', {
            rows: 2,
            value: cfg.closing || '',
            onChange: function (e) { patch(function (c) { c.closing = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Wedding hashtag'),
          React.createElement('input', {
            value: cfg.hashtag || '',
            placeholder: '#BrideWedsGroom',
            onChange: function (e) { patch(function (c) { c.hashtag = e.target.value; }); }
          })
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Script font'),
          React.createElement('select', {
            value: cfg.scriptFont || '',
            onChange: function (e) { patch(function (c) { c.scriptFont = e.target.value || undefined; }); }
          },
            React.createElement('option', { value: '' }, 'Template default'),
            React.createElement('option', { value: 'pinyon' }, 'Pinyon Script'),
            React.createElement('option', { value: 'great-vibes' }, 'Great Vibes'),
            React.createElement('option', { value: 'parisienne' }, 'Parisienne'),
            React.createElement('option', { value: 'alex-brush' }, 'Alex Brush'),
            React.createElement('option', { value: 'dancing' }, 'Dancing Script')
          )
        ),
        React.createElement('div', { className: 'aav-field' },
          React.createElement('label', null, 'Bundled template song'),
          React.createElement('select', {
            value: currentMusic,
            onChange: function (e) {
              var val = e.target.value;
              patch(function (c) {
                c.music = { enabled: true, src: val, volume: 0.6 };
              });
            }
          },
            React.createElement('option', { value: AT.defaultMusic || '' }, 'Template default song'),
            tracks.map(function (tr) {
              return React.createElement('option', { key: tr.id, value: tr.id }, tr.name + ' — ' + tr.mood);
            })
          )
        )
      );
    }

    return React.createElement('div', { className: 'aav-modal-backdrop', onClick: onClose },
      React.createElement('div', { className: 'aav-modal', onClick: function (e) { e.stopPropagation(); } },
        React.createElement('div', { className: 'aav-modal-head' },
          React.createElement('h3', null, 'Edit invitation'),
          React.createElement('button', { type: 'button', className: 'aav-modal-close', onClick: onClose, 'aria-label': 'Close' }, '×')
        ),
        React.createElement('div', { className: 'aav-modal-tabs' },
          TABS.map(function (tb) {
            return React.createElement('button', {
              key: tb.id,
              type: 'button',
              className: 'aav-tab' + (activeTab === tb.id ? ' is-active' : ''),
              onClick: function () { setTab(tb.id); }
            }, tb.label);
          })
        ),
        React.createElement('div', { className: 'aav-modal-body' }, body)
      )
    );
  }

  // ---- Root App Component ----------------------------------------------------
  function RootApp() {
    var cfgState = React.useState(function () { return AT.config; });
    var cfg = cfgState[0], setCfg = cfgState[1];
    var modalTabState = React.useState(null);
    var modalTab = modalTabState[0], setModalTab = modalTabState[1];
    var saveTimerRef = React.useRef(null);

    function applyUpdate(nextCfg) {
      AT.config = nextCfg;
      if (typeof AT.syncDerived === 'function') AT.syncDerived();
      setCfg(nextCfg);
      if (AT.mode === 'edit' && typeof AT.save === 'function') {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(function () {
          Promise.resolve(AT.save()).then(function (ok) {
            if (ok !== false) document.dispatchEvent(new CustomEvent('sutra:saved'));
          });
        }, 400);
      }
    }

    React.useEffect(function () {
      AT.reRender = function () {
        setCfg(JSON.parse(JSON.stringify(AT.config)));
      };
      AT.openEditorTab = function (tabId) {
        setModalTab(SECTION_MAP[tabId] || 'cover');
      };
    }, []);

    // In edit mode, decorate [data-edit] sections with section edit buttons and
    // wire [data-pick-photo] onto gallery images so clicking any photo uploads directly.
    React.useEffect(function () {
      if (AT.mode !== 'edit') return;
      document.documentElement.classList.add('aav-editing');

      function decorate() {
        document.querySelectorAll('[data-edit]').forEach(function (sec) {
          var id = sec.getAttribute('data-edit');
          if (!id) return;
          sec.classList.add('aav-edit-section');
          if (!sec.querySelector(':scope > .aav-sec-btn')) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'aav-sec-btn';
            btn.setAttribute('data-no-wording', '');
            btn.textContent = 'Edit ' + (sec.getAttribute('data-label') || id);
            btn.addEventListener('click', function (ev) {
              ev.preventDefault();
              ev.stopPropagation();
              setModalTab(SECTION_MAP[id] || 'cover');
            });
            sec.appendChild(btn);
          }
        });

        // Wire gallery images for direct click-to-upload with Pratham photo-pick.js
        var gal = document.querySelector('[data-edit="gallery"]');
        if (gal) {
          var imgs = gal.querySelectorAll('img');
          imgs.forEach(function (img, idx) {
            if (!img.hasAttribute('data-pick-photo')) {
              img.setAttribute('data-pick-photo', 'gallery.' + idx);
              img.title = 'Click to replace photo';
            }
          });
        }
      }

      decorate();
      var mo = new MutationObserver(decorate);
      mo.observe(document.body, { childList: true, subtree: true });
      return function () { mo.disconnect(); };
    }, [cfg]);

    var renderedInvite = React.useMemo(function () {
      return resolveInviteForRender(cfg);
    }, [cfg]);

    var children = [
      React.createElement(InviteRenderer, {
        key: 'inv',
        invite: renderedInvite,
        editing: AT.mode === 'edit'
      })
    ];

    // Guest greeting banner on cover in personalised guest mode
    if (AT.mode === 'view' && AT.guestName && !AT.commonLink) {
      children.push(
        React.createElement('div', {
          key: 'guest-banner',
          'data-no-wording': true,
          style: {
            position: 'fixed',
            top: '14px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 55,
            pointerEvents: 'none',
            padding: '7px 16px',
            borderRadius: '999px',
            background: 'rgba(24, 14, 10, 0.72)',
            color: '#fff8ec',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.02em',
            backdropFilter: 'blur(8px)',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 20px rgba(0,0,0,0.28)'
          }
        }, 'Invitation for ' + AT.guestName)
      );
    }

    if (AT.mode === 'edit') {
      children.push(
        React.createElement('button', {
          key: 'fab',
          type: 'button',
          className: 'aav-fab-edit',
          'data-no-wording': true,
          onClick: function () { setModalTab('cover'); }
        }, '✎ Edit details')
      );
      if (modalTab) {
        children.push(
          React.createElement(EditorModal, {
            key: 'modal',
            config: cfg,
            tab: modalTab,
            setTab: setModalTab,
            onUpdate: applyUpdate,
            onClose: function () { setModalTab(null); }
          })
        );
      }
    }

    return React.createElement(React.Fragment, null, children);
  }

  function mountAll() {
    var rootEl = document.getElementById('aavjoo-root');
    if (!rootEl) return;
    ReactDOMClient.createRoot(rootEl).render(React.createElement(RootApp));

    // Mount Pratham's shared toolbar in edit or preview mode
    if ((AT.mode === 'edit' || AT.mode === 'preview') && window.BalconyToolbar) {
      window.BalconyToolbar.mount({
        mode: AT.mode,
        trial: AT.trial,
        platform: AT.platform,
        hasPublished: AT.hasPublished,
        save: function () { return typeof AT.save === 'function' ? AT.save() : true; },
        reset: function () {
          AT.config = JSON.parse(JSON.stringify(AT.DEFAULTS));
          if (typeof AT.syncDerived === 'function') AT.syncDerived();
          if (typeof AT.reRender === 'function') AT.reRender();
          if (typeof AT.save === 'function') return AT.save();
        },
        finalize: function () {
          if (typeof AT.save === 'function') AT.save();
          if (AT.platform) window.parent.postMessage({ type: 'sutra:finalize' }, '*');
        },
        platformHash: AT.platformHash
      });
    }

    // Mount Pratham's music selector in edit mode
    if (AT.mode === 'edit' && window.BalconyMusic) {
      window.BalconyMusic.mount(AT);
    }

    // Notify parent frame we are ready
    if (AT.platform) {
      window.parent.postMessage({ type: 'sutra:ready' }, '*');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
