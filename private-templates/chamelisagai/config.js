// Chameli Sagai - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "arnav-and-kiara",
  "template": "chamelisagai",
  "occasion": "engagement",
  "groom": {
    "first": "Arnav",
    "full": "Arnav Rawat",
    "parents": "Son of Mrs. Anjali & Mr. Deepak Rawat"
  },
  "bride": {
    "first": "Kiara",
    "full": "Kiara Negi",
    "parents": "Daughter of Mrs. Sunita & Mr. Harish Negi"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "hosts": "The Negi & Rawat families",
  "message": "request the pleasure of your company at the engagement ceremony of their children,\nand your blessings as they begin a new journey together.",
  "date": "2027-01-23T18:30:00+05:30",
  "city": "Mussoorie, Uttarakhand",
  "hashtag": "#KiaraSaysYes",
  "events": [
    {
      "kind": "engagement",
      "name": "Ring Ceremony",
      "start": "2027-01-23T18:30:00+05:30",
      "venue": "The Terrace, JW Marriott Mussoorie",
      "address": "Kempty Fall Road, Mussoorie, Uttarakhand 248179",
      "dress": "Pastels and ivory"
    },
    {
      "kind": "other",
      "name": "Dinner",
      "start": "2027-01-23T20:30:00+05:30",
      "venue": "The Terrace, JW Marriott Mussoorie",
      "address": "Kempty Fall Road, Mussoorie, Uttarakhand 248179"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-16T00:00:00+05:30",
    "contact": "The Negi & Rawat families"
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
    "src": "../music/din-shagna-da.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "chamelisagai",
    templateId: "chamelisagai",
    defaultMusic: "../music/din-shagna-da.mp3",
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
