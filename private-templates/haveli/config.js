// Haveli - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "haveli-preview",
  "template": "haveli",
  "groom": {
    "first": "Arjun",
    "full": "Arjun Singh Mertiya",
    "parents": "Son of Mrs. Sunita & Mr. Rajendra Mertiya"
  },
  "bride": {
    "first": "Vani",
    "full": "Vani Kothari",
    "parents": "Daughter of Mrs. Rekha & Mr. Pankaj Kothari"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Mertiya & Kothari families",
  "message": "cordially invite you to the wedding of their children and seek your blessings as they begin a new life together.",
  "date": "2027-02-18T16:15:00+05:30",
  "city": "Jaipur, Rajasthan",
  "hashtag": "#ArjunWedsVani",
  "events": [
    {
      "kind": "other",
      "name": "Ganesh Nimantran",
      "start": "2027-02-14T08:00:00+05:30",
      "venue": "Family residence, Lalkothi",
      "address": ""
    },
    {
      "kind": "mehndi",
      "name": "Sagai",
      "start": "2027-02-17T18:00:00+05:30",
      "venue": "Palace lawns, Vaishali Nagar",
      "address": "",
      "note": "Dinner before sunset"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet Sandhya",
      "start": "2027-02-17T19:30:00+05:30",
      "venue": "Palace lawns, Vaishali Nagar",
      "address": ""
    },
    {
      "kind": "baraat",
      "name": "Nikasi",
      "start": "2027-02-18T11:00:00+05:30",
      "venue": "Palace lawns, Vaishali Nagar",
      "address": ""
    },
    {
      "kind": "phere",
      "name": "Panigrahan Sanskar",
      "start": "2027-02-18T16:15:00+05:30",
      "venue": "Palace lawns, Vaishali Nagar",
      "address": ""
    },
    {
      "kind": "reception",
      "name": "Ashirwad Samaroh",
      "start": "2027-02-18T19:30:00+05:30",
      "venue": "Palace lawns, Vaishali Nagar",
      "address": "",
      "note": "Dinner before sunset"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-05T00:00:00+05:30",
    "contact": "Mertiya family"
  },
  "closing": "Your presence and blessings will make our celebration complete.",
  "music": {
    "enabled": true,
    "src": "../music/krishna-flute.m4a",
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
    slug: "haveli",
    templateId: "haveli",
    defaultMusic: "../music/krishna-flute.m4a",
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
