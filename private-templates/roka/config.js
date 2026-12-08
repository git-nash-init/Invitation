// Roka - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "karan-and-simran",
  "template": "roka",
  "occasion": "engagement",
  "groom": {
    "first": "Karan",
    "full": "Karan Bedi",
    "parents": "Son of Mrs. Harleen & Mr. Gurpreet Bedi"
  },
  "bride": {
    "first": "Simran",
    "full": "Simran Khanna",
    "parents": "Daughter of Mrs. Neetu & Mr. Ashok Khanna"
  },
  "lead": "groom",
  "invocation": "॥ श्री गणेशाय नमः ॥",
  "invocationMeaning": "With the blessings of Lord Ganesha",
  "showMeaning": true,
  "hosts": "The Bedi & Khanna families",
  "message": "request the pleasure of your company at the Roka of their children. Come, bless the couple and celebrate with us.",
  "date": "2027-01-10T11:00:00+05:30",
  "city": "Amritsar, Punjab",
  "hashtag": "#KaranDiSimran",
  "events": [
    {
      "kind": "engagement",
      "name": "Roka",
      "start": "2027-01-10T11:00:00+05:30",
      "venue": "Khanna Residence",
      "address": "Ranjit Avenue, Amritsar, Punjab 143001",
      "dress": "Bright and festive"
    },
    {
      "kind": "other",
      "name": "Lunch",
      "start": "2027-01-10T13:00:00+05:30",
      "venue": "Khanna Residence",
      "address": "Ranjit Avenue, Amritsar, Punjab 143001"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-05T00:00:00+05:30",
    "contact": "Khanna family"
  },
  "closing": "Rab rakha. We can't wait to celebrate with you.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/kabira-encore.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "roka",
    templateId: "roka",
    defaultMusic: "../music/kabira-encore.mp3",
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
