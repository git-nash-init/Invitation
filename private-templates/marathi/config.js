// Antarpat - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "divyesh-weds-shruti",
  "template": "marathi",
  "lead": "groom",
  "groom": {
    "first": "Divyesh",
    "full": "Divyesh Deshpande",
    "parents": "son of Mr. Prakash & Mrs. Meera Deshpande"
  },
  "bride": {
    "first": "Shruti",
    "full": "Shruti Kulkarni",
    "parents": "daughter of Mr. Vijay & Mrs. Sunanda Kulkarni"
  },
  "invocation": "Shri Ganeshaya Namah",
  "invocationMeaning": "With the blessings of our elders",
  "showMeaning": true,
  "keepLines": true,
  "hosts": "The Kulkarni & Deshpande families",
  "message": "request the pleasure of your company at the wedding of their children",
  "date": "2027-02-20T11:45:00+05:30",
  "city": "Pune",
  "hashtag": "#DivyeshWedsShruti",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-02-19T10:00:00+05:30",
      "venue": "Kulkarni Wada",
      "address": "Sadashiv Peth, Pune",
      "dress": "Shades of yellow",
      "note": "The turmeric ceremony"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "start": "2027-02-19T19:00:00+05:30",
      "venue": "Kulkarni Wada",
      "address": "Sadashiv Peth, Pune",
      "dress": "Festive and bright",
      "note": "An evening of song and dance"
    },
    {
      "kind": "phere",
      "name": "Lagna",
      "start": "2027-02-20T11:45:00+05:30",
      "venue": "Shree Ganesh Mangal Karyalay",
      "address": "Kothrud, Pune",
      "dress": "Paithani & pheta",
      "note": "The wedding"
    },
    {
      "kind": "reception",
      "name": "Swagat Samarambh",
      "start": "2027-02-20T19:30:00+05:30",
      "venue": "The Orchid",
      "address": "Balewadi, Pune",
      "dress": "Indo-western",
      "note": "The reception"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-05T00:00:00+05:30",
    "contact": "Vijay Kulkarni"
  },
  "closing": "Two families, one new home. Come, bless the beginning.",
  "music": {
    "enabled": true,
    "src": "../music/vaaroon.m4a",
    "volume": 0.6
  },
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ]
};

  var AT = {
    slug: "marathi",
    templateId: "marathi",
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
