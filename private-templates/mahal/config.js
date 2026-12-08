// Mahal - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "vihaan-weds-kavya",
  "template": "mahal",
  "groom": {
    "first": "Vihaan",
    "full": "Vihaan Singh Chauhan",
    "parents": "Son of Mrs. Anita & Mr. Devendra Singh Chauhan"
  },
  "bride": {
    "first": "Kavya",
    "full": "Kavya Rathore",
    "parents": "Daughter of Mrs. Meenal & Mr. Harsh Rathore"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Chauhan & Rathore families",
  "message": "request the honour of your presence as we celebrate the union of our children by the lake.",
  "date": "2027-02-06T19:00:00+05:30",
  "city": "Udaipur, Rajasthan",
  "hashtag": "#VihaanWedsKavya",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mehndi",
      "start": "2027-02-04T16:00:00+05:30",
      "venue": "The Garden Terrace",
      "address": "Lake Pichola, Udaipur, Rajasthan 313001",
      "dress": "Greens & pinks"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "start": "2027-02-05T19:30:00+05:30",
      "venue": "Durbar Hall",
      "address": "City Palace, Udaipur, Rajasthan 313001",
      "dress": "Festive glam"
    },
    {
      "kind": "phere",
      "name": "Pheras",
      "start": "2027-02-06T19:00:00+05:30",
      "venue": "Lakeside Mandap",
      "address": "Lake Pichola, Udaipur, Rajasthan 313001",
      "note": "Dinner to follow"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-20T00:00:00+05:30",
    "contact": "Chauhan family"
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
    "src": "../music/raah-mein-unse-mulaqat.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "mahal",
    templateId: "mahal",
    defaultMusic: "../music/raah-mein-unse-mulaqat.m4a",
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
