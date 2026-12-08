// Mudrika - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "dev-and-anika",
  "template": "mudrika",
  "occasion": "engagement",
  "groom": {
    "first": "Dev",
    "full": "Dev Malhotra",
    "parents": "Son of Mrs. Ritu & Mr. Sanjay Malhotra"
  },
  "bride": {
    "first": "Anika",
    "full": "Anika Kapoor",
    "parents": "Daughter of Mrs. Meera & Mr. Vikram Kapoor"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Kapoor & Malhotra families",
  "message": "invite you to celebrate with us as our children exchange rings and say yes to forever.",
  "date": "2027-02-14T19:00:00+05:30",
  "city": "Pune, Maharashtra",
  "hashtag": "#DevKiAnika",
  "events": [
    {
      "kind": "engagement",
      "name": "Ring Ceremony",
      "start": "2027-02-14T19:00:00+05:30",
      "venue": "The Garden Terrace, Westin Pune",
      "address": "Koregaon Park Annexe, Pune, Maharashtra 411036",
      "dress": "Pastels"
    },
    {
      "kind": "other",
      "name": "Dinner",
      "start": "2027-02-14T21:00:00+05:30",
      "venue": "The Garden Terrace, Westin Pune",
      "address": "Koregaon Park Annexe, Pune, Maharashtra 411036"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-07T00:00:00+05:30",
    "contact": "Kapoor family"
  },
  "closing": "Come celebrate the beginning of our forever.",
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
    slug: "mudrika",
    templateId: "mudrika",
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
