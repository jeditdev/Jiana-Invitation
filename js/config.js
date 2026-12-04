const CONFIG = {
  // Baby and occasion
  babyName: "Baby Jiana Isobel Oruga",
  pageTitle: "Jiana Isobel's 1st Birthday & Christening",   // browser tab title
  coverTop: "You're Invited!",          // small line above the envelope
  coverHint: "Tap to Open",   // line under the envelope
  guestParam: "to",                  // personal links: yoursite.com/?to=Tita+Maria  ->  "Dear Tita Maria,"
  guestGreeting: "Dear {name},",      // {name} is replaced by the guest's name
  heroKicker: "Our Little Daisy is Turning",
  heroNumber: "ONE",
  birthdayLabel: "1st Birthday",
  occasion: "Birthday & Christening",
  heroSubtitle: "Join us as we celebrate her first birthday and receive God's blessing through her Christening.",
  photo: "image/Jiana.jpg",

  // Where the face sits in the round hero photo: "x% y%". Lower y keeps faces from being cut off.
  photoPos: "58% 43%",
  photoZoom: 160,                     // zoom of the hero photo in % (100 = whole width). Original file is NOT cropped.

  music: "audio/song.mp3",
  musicVolume: 0.5,                   // 0 (silent) to 1 (full)


  dateISO: "2026-12-27T09:30:00+08:00",
  durationHours: 5,                   // calendar event runs from 9:30 AM to 2:30 PM
  timeZone: "Asia/Manila",
  dateText: "",                       // leave empty to build it from dateISO

  // Holy Baptism
  baptismTime: "09:30 AM",
  churchName: "St. Augustine Parish",
  churchAddress: "Santor, Tanauan City, Batangas",
  churchPin: "14.092079, 121.123532",

  // Reception
  receptionTime: "12:00 PM",
  receptionVenue: "Dimaano's Residence",
  receptionAddress: "Sitio Bulalacao Balele Tanauan City, Batangas",
  receptionPin: "14.056282,121.092946",   // exact pin for Dimaano Residence                   // same idea as churchPin; a pin is more reliable for a house address

  // Family and messages
  parents: "Mr. & Mrs. Oruga",
  family: "The Oruga Family",
  inviteMessage: "With grateful hearts and endless love, we joyfully invite you to celebrate a very special milestone in our little princess's life. Join us as she celebrates her first birthday and receives the blessing of her Christening.",
  closingMessage: "Your presence will make our celebration even more meaningful. We can't wait to celebrate this special day with you!",

  // Gift guide: set giftMessage to "" to hide the section. Add { label, value } rows for GCash, bank, etc.
  giftEyebrow: "A little note",
  giftTitle: "Gift Guide",
  giftMessage: "Your presence is the best gift. If you wish to give something more, a cash gift toward Jiana's future would be gratefully received.",
  giftDetails: [
    // { label: "GCash", value: "09XX XXX XXXX" }
  ],

  greetEyebrow: "Questions or well wishes",
  greetTitle: "Send a Greeting",
  greetMessage: "Can't be with us? Leave a birthday greeting, or message us if you need directions.",
  greetingLink: "",
  greetButton: "Message Us",
  contactName: "",                    // e.g. "Mommy Maria"
  contactNumber: "",                  // shown as plain text so guests can copy it


  // Dress code
  dressTheme: "Sunday Best / Pastel Colors",
  dressNote: "Soft white, pink and yellow would look lovely in our photos.",
  dressColors: [
    { name: "Butter",   hex: "#fff0a6" },
    { name: "Blush",    hex: "#ffd6e5" },
    { name: "Rose",     hex: "#f6a5c0" },
    { name: "Cream",    hex: "#fff6dc" },
    { name: "White",    hex: "#ffffff" }
  ],

  galleryEyebrow: "Our little daisy",
  galleryTitle: "Sweet Moments",
  photoFocus: "50% 25%",              // default crop position for slideshow photos
  slideSeconds: 4.5,                  // seconds per photo; use 0 to turn off auto-play
  photos: [
    // src = your photo (data: image). "" shows a TEST placeholder.
    // caption = the name shown under the picture. Change the text between the quotes.
    { src: "image/NB.jpg", caption: "Newborn" },
    { src: "image/3Ms.jpg", caption: "3 months" },
    { src: "image/5M.jpg", caption: "5 months" },
    { src: "image/6M.jpg", caption: "6 months" },
    { src: "image/9M.jpg", caption: "9 months" },
    { src: "image/1Y.jpg", caption: "One year" }
  ],

  // Page colors
  colors: {
    blush: "#ffe9a0",        // soft yellow surfaces
    blushDeep: "#f7c935",    // daisy yellow
    ivory: "#fffafc",        // page background (white with a hint of pink)
    beige: "#fff0d8",
    gold: "#e0a81f",
    goldDeep: "#7a5a10",     // small gold text
    rose: "#3a7d4b",         // headings and buttons (daisy leaf green)
    roseDeep: "#2c6039",
    lav: "#ffd6e5",          // soft pink
    mint: "#ffe6ef",          // light pink
    sky: "#fff3bd",          // light yellow
    peach: "#ffc9dc",        // rose pink
    ink: "#5a4744"
  }
};
/* ============================ end of settings ============================ */