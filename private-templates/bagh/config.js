// Bagh - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "riya-weds-aditya",
  "template": "bagh",
  "groom": {
    "first": "Aditya",
    "full": "Aditya Desai",
    "parents": "Son of Mrs. Hema & Mr. Nilesh Desai"
  },
  "bride": {
    "first": "Riya",
    "full": "Riya Mehta",
    "parents": "Daughter of Mrs. Kinjal & Mr. Paresh Mehta"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Mehta & Desai families",
  "message": "request the pleasure of your company as our children begin their life together.",
  "date": "2027-01-26T19:30:00+05:30",
  "city": "Udaipur, Rajasthan",
  "hashtag": "#RiyaKaAditya",
  "events": [
    {
      "kind": "mehndi",
      "name": "Mandap Muhurat & Mehendi",
      "start": "2027-01-24T16:00:00+05:30",
      "venue": "Lakeside Lawns, Fateh Garh",
      "address": "Fateh Garh, Udaipur, Rajasthan 313001",
      "dress": "Greens & pinks"
    },
    {
      "kind": "haldi",
      "name": "Pithi, Mameru & Haldi",
      "start": "2027-01-25T10:30:00+05:30",
      "venue": "The Courtyard, Fateh Garh",
      "address": "Fateh Garh, Udaipur, Rajasthan 313001",
      "dress": "Shades of yellow"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-01-26T19:30:00+05:30",
      "venue": "Durbar Lawns, Fateh Garh",
      "address": "Fateh Garh, Udaipur, Rajasthan 313001",
      "note": "Dinner to follow"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-10T00:00:00+05:30",
    "contact": "Mehta family"
  },
  "closing": "Come for the vows, stay for the garba.",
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
    slug: "bagh",
    templateId: "bagh",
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
