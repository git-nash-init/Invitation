// Agni - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "kabir-weds-anaya",
  "template": "agni",
  "groom": {
    "first": "Kabir",
    "full": "Kabir Malhotra",
    "parents": "Son of Mrs. Ritu & Mr. Arjun Malhotra"
  },
  "bride": {
    "first": "Anaya",
    "full": "Anaya Iyer",
    "parents": "Daughter of Mrs. Lakshmi & Mr. Venkat Iyer"
  },
  "lead": "groom",
  "invocation": "॥ ॐ ॥",
  "invocationMeaning": "Seven steps, seven promises",
  "hosts": "With joy, the Malhotra & Iyer families",
  "message": "invite you to witness seven vows taken around the sacred fire.",
  "date": "2026-11-28T18:00:00+05:30",
  "city": "New Delhi",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "devanagari": "हल्दी",
      "start": "2026-11-27T11:00:00+05:30",
      "venue": "Malhotra Residence",
      "address": "Golf Links, New Delhi 110003",
      "dress": "Yellow"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "devanagari": "संगीत",
      "start": "2026-11-27T19:30:00+05:30",
      "venue": "The Lodhi",
      "address": "Lodhi Road, New Delhi 110003",
      "dress": "Cocktail"
    },
    {
      "kind": "phere",
      "name": "Pheras",
      "devanagari": "फेरे",
      "start": "2026-11-28T18:00:00+05:30",
      "venue": "Sunder Nursery",
      "address": "Mathura Road, Nizamuddin, New Delhi 110013",
      "note": "Muhurat at 6:42 pm"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "devanagari": "स्वागत",
      "start": "2026-11-29T20:00:00+05:30",
      "venue": "The Imperial",
      "address": "Janpath, Connaught Place, New Delhi 110001",
      "dress": "Formal"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2026-11-10T00:00:00+05:30",
    "contact": "Malhotra family"
  },
  "closing": "Come for the vows, stay for the dancing.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/sajna.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "agni",
    templateId: "agni",
    defaultMusic: "../music/sajna.m4a",
    mode: mode,
    trial: trial,
    DEFAULTS: DEFAULTS,
    config: JSON.parse(JSON.stringify(DEFAULTS)),
    syncDerived: function () {
      var c = this.config;
      var b = (c.bride && c.bride.first) || 'Bride';
      var g = (c.groom && c.groom.first) || 'Groom';
      c.brideName = b;
      c.groomName = g;
      c.title = (c.lead === 'bride' ? b + ' & ' + g : g + ' & ' + b);
      c.hostNames = [b, g];
      if (c.date) c.eventISO = c.date;
    }
  };
  AT.syncDerived();
  window.AavjooTemplate = AT;
})();
