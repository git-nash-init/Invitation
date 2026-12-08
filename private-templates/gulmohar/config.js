// Gulmohar - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "ishaan-weds-tara",
  "template": "gulmohar",
  "groom": {
    "first": "Ishaan",
    "full": "Ishaan Mehta",
    "parents": "Son of Mrs. Neha & Mr. Rohan Mehta"
  },
  "bride": {
    "first": "Tara",
    "full": "Tara Kulkarni",
    "parents": "Daughter of Mrs. Aparna & Mr. Sudhir Kulkarni"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "Together with their families",
  "message": "invite you to a weekend of flowers, music and love as they tie the knot.",
  "date": "2027-01-24T11:30:00+05:30",
  "city": "Pune, Maharashtra",
  "hashtag": "#TaraFoundHerIshaan",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mehndi",
      "devanagari": "मेहंदी",
      "start": "2027-01-22T15:00:00+05:30",
      "end": "2027-01-22T19:00:00+05:30",
      "venue": "The Orchid Garden",
      "address": "Koregaon Park, Pune, Maharashtra 411001",
      "dress": "Pastels & florals"
    },
    {
      "kind": "haldi",
      "name": "Haldi",
      "devanagari": "हळद",
      "start": "2027-01-23T10:30:00+05:30",
      "venue": "Kulkarni Wada",
      "address": "Prabhat Road, Erandwane, Pune, Maharashtra 411004",
      "dress": "Yellow, of course"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "devanagari": "संगीत",
      "start": "2027-01-23T19:30:00+05:30",
      "venue": "Sunset Lawns, Hyatt Regency",
      "address": "Viman Nagar, Pune, Maharashtra 411014",
      "note": "Bring your dancing shoes"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "devanagari": "शुभ विवाह",
      "start": "2027-01-24T11:30:00+05:30",
      "venue": "The Glasshouse, Hyatt Regency",
      "address": "Viman Nagar, Pune, Maharashtra 411014",
      "note": "Lunch to follow"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-05T00:00:00+05:30",
    "contact": "Tara & Ishaan"
  },
  "closing": "We can't wait to celebrate with you.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/raataan-lambiyan.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "gulmohar",
    templateId: "gulmohar",
    defaultMusic: "../music/raataan-lambiyan.mp3",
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
