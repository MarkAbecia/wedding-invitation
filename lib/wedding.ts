// Edit your details here. Everything below is a placeholder.
export const wedding = {
  groom: "Mark",
  bride: "Raña",
  dateISO: "2027-01-16T14:00:00+08:00", // drives the countdown
  dateText: "Saturday, 16 January 2027",
  rsvpBy: "08 January 2027",
  events: [
    { name: "Guest arrival", time: "2:00 PM", place: "Kairos World Harvest Ministry", note: "Please be seated before the march." },
    { name: "Ceremony", time: "3:00 PM", place: "Kairos World Harvest Ministry", note: "Kindly keep phones silent." },
    { name: "Reception", time: "5:00 PM", place: "Kairos World Harvest Ministry", note: "Dinner, toasts and games." },
  ],
  attire: "Our motif is white, black and purple. Guests may wear any pastel color except purple, black and white.",
  dress: [
    { who: "Guests", colors: ["#f7a8a8", "#f6c68b", "#a8d8b9", "#a7c7e7", "#d7a9d8"], women: "Dress or formal separates in any color except black or white", men: "Polo, barong or suit and trousers in any color except black or white", avoid: "Black or white clothing, jeans, slippers" },
    { who: "Parents and Principal Sponsors", colors: ["#d8c3a5", "#111111"], women: "Beige dress", men: "Beige Barong Tagalog with black trousers", avoid: "Short dresses, sneakers" },
    { who: "Entourage", colors: ["#4b1d7a", "#111111"], women: "Purple Long Dress", men: "Black suit and white shirt", avoid: "Other shades of purple" },
  ],
  faq: [
    { q: "Can I bring a plus one?", a: "Seats are limited, so please only reserve what is on your invitation." },
    { q: "What about gifts?", a: "Your presence is enough. If you wish to give, a monetary gift is appreciated." },
    { q: "Is there parking?", a: "Parking is limited, so it is much better to get there without a vehicle." },
  ],
  story: "Our story began where our faith lives at church. What started as a simple connection quickly grew as we served together, learning not just each other’s strengths, but the real, unfiltered parts of who we are. Over the past 7-years, we’ve walked through seasons of growth, grace, and laughter. Now, with grateful hearts, we’re stepping forward in faith to start our forever as husband and wife.",
  gallery: [1, 2, 3, 4, 5, 6].map((n) => `/photos/${n}.jpg`),
  contact: { name: "Monaliza Marie G. Abecia", phone: "+63 900 000 0000" },
};
