/* =====================================================================
   WEDDING DETAILS  -  EDIT ONLY THIS FILE
   - Anything marked EXAMPLE is sample text: replace it with your own.
   - Keep the "quote marks" and the commas exactly as they are.
   ===================================================================== */
window.WEDDING = {

  /* ---------- Couple ---------- */
  // SHORT names - shown on the cover (keep it simple: first, middle or last name only)
  groom: "Mishal",
  bride: "Reshma",
  // FULL names (or name + initial) - shown on the opening page, the PDF and the calendar reminder.
  // Leave "" to use the short names above.
  groomFull: "Mishal. M",    // e.g. "Mishal M"  or  "Mishal Minhaj"
  brideFull: "Reshma. J",    // e.g. "Reshma J"  or  "Reshma Jalaludeen"
  groomParents: "S/o M. K. Minhaj & Dr. P. A. Sherena ",      // EXAMPLE
  brideParents: "D/o Jalaludeen. M & Sajina Begam. A", // EXAMPLE
  groomAddress: "Muthalper House, Palace Road, Chalakudy",   // type the groom's home address here (leave "" to hide it)
  brideAddress: "Baithul Noor, E K Nagar, Illiyamkadu, Peruvemba",   // type the bride's home address here (leave "" to hide it)
  // OPTIONAL extra details for each family. Leave "" to hide a line. Several phone numbers: separate with commas.
  groomPostOffice: "Chalakudi Head Post Office",   groomPin: "680307",   groomPhone: "~",     // e.g. "Chalakudy",  "680307",  "+91 98765 43210"
  bridePostOffice: "Peruvemba",   bridePin: "678531",   bridePhone: "+91-8547928316",

  /* ---------- Date & time (used by countdown, calendar and PDF) ---------- */
  eventName: "Nikah",
  date: "2027-05-08",     // YYYY-MM-DD
  time: "10:30",          // 24-hour clock, HH:MM  (15:30 = 3:30 PM)
  timezone: "+05:30",     // India. Leave as it is.
  durationHours: 4,       // how long the calendar reminder lasts
 
  /* ---------- Venue ---------- */
  venueName: "MALAZ Convention Center",                 // EXAMPLE
  venueAddress: "MJ45+P3V, Thenkurshi road, pannicode, kunissery, Erimayur-II, Keralam 678681",   // EXAMPLE
  // Open Google Maps, find your venue, press Share > Copy link, paste it here:
  mapsUrl: "https://maps.app.goo.gl/7xWqEGkuCf2ozobPA",
  // Used only if mapsUrl is empty. Write the venue name and town:
  mapsQuery: "Your wedding venue, town",           // EXAMPLE

  /* ---------- Wording ---------- */
  salaamArabic: "السلام عليكم ورحمة الله وبركاته",
  salaamText: "Assalamu Alaikum Warahmatullahi Wabarakatuhu",
  invitationIntro: "With the grace of Almighty Allah and the blessings of our elders, we joyfully invite you and your family to the Nikah ceremony of our beloved children",
  invitationOutro: "Insha Allah, your presence and duas will make our joy complete. May Allah bless them with love, mercy and barakah. Ameen.",
  closing: "With love, the families",

  /* ---------- Wedding day messages ---------- */
  // On the wedding day the countdown shows this line. When the time reaches zero the countdown is replaced by a
  // celebration panel: the words before the comma become the big title, the rest sits under it.
  dayMessage: "Alhamdulillah, our special day is here.",
  dayDua: "Please keep us in your duas.",      // small line at the bottom of that panel ("" = hide)

  /* ---------- "Best compliments from" (bottom of the page) ---------- */
  // Leave the list empty [] and the whole section stays hidden. Add one name or line per item:
  complimentsTitle: "Best Compliments From",
  compliments: ["Muhammed Jemshad J", "Rehana Fathima J" , "Our dear relatives and friends", "Neighbours and well-wishers"],      // e.g. ["Our dear relatives and friends", "Neighbours and well-wishers"]

  /* ---------- Quran verse (main) ---------- */
  verseArabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
  verseTranslation: "And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them, and He placed between you love and mercy. Indeed, in that are signs for people who reflect.",
  verseRef: "Surah Ar-Rum · 30:21",

  /* ---------- Dua (bottom of page) ---------- */
  duaArabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
  duaTranslation: "Our Lord, grant us from among our spouses and offspring comfort to our eyes.",
  duaRef: "Surah Al-Furqan · 25:74",

  /* ---------- Music ---------- */
  // Put your MP3 in the "assets" folder and keep this name (or change it).
  // If the file is missing, the music button is simply hidden.
  music: "assets/wedding-music.mp3",
  musicVolume: 1,          // 0 = silent ... 1 = loudest (the guest's phone volume still applies)

  /* ---------- Cover seal (the round "Tap to open" button) ---------- */
  // Choose the design: "interlaced" (current) | "wax" | "stacked" | "foil" | "crescent" | "arabic" | "ornate" | "half" | "calm" | "patch" | "diamond"
  // To try one WITHOUT editing this file, add ?seal=foil to the end of your link.
  sealDesign: "interlaced",
  sealArabic: "ر م",     // only used by the "arabic" design: the two Arabic initials, bride first

  /* ---------- Pictures: set a line to false to switch that picture off and get the plain design back ---------- */
  coverArt: true,        // crescent moon, stars and desert dunes with palms on the cover. false = plain soft background
  coverImage: "assets/cover-bg.webp",   // picture used as the whole cover background. "" = use the sky/palms art above instead
  photoBand: false,       // the hands photo section on the main page
  footerPhoto: false,     // soft hands photo behind the closing dua at the bottom
  photoCaption: ""    // text on the photo section ("" = no text)
};
