// Phulkari - Pratham Invitation Template Config
(function () {
  var params = new URLSearchParams(location.search);
  var mode = params.has('edit') ? 'edit' : params.has('preview') ? 'preview' : 'view';
  var trial = params.has('trial');

  var DEFAULTS = {
  "slug": "jasraj-weds-simran",
  "template": "phulkari",
  "groom": {
    "first": "Jasraj",
    "full": "Jasraj Singh Gill",
    "parents": "Son of S. Harpreet Singh & Sdn. Manjeet Kaur Gill"
  },
  "bride": {
    "first": "Simran",
    "full": "Simran Kaur Sandhu",
    "parents": "Daughter of S. Gurdeep Singh & Sdn. Navneet Kaur Sandhu"
  },
  "lead": "groom",
  "invocation": "ੴ",
  "invocationMeaning": "Ik Onkar",
  "showMeaning": true,
  "hosts": "The Gill & Sandhu families",
  "message": "invite you to bless Jasraj and Simran as they are joined in Anand Karaj, and to dance with us all weekend.",
  "date": "2027-02-14T10:00:00+05:30",
  "city": "Amritsar, Punjab",
  "hashtag": "#JasSimDiJodi",
  "events": [
    {
      "kind": "jaggo",
      "name": "Jaggo",
      "start": "2027-02-12T20:00:00+05:30",
      "venue": "Sandhu Farmhouse",
      "address": "Ajnala Road, Amritsar, Punjab 143001",
      "dress": "Bright & comfortable shoes",
      "note": "Bring your loudest voice"
    },
    {
      "kind": "haldi",
      "name": "Maiyan",
      "start": "2027-02-13T11:00:00+05:30",
      "venue": "Gill Haveli",
      "address": "Ranjit Avenue, Amritsar, Punjab 143001",
      "dress": "Yellow"
    },
    {
      "kind": "anandkaraj",
      "name": "Anand Karaj",
      "start": "2027-02-14T10:00:00+05:30",
      "venue": "Gurdwara Sahib, Ranjit Avenue",
      "address": "Ranjit Avenue, Amritsar, Punjab 143001",
      "note": "Please cover your head. Langar follows the laavan"
    },
    {
      "kind": "reception",
      "name": "Reception",
      "start": "2027-02-14T20:00:00+05:30",
      "venue": "Hyatt Regency Amritsar",
      "address": "MBM Farms, GT Road, Amritsar, Punjab 143001",
      "dress": "Party glam"
    }
  ],
  "rsvp": {
    "phone": "",
    "by": "2027-01-31T00:00:00+05:30",
    "contact": "Gill family"
  },
  "closing": "Aao ji, nachiye! We can't wait to see you on the dance floor.",
  "gallery": [
    "../_aavjoo/art/moments/m1.jpg",
    "../_aavjoo/art/moments/m2.jpg",
    "../_aavjoo/art/moments/m3.jpg",
    "../_aavjoo/art/moments/m4.jpg"
  ],
  "music": {
    "enabled": true,
    "src": "../music/aaj-sajeya.mp3",
    "volume": 0.6
  }
};

  var AT = {
    slug: "phulkari",
    templateId: "phulkari",
    defaultMusic: "../music/aaj-sajeya.mp3",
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
