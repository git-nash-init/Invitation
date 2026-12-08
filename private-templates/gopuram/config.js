// Gopuram - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "nila-weds-surya",
  "template": "gopuram",
  "groom": {
    "first": "Surya",
    "full": "Surya Narayanan",
    "parents": "Son of Smt. Padma & Shri. Narayanan Iyer"
  },
  "bride": {
    "first": "Nila",
    "full": "Nila Krishnan",
    "parents": "Daughter of Smt. Vasanthi & Shri. Krishnan Raman"
  },
  "lead": "bride",
  "invocation": "சுப முகூர்த்தம்",
  "invocationMeaning": "Subha Muhurtham",
  "showMeaning": true,
  "hosts": "With the blessings of elders, the Krishnan & Narayanan families",
  "message": "request the pleasure of your company at the marriage of their children, and seek your blessings.",
  "date": "2027-02-11T07:00:00+05:30",
  "city": "Madurai, Tamil Nadu",
  "events": [
    {
      "kind": "mehndi",
      "name": "Nichayathartham",
      "start": "2027-02-10T17:00:00+05:30",
      "venue": "Sri Lakshmi Kalyana Mandapam",
      "address": "Bypass Road, Madurai, Tamil Nadu 625010",
      "dress": "Silk"
    },
    {
      "kind": "muhurtham",
      "name": "Muhurtham",
      "start": "2027-02-11T07:00:00+05:30",
      "venue": "Sri Lakshmi Kalyana Mandapam",
      "address": "Bypass Road, Madurai, Tamil Nadu 625010",
      "note": "Breakfast follows"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-11T18:30:00+05:30",
      "venue": "Heritage Madurai",
      "address": "Kochadai, Madurai, Tamil Nadu 625016",
      "dress": "Festive"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-28T00:00:00+05:30",
    "contact": "Krishnan family"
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
    "src": "../music/vaaroon.m4a",
    "volume": 0.6
  }
};

  var AT = {
    slug: "gopuram",
    templateId: "gopuram",
    defaultMusic: "../music/vaaroon.m4a",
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
