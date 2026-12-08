// Kankotri - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "tanvi-weds-rohan",
  "template": "kankotri",
  "lead": "bride",
  "bride": {
    "first": "Tanvi",
    "full": "Tanvi Mehta",
    "parents": "Daughter of Smt. Hetal & Shri Paresh Mehta"
  },
  "groom": {
    "first": "Rohan",
    "full": "Rohan Shah",
    "parents": "Son of Smt. Bhavna & Shri Nilesh Shah"
  },
  "invocation": "Shree Ganeshay Namah",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "hosts": "The Mehta & Shah families",
  "message": "joyfully invite you to celebrate the wedding of their children at the palace",
  "date": "2027-02-13T19:30:00+05:30",
  "city": "Udaipur",
  "hashtag": "#TanviKoRohanMila",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mehndi",
      "start": "2027-02-12T11:00:00+05:30",
      "venue": "The Courtyard, Lake Palace Gardens",
      "address": "Udaipur, Rajasthan",
      "dress": "Shades of green",
      "note": "Henna, music and a long lunch"
    },
    {
      "kind": "haldi",
      "name": "Pithi",
      "start": "2027-02-12T16:00:00+05:30",
      "venue": "The Poolside Lawns",
      "address": "Udaipur, Rajasthan",
      "dress": "Yellow and white"
    },
    {
      "kind": "sangeet",
      "name": "Garba Night",
      "start": "2027-02-12T20:00:00+05:30",
      "venue": "The Lake Terrace",
      "address": "Udaipur, Rajasthan",
      "dress": "Navratri colours",
      "note": "Bring your dandiya"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-02-13T19:30:00+05:30",
      "venue": "The Palace Courtyard",
      "address": "Udaipur, Rajasthan",
      "dress": "Traditional",
      "note": "Hast Melap at the auspicious hour"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-14T20:00:00+05:30",
      "venue": "The Grand Durbar Hall",
      "address": "Udaipur, Rajasthan",
      "dress": "Black tie, Indian"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-20T00:00:00+05:30",
    "contact": "Paresh Mehta"
  },
  "closing": "Two families, one celebration by the lake. Come, bless the beginning of forever.",
  "music": {
    "enabled": true,
    "src": "../music/madhanya.m4a",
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
    slug: "kankotri",
    templateId: "kankotri",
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
