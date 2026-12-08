// Mandir - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "advait-weds-naina",
  "template": "mandir",
  "groom": {
    "first": "Advait",
    "full": "Advait Joshi",
    "parents": "Son of Mrs. Shubhangi & Mr. Milind Joshi"
  },
  "bride": {
    "first": "Naina",
    "full": "Naina Kulkarni",
    "parents": "Daughter of Mrs. Asha & Mr. Rajesh Kulkarni"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "hosts": "The Joshi & Kulkarni families",
  "message": "cordially request the honour of your presence at the wedding of their children, and your blessings as they walk into a new life together.",
  "date": "2027-02-07T11:30:00+05:30",
  "city": "Nashik, Maharashtra",
  "hashtag": "#AdvaitKiNaina",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mehendi",
      "start": "2027-02-05T16:00:00+05:30",
      "venue": "The Courtyard, Godavari Heritage",
      "address": "Gangapur Road, Nashik, Maharashtra 422013",
      "dress": "Greens & pinks"
    },
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-02-06T10:00:00+05:30",
      "venue": "Joshi Wada",
      "address": "Panchavati, Nashik, Maharashtra 422003",
      "dress": "Shades of yellow"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "start": "2027-02-06T19:00:00+05:30",
      "venue": "Riverside Lawns, Godavari Heritage",
      "address": "Gangapur Road, Nashik, Maharashtra 422013",
      "note": "Dinner to follow"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-02-07T11:30:00+05:30",
      "venue": "Temple Lawns, Godavari Heritage",
      "address": "Gangapur Road, Nashik, Maharashtra 422013",
      "dress": "Traditional"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-25T00:00:00+05:30",
    "contact": "Joshi family"
  },
  "closing": "Come with your blessings, leave with a full heart.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/piya-ghar-aavenge.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "mandir",
    templateId: "mandir",
    defaultMusic: "../music/piya-ghar-aavenge.mp3",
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
