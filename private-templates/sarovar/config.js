// Sarovar - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "jasmeet-weds-harleen",
  "template": "sarovar",
  "groom": {
    "first": "Jasmeet",
    "full": "Jasmeet Singh",
    "parents": "son of Sdn. Manpreet Kaur & S. Gurbir Singh"
  },
  "bride": {
    "first": "Harleen",
    "full": "Harleen Kaur",
    "parents": "daughter of Sdn. Rajinder Kaur & S. Amarjit Singh, Ludhiana"
  },
  "lead": "groom",
  "invocation": "॥ ਸਤਿਨਾਮ ਵਾਹਿਗੁਰੂ ॥",
  "invocationMeaning": "",
  "showMeaning": true,
  "hosts": "Sdn. Manpreet Kaur & S. Gurbir Singh",
  "message": "seek the pleasure of your gracious presence at the wedding celebrations of their beloved son",
  "date": "2027-02-14T11:00:00+05:30",
  "city": "Gurudwara Sri Dukh Niwaran Sahib, Patiala",
  "hashtag": "#JasmeetWedsHarleen",
  "events": [
    {
      "kind": "other",
      "name": "Arambh Sri Akhand Path Sahib",
      "start": "2027-02-11T10:00:00+05:30",
      "venue": "At our residence",
      "address": "Leela Bhawan, Patiala"
    },
    {
      "kind": "other",
      "name": "Bhog Sri Akhand Path Sahib",
      "start": "2027-02-13T10:00:00+05:30",
      "venue": "At our residence",
      "address": "Leela Bhawan, Patiala",
      "note": "Kirtan, followed by Guru Ka Langar"
    },
    {
      "kind": "other",
      "name": "Jaggo",
      "start": "2027-02-13T19:00:00+05:30",
      "venue": "At our residence",
      "address": "Leela Bhawan, Patiala",
      "dress": "Bright and festive"
    },
    {
      "kind": "phere",
      "name": "Anand Karaj",
      "start": "2027-02-14T08:30:00+05:30",
      "venue": "Gurudwara Sri Dukh Niwaran Sahib",
      "address": "Patiala",
      "note": "Kindly avoid red and white, the colours are reserved for the couple"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-14T19:30:00+05:30",
      "venue": "The Royal Orchard",
      "address": "Sirhind Road, Patiala"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-01T00:00:00+05:30",
    "contact": "Gurbir Singh"
  },
  "closing": "Your presence and blessings mean the world to us. Please join us!",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/tere-vaaste.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "sarovar",
    templateId: "sarovar",
    defaultMusic: "../music/tere-vaaste.mp3",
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
