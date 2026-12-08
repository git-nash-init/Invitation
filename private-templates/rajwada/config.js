// Rajwada - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "aarav-weds-meera",
  "template": "rajwada",
  "groom": {
    "first": "Aarav",
    "full": "Aarav Singh Rathore",
    "parents": "Son of Mrs. Kavita & Mr. Vikram Singh Rathore"
  },
  "bride": {
    "first": "Meera",
    "full": "Meera Shekhawat",
    "parents": "Daughter of Mrs. Sunita & Mr. Rajendra Singh Shekhawat"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Rathore & Shekhawat families",
  "message": "request the honour of your presence as we celebrate the union of our children, and seek your blessings as they begin their journey together.",
  "date": "2026-12-12T19:30:00+05:30",
  "city": "Udaipur, Rajasthan",
  "hashtag": "#AaravKiMeera",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "devanagari": "हल्दी",
      "start": "2026-12-11T10:00:00+05:30",
      "end": "2026-12-11T13:00:00+05:30",
      "venue": "The Courtyard, Jagmandir Palace",
      "address": "Jag Mandir, Lake Pichola, Udaipur, Rajasthan 313001",
      "dress": "Shades of yellow"
    },
    {
      "kind": "mehndi",
      "name": "Mehndi & Sangeet",
      "devanagari": "मेहंदी व संगीत",
      "start": "2026-12-11T18:30:00+05:30",
      "venue": "Zenana Mahal Lawns",
      "address": "City Palace Complex, Udaipur, Rajasthan 313001",
      "dress": "Festive greens & pinks",
      "note": "Dinner and folk performances to follow"
    },
    {
      "kind": "baraat",
      "name": "Baraat",
      "devanagari": "बारात",
      "start": "2026-12-12T17:00:00+05:30",
      "venue": "Gangaur Ghat",
      "address": "Gangaur Ghat, Udaipur, Rajasthan 313001",
      "dress": "Safas will be provided"
    },
    {
      "kind": "phere",
      "name": "Pheras",
      "devanagari": "फेरे",
      "start": "2026-12-12T19:30:00+05:30",
      "venue": "Manek Chowk, City Palace",
      "address": "City Palace Complex, Udaipur, Rajasthan 313001",
      "note": "Shubh muhurat at 8:14 pm"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "devanagari": "स्वागत समारोह",
      "start": "2026-12-13T20:00:00+05:30",
      "venue": "Durbar Hall, Fateh Prakash",
      "address": "City Palace Complex, Udaipur, Rajasthan 313001",
      "dress": "Black tie / Indian formal"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2026-11-20T00:00:00+05:30",
    "contact": "Rathore family"
  },
  "closing": "Your presence is the greatest blessing we could ask for.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/vaaroon.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "rajwada",
    templateId: "rajwada",
    defaultMusic: "../music/vaaroon.m4a",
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
