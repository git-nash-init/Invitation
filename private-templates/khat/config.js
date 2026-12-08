// Khat - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "rhea-weds-arjun",
  "template": "khat",
  "groom": {
    "first": "Arjun",
    "full": "Arjun Malhotra",
    "parents": "Son of Mrs. Ritu & Mr. Sanjay Malhotra"
  },
  "bride": {
    "first": "Rhea",
    "full": "Rhea Kapoor",
    "parents": "Daughter of Mrs. Neelam & Mr. Vikas Kapoor"
  },
  "lead": "bride",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "Together with their families",
  "message": "invite you to a weekend of flowers, music and love as they say yes to forever.",
  "date": "2027-03-13T17:30:00+05:30",
  "city": "Jaipur, Rajasthan",
  "hashtag": "#RheaArjunForever",
  "events": [
    {
      "kind": "haldi",
      "name": "Haldi",
      "start": "2027-03-12T11:00:00+05:30",
      "venue": "The Orchard",
      "address": "Amer Road, Jaipur, Rajasthan 302002",
      "dress": "Yellow & white"
    },
    {
      "kind": "sangeet",
      "name": "Sangeet",
      "start": "2027-03-12T19:30:00+05:30",
      "venue": "Sunset Lawns",
      "address": "Amer Road, Jaipur, Rajasthan 302002",
      "note": "Bring your dancing shoes"
    },
    {
      "kind": "phere",
      "name": "Wedding",
      "start": "2027-03-13T17:30:00+05:30",
      "venue": "The Meadow",
      "address": "Amer Road, Jaipur, Rajasthan 302002",
      "note": "Ceremony at golden hour"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-02-25T00:00:00+05:30",
    "contact": "Rhea & Arjun"
  },
  "closing": "We can't wait to celebrate with you.",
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
    slug: "khat",
    templateId: "khat",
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
