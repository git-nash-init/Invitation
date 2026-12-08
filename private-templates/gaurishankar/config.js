// Gauri Shankar - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "rudra-weds-gauri",
  "template": "gaurishankar",
  "groom": {
    "first": "Rudra",
    "full": "Rudra Mishra",
    "parents": "Son of Mrs. Kavita & Mr. Alok Mishra"
  },
  "bride": {
    "first": "Gauri",
    "full": "Gauri Pandey",
    "parents": "Daughter of Mrs. Rekha & Mr. Sanjay Pandey"
  },
  "lead": "groom",
  "invocation": "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  "invocationMeaning": "With the divine grace of Lord Ganesha",
  "hosts": "The Mishra & Pandey families",
  "message": "request the honour of your presence at the wedding of their children, and your blessings as they begin their journey together.",
  "date": "2027-02-18T11:00:00+05:30",
  "city": "Varanasi, Uttar Pradesh",
  "hashtag": "#RudraKiGauri",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-02-16T10:00:00+05:30",
      "venue": "Mishra Niwas",
      "address": "Lanka, Varanasi, Uttar Pradesh 221005",
      "note": "A morning of turmeric, marigolds and laughter",
      "dress": "Yellows"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "start": "2027-02-17T19:00:00+05:30",
      "venue": "Ganga Darshan Lawns",
      "address": "Assi Ghat Road, Varanasi, Uttar Pradesh 221005",
      "note": "An evening of music and dance"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-02-18T11:00:00+05:30",
      "venue": "Kashi Vivah Mandap",
      "address": "Dashashwamedh Road, Varanasi, Uttar Pradesh 221001",
      "note": "Seven vows before the sacred fire"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-18T19:30:00+05:30",
      "venue": "The Ramada Plaza",
      "address": "The Mall, Cantonment, Varanasi, Uttar Pradesh 221002",
      "dress": "Evening formal"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-05T00:00:00+05:30",
    "contact": "Mishra family"
  },
  "closing": "Har Har Mahadev. Your blessings will make our day complete.",
  "music": {
    "enabled": true,
    "src": "../music/piya-ghar-aavenge.mp3",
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
    slug: "gaurishankar",
    templateId: "gaurishankar",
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
