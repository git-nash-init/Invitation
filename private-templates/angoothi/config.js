// Angoothi - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "kunal-and-sanya",
  "template": "angoothi",
  "occasion": "engagement",
  "groom": {
    "first": "Kunal",
    "full": "Kunal Agarwal",
    "parents": "Son of Mrs. Rekha & Mr. Manoj Agarwal"
  },
  "bride": {
    "first": "Sanya",
    "full": "Sanya Gupta",
    "parents": "Daughter of Mrs. Pooja & Mr. Alok Gupta"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Gupta & Agarwal families",
  "message": "joyfully invite you to the ring ceremony of their children, and seek your blessings as they begin a new chapter together.",
  "date": "2027-01-24T12:00:00+05:30",
  "city": "Lucknow, Uttar Pradesh",
  "hashtag": "#KunalKiSanya",
  "events": [
    {
      "kind": "engagement",
      "name": "Ring Ceremony",
      "start": "2027-01-24T12:00:00+05:30",
      "venue": "The Centrum",
      "address": "Sushant Golf City, Lucknow, Uttar Pradesh 226030",
      "dress": "Pastels and ethnic wear"
    },
    {
      "kind": "other",
      "name": "Lunch",
      "start": "2027-01-24T13:30:00+05:30",
      "venue": "The Centrum",
      "address": "Sushant Golf City, Lucknow, Uttar Pradesh 226030"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-17T00:00:00+05:30",
    "contact": "Gupta family"
  },
  "closing": "Your blessings will make our day complete.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/aaj-sajeya.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "angoothi",
    templateId: "angoothi",
    defaultMusic: "../music/aaj-sajeya.mp3",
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
