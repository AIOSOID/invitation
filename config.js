/**
 * ============================================================================
 * ROYAL WEDDING EXPERIENCE 360 — CENTRAL CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to update couple names, parents, photos, wedding date,
 * ceremony schedule, dress codes, venue details, and audio preferences.
 */
window.WEDDING_CONFIG = {
  couple: {
    bride: {
      en: "Shrabani Khuntia",
      hi: "श्रबानी खुंटिया",
      or: "ଶ୍ରାବଣୀ ଖୁଣ୍ଟିଆ"
    },
    groom: {
      en: "Jay Prakash Sahoo",
      hi: "जय प्रकाश साहू",
      or: "ଜୟ ପ୍ରକାଶ ସାହୁ"
    },
    // Optional: Add parents' names here (leave "" to hide)
    brideParents: { en: "", hi: "", or: "" },
    groomParents: { en: "", hi: "", or: "" },
    monogram: "SJ",

    // Dummy portraits included — replace with your real photos (e.g. "assets/images/bride.jpg")
    bridePhoto: "assets/images/bride.png",
    groomPhoto: "assets/images/groom.png",
    coupleHeroPhoto: "assets/images/couple.png"
  },

  // Wedding Date (India Standard Time, UTC+05:30)
  wedding: {
    dateISO: "2026-12-13",           // YYYY-MM-DD
    startTimeIST: "19:00",           // 7:00 PM IST (24-hr format)
    endTimeIST: "23:30",             // 11:30 PM IST
    weekday: {
      en: "Sunday",
      hi: "रविवार",
      or: "ରବିବାର"
    },
    dayNum: "13",
    monthYear: {
      en: "December 2026",
      hi: "दिसंबर 2026",
      or: "ଡିସେମ୍ବର ୨୦୨୬"
    },
    displayDate: {
      en: "13 December 2026",
      hi: "13 दिसंबर 2026",
      or: "୧୩ ଡିସେମ୍ବର ୨୦୨୬"
    },
    displayTime: {
      en: "7:00 PM IST",
      hi: "शाम 7:00 बजे (IST)",
      or: "ସନ୍ଧ୍ୟା ୭:୦୦ (IST)"
    },
    region: {
      en: "Odisha, India",
      hi: "ओडिशा, भारत",
      or: "ଓଡ଼ିଶା, ଭାରତ"
    }
  },

  // Swipeable Wedding Festivities Carousel
  // Replace empty date/time/venue strings once finalized. Set enabled: false to hide any event.
  events: [
    {
      id: "haldi",
      theme: "haldi",
      enabled: true,
      date: { en: "12 December 2026", hi: "12 दिसंबर 2026", or: "୧୨ ଡିସେମ୍ବର ୨୦୨୬" },
      time: { en: "8:00 AM IST", hi: "सुबह 8:00 बजे (IST)", or: "ସକାଳ ୮:୦୦ (IST)" },
      venue: { en: "", hi: "", or: "" },
      dressSwatch: "#f4b926",
      dressCode: {
        en: "", // Shades of Marigold & Yellow
        hi: "", // पीला एवं गेंदा रंग
        or: "" // ହଳଦିଆ ଓ ଗେଣ୍ଡୁ ରଙ୍ଗ
      }
    },
    {
      id: "mehendi",
      theme: "mehendi",
      enabled: true,
      date: { en: "12 December 2026", hi: "12 दिसंबर 2026", or: "୧୨ ଡିସେମ୍ବର ୨୦୨୬" },
      time: { en: "7:00 PM IST", hi: "शाम 7:00 बजे (IST)", or: "ସନ୍ଧ୍ୟା ୭:୦୦ (IST)" },
      venue: { en: "", hi: "", or: "" },
      dressSwatch: "#2e8b57",
      dressCode: {
        en: "", // Emerald, Sage & Floral
        hi: "", // हरा एवं फ्लोरल परिधान
        or: "" // ସବୁଜ ଓ ଫୁଲ ପୋଷାକ
      }
    },
    {
      id: "sangeet",
      theme: "sangeet",
      enabled: true,
      date: { en: "12 December 2026", hi: "12 दिसंबर 2026", or: "୧୨ ଡିସେମ୍ବର ୨୦୨୬" },
      time: { en: "8:00 PM IST", hi: "शाम 8:00 बजे (IST)", or: "ସନ୍ଧ୍ୟା ୮:୦୦ (IST)" },
      venue: { en: "", hi: "", or: "" },
      dressSwatch: "#8b2252",
      dressCode: {
        en: "", // Indo-Western · Wine & Gold
        hi: "", // इंडो-वेस्टर्न · वाइन और गोल्ड
        or: "" // ଇଣ୍ଡୋ-ୱେଷ୍ଟର୍ଣ୍ଣ · ୱାଇନ୍ ଓ ଗୋଲ୍ଡ
      }
    },
    {
      id: "wedding",
      theme: "wedding",
      enabled: true,
      date: {
        en: "13 December 2026",
        hi: "13 दिसंबर 2026",
        or: "୧୩ ଡିସେମ୍ବର ୨୦୨୬"
      },
      time: { en: "7:00 PM IST", hi: "शाम 7:00 बजे (IST)", or: "ସନ୍ଧ୍ୟା ୭:୦୦ (IST)" },
      venue: { en: "Dulla Devi Mandap", hi: "दुल्ला देवी मंडप", or: " ଦୁଲ୍ଲା ଦେବୀ ମଣ୍ଡପ" },
      dressSwatch: "#8b1528",
      dressCode: {
        en: "", // Traditional Royal Indian
        hi: "", // पारंपरिक शाही भारतीय परिधान
        or: "" // ପାରମ୍ପରିକ ରାଜକୀୟ ଭାରତୀୟ
      }
    },
    {
      id: "reception",
      theme: "reception",
      enabled: false,
      date: { en: "", hi: "", or: "" },
      time: { en: "", hi: "", or: "" },
      venue: { en: "", hi: "", or: "" },
      dressSwatch: "#c89d3c",
      dressCode: {
        en: "Formal Ethnic & Sarees",
        hi: "औपचारिक एथनिक एवं साड़ी",
        or: "ଔପଚାରିକ ଏଥନିକ୍ ଓ ଶାଢ଼ୀ"
      }
    }
  ],

  // "Moments / Bride & Groom" Arched Swipeable Gallery
  // Replace image paths with your real photos anytime!
  moments: [
    {
      photo: "assets/images/bride.png",
      caption: {
        en: "The Bride — Shrabani",
        hi: "वधू — श्राबनी",
        or: "କନ୍ୟା — ଶ୍ରାବଣୀ"
      }
    },
    {
      photo: "assets/images/groom.png",
      caption: {
        en: "The Groom — Jay Prakash",
        hi: "वर — जय प्रकाश",
        or: "ବର — ଜୟ ପ୍ରକାଶ"
      }
    },
    {
      photo: "assets/images/couple.png",
      caption: {
        en: "Two Hearts, One Journey",
        hi: "दो हृदय, एक सुंदर यात्रा",
        or: "ଦୁଇଟି ହୃଦୟ, ଏକ ସୁନ୍ଦର ଯାତ୍ରା"
      }
    }
  ],

  // Royal Venue Reveal ("How to Reach")
  // Set isConfigured: true once venue name, address & Google Maps URL are finalized.
  venue: {
    isConfigured: true,
    name: { en: "Dulla Devi Mandap", hi: "दुल्ला देवी मंडप", or: "ଦୁଲ୍ଲା ଦେବୀ ମଣ୍ଡପ" },        // e.g. "The Royal Heritage Palace"
    address: { en: "CWX8+W38, road, Nuasahi, Nuapada, Kataka, Odisha 753004", hi: "सीडब्ल्यूएक्स8+डब्ल्यू38, रोड, नुआसाही, नुआपाड़ा, कटक, ओडिशा – 753004", or: "CWX8+W38, ରୋଡ୍, ନୂଆସାହି, ନୂଆପଡ଼ା, କଟକ, ଓଡ଼ିଶା – ୭୫୩୦୦୪" },     // e.g. "Plot 12, Heritage Road, Bhubaneswar"
    cityState: {
      en: "Odisha, India",
      hi: "ओडिशा, भारत",
      or: "ଓଡ଼ିଶା, ଭାରତ"
    },
    mapUrl: "https://maps.app.goo.gl/dXsjzki1B158rRG97"                               // e.g. "https://maps.google.com/?q=Bhubaneswar,Odisha"
  },

  // Audio settings (unmuted by default — begins on first guest interaction)
  audio: {
    customMusicUrl: "assets/audio/bg.mp3", // Optional local MP3 e.g. "assets/audio/royal-theme.mp3"
    defaultVolume: 1.0
  },

  defaultLanguage: "en"
};
