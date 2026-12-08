// Kolam - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "karthik-weds-meenakshi",
  "template": "kolam",
  "groom": {
    "first": "Karthik",
    "full": "Karthik Raghavan",
    "parents": "Son of Smt. Lalitha & Shri. Raghavan Srinivasan"
  },
  "bride": {
    "first": "Meenakshi",
    "full": "Meenakshi Sundaram",
    "parents": "Daughter of Smt. Kamala & Shri. Sundaram Venkatesan"
  },
  "lead": "bride",
  "invocation": "சுப முகூர்த்தம்",
  "invocationMeaning": "Subha Muhurtham",
  "hosts": "With the blessings of elders, the Sundaram & Raghavan families",
  "message": "request the pleasure of your company at the marriage of their children, and seek your blessings.",
  "date": "2027-01-28T06:30:00+05:30",
  "city": "Madurai, Tamil Nadu",
  "events": [
    {
      "kind": "mehndi",
      "name": "Nichayathartham",
      "start": "2027-01-27T17:00:00+05:30",
      "venue": "Sri Meenakshi Kalyana Mandapam",
      "address": "Bypass Road, Madurai, Tamil Nadu 625010",
      "dress": "Silk"
    },
    {
      "kind": "muhurtham",
      "name": "Muhurtham",
      "start": "2027-01-28T06:30:00+05:30",
      "end": "2027-01-28T07:30:00+05:30",
      "venue": "Sri Meenakshi Kalyana Mandapam",
      "address": "Bypass Road, Madurai, Tamil Nadu 625010",
      "note": "Muhurtham between 6:30 and 7:30 am. Breakfast follows"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-01-28T18:30:00+05:30",
      "venue": "Heritage Madurai",
      "address": "11 Melakkal Main Road, Kochadai, Madurai, Tamil Nadu 625016",
      "dress": "Festive"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-15T00:00:00+05:30",
    "contact": "Sundaram family"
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
    "src": "../music/madhanya.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "kolam",
    templateId: "kolam",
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
