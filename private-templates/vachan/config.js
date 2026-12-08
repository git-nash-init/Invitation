// Vachan - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "rohan-and-ishita",
  "template": "vachan",
  "occasion": "engagement",
  "groom": {
    "first": "Rohan",
    "full": "Rohan Sharma",
    "parents": "Son of Mrs. Neelam & Mr. Rakesh Sharma"
  },
  "bride": {
    "first": "Ishita",
    "full": "Ishita Verma",
    "parents": "Daughter of Mrs. Sunita & Mr. Anil Verma"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "hosts": "The Sharma & Verma families",
  "message": "cordially request the honour of your presence at the engagement ceremony of their children, and your blessings as they begin a new journey together.",
  "date": "2027-01-17T11:00:00+05:30",
  "city": "Jaipur, Rajasthan",
  "hashtag": "#RohanKiIshita",
  "events": [
    {
      "kind": "engagement",
      "name": "Ring Ceremony",
      "start": "2027-01-17T11:00:00+05:30",
      "venue": "Shiv Vilas Lawns",
      "address": "Jaipur–Delhi Highway, Jaipur, Rajasthan 302028",
      "dress": "Traditional"
    },
    {
      "kind": "other",
      "name": "Lunch",
      "start": "2027-01-17T13:30:00+05:30",
      "venue": "Shiv Vilas Lawns",
      "address": "Jaipur–Delhi Highway, Jaipur, Rajasthan 302028"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-10T00:00:00+05:30",
    "contact": "Sharma family"
  },
  "closing": "Your blessings mean the world to us.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/sajna.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "vachan",
    templateId: "vachan",
    defaultMusic: "../music/sajna.m4a",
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
