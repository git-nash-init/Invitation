// Shiv Shakti - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "shiv-weds-shakti",
  "template": "shivshakti",
  "lead": "groom",
  "groom": {
    "first": "Shiv",
    "full": "Shiv Mishra",
    "parents": "Son of Smt. Anjali & Shri Rakesh Mishra"
  },
  "bride": {
    "first": "Shakti",
    "full": "Shakti Tiwari",
    "parents": "Daughter of Smt. Rekha & Shri Alok Tiwari"
  },
  "invocation": "॥ ॐ उमामहेश्वराभ्यां नमः ॥",
  "invocationMeaning": "With the blessings of Lord Shiva and Mata Parvati",
  "showMeaning": true,
  "keepLines": true,
  "hosts": "The Mishra & Tiwari families",
  "message": "request the pleasure of your company at the wedding of their children",
  "date": "2027-02-26T19:30:00+05:30",
  "city": "Varanasi",
  "hashtag": "#ShivKiShakti",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-02-25T10:00:00+05:30",
      "venue": "Mishra Niwas",
      "address": "Assi Ghat Road, Varanasi",
      "dress": "Shades of yellow",
      "note": "Turmeric, laughter and blessings"
    },
    {
      "kind": "sangeet",
      "name": "Mehndi & Sangeet",
      "start": "2027-02-25T18:30:00+05:30",
      "venue": "Hotel Ganges Grand",
      "address": "Dashashwamedh Road, Varanasi",
      "dress": "Festive and bright",
      "note": "An evening of henna, song and dance"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-02-26T19:30:00+05:30",
      "venue": "BrijRama Palace",
      "address": "Darbhanga Ghat, Varanasi",
      "dress": "Traditional",
      "note": "Pheras by the Ganga"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-27T19:30:00+05:30",
      "venue": "Taj Ganges",
      "address": "Nadesar Palace Grounds, Varanasi",
      "dress": "Indo-western"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-10T00:00:00+05:30",
    "contact": "Rakesh Mishra"
  },
  "closing": "As Shiva and Shakti are one, two hearts become one. Come, bless the beginning of forever.",
  "music": {
    "enabled": true,
    "src": "../music/piya-ghar-aavenge.mp3",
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
    slug: "shivshakti",
    templateId: "shivshakti",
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
