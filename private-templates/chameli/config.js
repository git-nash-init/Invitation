// Chameli - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "vivaan-weds-ira",
  "template": "chameli",
  "groom": {
    "first": "Vivaan",
    "full": "Vivaan Malhotra",
    "parents": "Son of Mrs. Shalini & Mr. Rohit Malhotra"
  },
  "bride": {
    "first": "Ira",
    "full": "Ira Bhandari",
    "parents": "Daughter of Mrs. Meenakshi & Mr. Alok Bhandari"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "hosts": "The Malhotra & Bhandari families",
  "message": "request the pleasure of your company as their children\nexchange vows in the company of those they hold dear.",
  "date": "2027-02-20T19:30:00+05:30",
  "city": "Dehradun, Uttarakhand",
  "hashtag": "#VivaanFoundHisIra",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-02-19T11:00:00+05:30",
      "venue": "The Courtyard, Ira's family home",
      "address": "Rajpur Road, Dehradun, Uttarakhand 248001",
      "dress": "Shades of yellow"
    },
    {
      "kind": "mehndi",
      "name": "Mehndi & Sangeet",
      "start": "2027-02-19T18:30:00+05:30",
      "venue": "The Lawns, JW Marriott Mussoorie",
      "address": "Kempty Fall Road, Mussoorie, Uttarakhand 248179",
      "dress": "Festive pastels"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-02-20T19:30:00+05:30",
      "venue": "The Grand Terrace, JW Marriott Mussoorie",
      "address": "Kempty Fall Road, Mussoorie, Uttarakhand 248179",
      "dress": "Traditional"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-21T20:00:00+05:30",
      "venue": "The Ballroom, Hyatt Regency Dehradun",
      "address": "Rajpur Road, Dehradun, Uttarakhand 248001"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-05T00:00:00+05:30",
    "contact": "The Malhotra & Bhandari families"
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
    "src": "../music/piya-ghar-aavenge.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "chameli",
    templateId: "chameli",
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
