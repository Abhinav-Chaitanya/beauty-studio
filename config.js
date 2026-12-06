/* ==========================================================================
   CLIENT CONFIG — the ONLY file you edit for a new salon.
   Change the values below, replace the photos in /images, and you're done.
   (Also update the 7 marked lines at the top of index.html — see README.)
   ========================================================================== */

window.SALON = {
  /* ---------- Basics ---------- */
  name: "Beauty Studio",
  tagline: "Where elegance meets expertise",
  city: "Mumbai",
  heroLabel: "Luxury Salon · Mumbai",   // small text above the name in the hero
  timezone: "Asia/Kolkata",            // used for "Open now" and today's highlight
  description:
    "Premium hair, skin and bridal makeup studio in Khar West, Mumbai. Expert stylists, hygienic setup and international products.",

  /* ---------- Contact ----------
     phone:    shown on the site and used for "Call Now" (include +91)
     whatsapp: digits only, with country code, no + or spaces            */
  phone: "+91 86882 60078",
  whatsapp: "918688260078",
  whatsappMessage: "Hi Beauty Studio! I saw your website and would like to book an appointment.",
  email: "hello@beautystudio.in",

  /* ---------- Address & Map ----------
     mapsLink:  the "Share" link from Google Maps for the salon (used for Get Directions)
     mapsQuery: what the embedded map searches for — the salon's name + address works best */
  address: {
    street: "Shop 4, Sea Breeze Apartments, 14th Road",
    area: "Khar West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400052",
    country: "IN"
  },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=14th+Road+Khar+West+Mumbai+400052",
  mapsQuery: "14th Road, Khar West, Mumbai 400052",
  geo: { lat: 19.0712, lng: 72.8347 }, // optional, used for Google search data

  /* ---------- Opening hours (24h format, "closed" for closed days) ---------- */
  hours: [
    { day: "Monday",    open: "10:00", close: "20:00" },
    { day: "Tuesday",   open: "10:00", close: "20:00" },
    { day: "Wednesday", open: "10:00", close: "20:00" },
    { day: "Thursday",  open: "10:00", close: "20:00" },
    { day: "Friday",    open: "10:00", close: "20:00" },
    { day: "Saturday",  open: "10:00", close: "20:00" },
    { day: "Sunday",    open: "10:00", close: "14:00" }
  ],

  /* ---------- About ---------- */
  about: {
    heading: "Beauty, crafted with care",
    text:
      "For over eight years, Beauty Studio has been Khar's quiet secret for flawless hair, glowing skin and unforgettable bridal looks. Our certified stylists use only premium, skin-safe products, every tool is sterilised after each client, and every visit begins with a personal consultation — because no two faces, and no two stories, are the same.",
    image: "images/about.jpg"
  },

  /* ---------- Counter row ---------- */
  stats: [
    { value: 500, suffix: "+", label: "Happy Clients" },
    { value: 8,   suffix: "+", label: "Years" },
    { value: 15,  suffix: "+", label: "Services" }
  ],

  /* ---------- Services (price in ₹; use "from" for starting prices) ---------- */
  currency: "₹",
  services: [
    { name: "Haircut & Styling",  price: 499,   from: true,  description: "Precision cut, wash and blow-dry tailored to your face shape." },
    { name: "Hair Colour",        price: 1999,  from: true,  description: "Global colour, highlights or balayage with ammonia-free brands." },
    { name: "Keratin Treatment",  price: 3999,  from: true,  description: "Smooth, frizz-free, glossy hair that lasts for months." },
    { name: "Hair Spa",           price: 999,   from: false, description: "Deep-conditioning ritual with scalp massage to revive dull hair." },
    { name: "Classic Facial",     price: 1199,  from: true,  description: "Cleanse, exfoliate and hydrate for an instant natural glow." },
    { name: "Threading",          price: 60,    from: true,  description: "Eyebrows, upper lip and face — quick, clean and precise." },
    { name: "Waxing",             price: 399,   from: true,  description: "Gentle rica and chocolate wax options for smooth skin." },
    { name: "Manicure",           price: 599,   from: false, description: "Nail shaping, cuticle care, massage and polish of your choice." },
    { name: "Pedicure",           price: 799,   from: false, description: "Relaxing soak, scrub, massage and a perfect polish finish." },
    { name: "Bridal Makeup",      price: 14999, from: true,  description: "HD or airbrush bridal look with hairstyling and draping." }
  ],

  /* ---------- Offers ---------- */
  offers: [
    { title: "20% Off Your First Visit", detail: "New to Beauty Studio? Enjoy 20% off any service on your first appointment.", badge: "New clients" },
    { title: "Bridal Package",           detail: "Bridal makeup + pre-bridal facial + hair spa together at ₹17,999 (save ₹3,000).", badge: "Wedding season" },
    { title: "Weekday Glow",             detail: "Facial + manicure for ₹1,499 every Tuesday and Wednesday.", badge: "Tue & Wed" }
  ],

  /* ---------- Gallery (6 photos in /images) ---------- */
  gallery: [
    { src: "images/gallery-1.jpg", alt: "Stylist blow-drying a client's hair" },
    { src: "images/gallery-2.jpg", alt: "Close-up of professional makeup application" },
    { src: "images/gallery-3.jpg", alt: "Client relaxing during a facial treatment" },
    { src: "images/gallery-4.jpg", alt: "Glossy manicured nails" },
    { src: "images/gallery-5.jpg", alt: "Relaxing hair wash at the salon" },
    { src: "images/gallery-6.jpg", alt: "Soft, styled long hair" }
  ],

  /* ---------- Images ---------- */
  heroImage: "images/hero.jpg",
  logo: "",               // e.g. "images/logo.png" — leave empty to show the name as text
  ogImage: "images/og-image.jpg",

  /* ---------- Social links (leave "" to hide an icon) ---------- */
  social: {
    instagram: "https://www.instagram.com/",
    youtube:   "https://www.youtube.com/",
    facebook:  "https://www.facebook.com/"
  },

  /* ---------- Booking form ----------
     true:  "Book Now" and "Book this" open a form (service, date, time, name)
            that sends a neat booking message on WhatsApp.
     false: those buttons go straight to WhatsApp (simpler "Basic" plan).
     The floating WhatsApp and Call buttons always go straight through.   */
  bookingForm: true,
  slotMinutes: 30,      // gap between time slots
  bookingDays: 14,      // how many days ahead customers can pick

  /* ---------- Demo label ----------
     Shown in the footer. Set to "" for a real client's live site. */
  demoNotice: "Sample website for demonstration. Name, address, prices and photos are illustrative.",

  /* ---------- Footer credit ---------- */
  credit: { name: "Abhinav Chaitanya", url: "" },

  /* ---------- Search-engine data ---------- */
  priceRange: "₹₹",
  siteUrl: "https://beauty-studio.pvac2005.workers.dev" // the live address, no slash at the end
};
