// Noor - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "zaid-weds-inaya",
  "template": "noor",
  "groom": {
    "first": "Zaid",
    "full": "Zaid Qureshi",
    "parents": "Son of Mrs. Farah & Mr. Imran Qureshi"
  },
  "bride": {
    "first": "Inaya",
    "full": "Inaya Siddiqui",
    "parents": "Daughter of Mrs. Rukhsar & Mr. Salman Siddiqui"
  },
  "lead": "groom",
  "invocation": "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  "invocationMeaning": "In the name of Allah, the Most Gracious, the Most Merciful",
  "hosts": "The Qureshi & Siddiqui families",
  "message": "joyfully invite you to celebrate the Nikah of their children, and to share in their happiness.",
  "date": "2026-12-19T19:00:00+05:30",
  "city": "Lucknow, Uttar Pradesh",
  "hashtag": "#ZaidKiInaya",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mehndi",
      "start": "2026-12-17T18:00:00+05:30",
      "venue": "Siddiqui Residence",
      "address": "Hazratganj, Lucknow, Uttar Pradesh 226001",
      "dress": "Greens & yellows"
    },
    {
      "kind": "nikah",
      "name": "Nikah",
      "start": "2026-12-19T19:00:00+05:30",
      "venue": "Taj Mahal Lucknow, Durbar Hall",
      "address": "Vipin Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
      "note": "Dinner to follow"
    },
    {
      "kind": "walima",
      "name": "Walima",
      "start": "2026-12-21T20:00:00+05:30",
      "venue": "The Qureshi Lawns",
      "address": "Indira Nagar, Lucknow, Uttar Pradesh 226016",
      "dress": "Formal",
      "note": "Hosted by the Qureshi family"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2026-12-05T00:00:00+05:30",
    "contact": "Qureshi family"
  },
  "closing": "Your duas and presence mean the world to us.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/kesariya.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "noor-nikah",
    templateId: "noor",
    defaultMusic: "../music/kesariya.mp3",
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
