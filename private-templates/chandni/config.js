// Chandni - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "arjun-and-meher",
  "template": "chandni",
  "occasion": "engagement",
  "groom": {
    "first": "Arjun",
    "full": "Arjun Mehta",
    "parents": "Son of Mrs. Kavita & Mr. Rajiv Mehta"
  },
  "bride": {
    "first": "Meher",
    "full": "Meher Chopra",
    "parents": "Daughter of Mrs. Anjali & Mr. Sunil Chopra"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Chopra & Mehta families",
  "message": "invite you to an evening of rings, music and moonlight as their children get engaged.",
  "date": "2027-02-06T19:30:00+05:30",
  "city": "Udaipur, Rajasthan",
  "hashtag": "#MeherMeetsArjun",
  "events": [
    {
      "kind": "engagement",
      "name": "Ring Ceremony",
      "start": "2027-02-06T19:30:00+05:30",
      "venue": "The Terrace, Lake Pichola Palace",
      "address": "Lake Pichola, Udaipur, Rajasthan 313001",
      "dress": "Evening glam"
    },
    {
      "kind": "other",
      "name": "Cocktails & Dinner",
      "start": "2027-02-06T21:00:00+05:30",
      "venue": "The Terrace, Lake Pichola Palace",
      "address": "Lake Pichola, Udaipur, Rajasthan 313001"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-30T00:00:00+05:30",
    "contact": "Chopra family"
  },
  "closing": "Come dance with us under the stars.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/madhanya.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "chandni",
    templateId: "chandni",
    defaultMusic: "../music/madhanya.m4a",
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
