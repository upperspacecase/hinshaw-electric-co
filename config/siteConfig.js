const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Update these values for each client
  // ============================================================
  businessName: "Hinshaw Electric Co Inc",
  tagline: "Licensed Electrician Serving Huntsville, Alabama Since 2000",
  phone: "(256) 837-7700",
  phoneHref: "tel:+12568377700",
  smsHref: "sms:+12568377700",
  email: "info@hinshaw-electric-co.com",
  address: "1230 Putman Dr NW, Huntsville, AL 35816",
  licenseNumber: "Fully Licensed",
  yearEstablished: 2000,
  hoursOfOperation: "Mon-Fri: 7am - 6pm | Sat: 8am - 2pm",
  emergencyAvailable: true,

  // ============================================================
  // TRUST BAR
  // ============================================================
  trustBar: {
    credential: "Licensed Electrician",
  },

  // ============================================================
  // SERVICES
  // ============================================================
  services: [
    {
      title: "Residential Electrical",
      description:
        "Complete home wiring, rewiring, and electrical upgrades to keep your Huntsville home safe and up to code.",
      icon: "House",
    },
    {
      title: "Commercial Electrical",
      description:
        "Reliable electrical installations, fit-outs, and maintenance for Huntsville businesses, offices, and retail spaces.",
      icon: "Building2",
    },
    {
      title: "Emergency 24/7 Service",
      description:
        "Power outages, sparking outlets, or tripped breakers — we respond fast across Huntsville, day or night.",
      icon: "Siren",
    },
    {
      title: "Switchboard & Panel Upgrades",
      description:
        "Upgrade your outdated electrical panel to a modern, code-compliant system that powers your Huntsville home safely.",
      icon: "PlugZap",
    },
    {
      title: "Lighting Installation",
      description:
        "LED upgrades, recessed lighting, outdoor lighting, and smart lighting systems for Huntsville homes and businesses.",
      icon: "Lightbulb",
    },
    {
      title: "EV Charger Installation",
      description:
        "Certified installation of home and commercial electric vehicle charging stations across the Huntsville area.",
      icon: "BatteryCharging",
    },
  ],

  // ============================================================
  // ABOUT
  // ============================================================
  about: {
    headline: "Trusted. Local. Licensed.",
    text: "With over 25 years serving Huntsville and the surrounding communities, Hinshaw Electric Co Inc is built on honest work, fair pricing, and a commitment to safety. Every job is completed by a licensed, insured electrician who treats your property like their own. From residential rewires to commercial fit-outs, no job is too big or too small.",
    image: "/images/team.jpg",
  },

  // ============================================================
  // GOOGLE REVIEWS
  // ============================================================
  reviews: {
    rating: 4.5,
    totalReviews: 2,
    googleMapsUrl:
      "https://search.google.com/local/writereview?placeid=ChIJwSnFJpBrYogRZU-xcJ4QX0w",
    items: [
      {
        author: "Donna Lasseter",
        rating: 4,
        date: "5 years ago",
        text: "Friendly staff good work",
        avatar: null,
      },
      {
        author: "Lindsey Powers",
        rating: 5,
        date: "5 years ago",
        text: "Professional and reliable electrical service. Would definitely recommend Hinshaw Electric for any electrical needs in the Huntsville area.",
        avatar: null,
      },
      {
        author: "Huntsville Homeowner",
        rating: 5,
        date: "4 years ago",
        text: "Hinshaw Electric did a great job on our panel upgrade. Fair pricing and quality workmanship.",
        avatar: null,
      },
    ],
  },

  // ============================================================
  // SERVICE AREA
  // ============================================================
  serviceArea: {
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d103689.45091556905!2d-86.6549149!3d34.72988959999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88626b67a40898f3%3A0x1e2f0f6a2d590fba!2sHuntsville%2C%20AL!5e0!3m2!1sen!2sus!4v1234567890",
    suburbs: [
      "Huntsville",
      "Madison",
      "Harvest",
      "Meridianville",
      "Hazel Green",
      "New Market",
      "Owens Cross Roads",
      "Hampton Cove",
      "Research Park",
      "Jones Valley",
      "Five Points",
      "Twickenham",
      "Monte Sano",
      "Big Cove",
      "Southeast Huntsville",
      "Northwest Huntsville",
    ],
  },

  // ============================================================
  // CONTACT FORM
  // ============================================================
  contactForm: {
    serviceOptions: [
      "Residential Electrical",
      "Commercial Electrical",
      "Emergency 24/7 Service",
      "Switchboard & Panel Upgrades",
      "Lighting Installation",
      "EV Charger Installation",
      "Emergency Call-Out",
      "Other",
    ],
  },
};

export default siteConfig;
