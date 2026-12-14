/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  INVITE CONFIG — edit EVERYTHING here. No UI component needs to be touched.
 *  Every value in [SQUARE BRACKETS] is a placeholder waiting for real details.
 *
 *  Images:  put files in /public/images and set e.g.  image: '/images/haldi.jpg'
 *           Leave image: null to show the built-in hand-drawn illustration.
 *  Dates:   *ISO fields must be valid ISO-8601 strings with IST offset (+05:30),
 *           they drive the countdown + "Add to Calendar". The *Display fields are
 *           what guests read, so write them however you like.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// One place for map links — reuse below.
const VENUE = 'Satyajit Ray Park, Patuli, Kolkata'
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/satyajit+ray+park+patuli/data=!4m2!3m1!1s0x3a027179da20f4bd:0xfd11f15dd5c00e33'

export const WHATSAPP_NUMBER = '919999999999' // [WHATSAPP NUMBER] country code + number, digits only
export const WHATSAPP_RSVP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Namaste! 🙏 We'd love to attend Madhuresh & Sayantani's wedding. — [YOUR NAME]",
)}`

// Google Sheet RSVP — deploy /google-apps-script/Code.gs as a Web App and paste its URL here.
// Leave empty ('') to send RSVPs via WhatsApp only.
export const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzcsDhvTFMj_O0AE9A1Bk_HZ6GvKlhW1g4svvuuzdBnj_A_vb5S44qsMvAqfbX8yq0h/exec'

// Countdown target = the muhurat / lagna time.
export const TARGET_WEDDING_ISO_DATE = '2027-01-24T11:00:00+05:30' // wedding ceremony

const inviteConfig = {
  couple: {
    groom: {
      name: 'Madhuresh',
      fullName: '[GROOM FULL NAME]',
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      stateShort: 'UP',
      parentsLine: 'Cherished son of Ramesh, Kiran & Brijendra and Maya',
      image: null, // '/images/groom.jpg'
    },
    bride: {
      name: 'Sayantani',
      fullName: '[BRIDE FULL NAME]',
      city: 'Kolkata',
      state: 'West Bengal',
      stateShort: 'WB',
      parentsLine: 'Beloved daughter of Subhankar and Chandrani',
      image: null, // '/images/bride.jpg'
    },
    monogram: 'M ✦ S',
  },

  invocation: {
    hindi: 'ॐ श्री गणेशाय नमः',
    bengali: 'শ্রী শ্রী প্রজাপতয়ে নমঃ',
    blessingHindi: 'आपकी उपस्थिति प्रार्थनीय है',
    blessingBengali: 'আপনার উপস্থিতি একান্ত কাম্য',
  },

  // Front-page summary
  wedding: {
    dateDisplay: 'Sunday, 24 January 2027',
    venueDisplay: 'Satyajit Ray Park, Patuli, Kolkata',
    mapsUrl: GOOGLE_MAPS_URL, // [GOOGLE MAPS LINK PLACEHOLDER]
  },

  welcome: {
    coupleImage: '/images/couple.jpg',
  },

  /**
   * Events — order here = order on the page.
   * art: which built-in illustration to show when image is null
   *      (tilak | aiburobhat | mehendi | haldi | sangeet | baraat | wedding | reception)
   * tone: 'emerald' or 'crimson' card style
   */
  events: [
    {
      id: 'haldi',
      title: 'Haldi · Gaye Holud',
      native: 'हल्दी · গায়ে হলুদ',
      dateDisplay: '10:00 AM · Saturday, 23 January 2027',
      startISO: '2027-01-23T10:00:00+05:30',
      endISO: '2027-01-23T13:00:00+05:30',
      venue: VENUE,
      mapsUrl: GOOGLE_MAPS_URL,
      image: null,
      art: 'haldi',
      tone: 'crimson',
    },
    {
      id: 'baraat',
      title: 'Baraat',
      native: 'बारात',
      dateDisplay: '10:00 AM · Sunday, 24 January 2027',
      startISO: '2027-01-24T10:00:00+05:30',
      endISO: '2027-01-24T11:00:00+05:30',
      venue: VENUE,
      mapsUrl: GOOGLE_MAPS_URL,
      image: null,
      art: 'baraat',
      tone: 'crimson',
    },
    {
      id: 'wedding',
      title: 'Wedding Ceremony',
      native: 'शुभ विवाह · শুভ বিবাহ',
      dateDisplay: '11:00 AM · Sunday, 24 January 2027',
      startISO: '2027-01-24T11:00:00+05:30',
      endISO: '2027-01-24T15:00:00+05:30',
      venue: VENUE,
      mapsUrl: GOOGLE_MAPS_URL,
      image: null,
      art: 'wedding',
      tone: 'crimson',
    },
    {
      id: 'reception',
      title: 'Wedding Reception',
      native: 'रिसेप्शन · বউভাত',
      dateDisplay: '7:00 PM onwards · Sunday, 24 January 2027',
      startISO: '2027-01-24T19:00:00+05:30',
      endISO: '2027-01-24T23:30:00+05:30',
      venue: VENUE,
      mapsUrl: GOOGLE_MAPS_URL,
      image: null,
      art: 'reception',
      tone: 'emerald',
    },
  ],

  thingsToKnow: [
    { icon: 'weather', title: 'Weather', text: 'Late January in Kolkata is pleasant and dry — around 24–27°C by day, cooling to 13–15°C in the evening. Carry a light shawl or jacket for the night.' },
    { icon: 'parking', title: 'Parking', text: 'Parking space is available right in front of the venue.' },
  ],

  rsvp: {
    heading: 'Please RSVP',
    whatsappLink: WHATSAPP_RSVP_LINK, // [WHATSAPP_RSVP_LINK]
    sheetUrl: GOOGLE_SHEET_WEBAPP_URL,
  },

  finale: {
    heading: 'The countdown begins',
    targetISO: TARGET_WEDDING_ISO_DATE,
    closing: 'With love, the Families of Madhuresh & Sayantani',
  },

  audio: {
    src: '/audio/wedding.mp3',
    playMusicOnOpen: true, // music fades in when the guest taps to unveil (no sound effects)
  },

  // Theme the guest sees first: 'pastel' | 'royal' | 'night'
  defaultTheme: 'pastel',
}

export default inviteConfig
