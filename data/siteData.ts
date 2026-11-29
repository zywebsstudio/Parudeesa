export interface VillaRoom {
  id: string;
  name: string;
  subTitle: string;
  rate: string;
  rateNote: string;
  description: string;
  image: string;
  alt: string;
  poolHighlight: string;
  features: string[];
}

export interface GalleryItem {
  id: number;
  title: string;
  category: "Pool Villas" | "Interiors" | "Sky Deck & Nature" | "Amenities";
  image: string;
  alt: string;
}

export interface InclusionTabItem {
  id: string;
  name: string;
  shortLabel: string;
  image: string;
  alt: string;
  description: string;
}

export interface FacilityCard {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  villa: string;
  rating: number;
  title: string;
  review: string;
}

export const siteData = {
  location: {
    address: {
      line1: "Parudeesa Plantation Pool Villa",
      locality: "Vaduvanchal",
      district: "Wayanad",
      state: "Kerala",
      country: "India",
    },
    googleMapsUrl: "https://maps.app.goo.gl/QKc2ZPRgw9JydQUs5?g_st=iwb",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31295.12!2d76.2238466!3d11.5369654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba609f3e43343ef%3A0xc3cf9c9a6230f2ee!2sVaduvanchal%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },

  brand: {
    name: "Parudeesa",
    fullName: "Parudeesa Plantation Pool Villa",
    subtitle: "An Aesthetic Plantation Pool Villa",
    tagline: "An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    shortDescription:
      "An intimate, couple-friendly plantation pool villa sanctuary nestled in the emerald tea and areca estates of Vaduvanchal, Wayanad.",
    location: "Vaduvanchal, Wayanad, Kerala",
    googleMapsUrl: "https://maps.app.goo.gl/QKc2ZPRgw9JydQUs5?g_st=iwb",
    logo: "/logo/logo.png",
    logoText: "/logo/logotext.png",
    whatsapp: {
      number: "+917025191179",
      display: "+91 70251 91179",
      defaultMessage:
        "Hello Parudeesa! I would like to enquire about booking your Plantation Pool Villa in Vaduvanchal, Wayanad.",
    },
    phone: {
      number: "+917025191179",
      display: "+91 70251 91179",
      raw: "7025191179",
    },
    email: "parudeesaplantationpoolvillas@gmail.com",
    instagram:
      "https://www.instagram.com/parudeesa_poolvillas?gwpx=MXY1ODZlNGlpeDMwdQ%3D%3D&utm_source=qr",
    instagramHandle: "@parudeesa_poolvillas",
    developer: {
      name: "Zywebs",
      url: "https://www.zywebs.online/",
    },
  },

  stayDetails: {
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    rateAmount: "₹8,500/-",
    ratePeriod: "Per Night",
    rateBasis: "For 2 Adults (One Couple) on CP (Breakfast Included)",
    propertyBadge: "Couple Friendly Property",
    inclusions: [
      "Welcome Drink",
      "Evening Tea & Snacks",
      "Breakfast",
      "Wi-Fi",
      "Parking",
      "Indoor Games",
    ],
    bookingPolicy: [
      "50% advance payment is required to confirm the booking.",
      "Balance payment to be settled at the time of check-in.",
    ],
    cancellationPolicy:
      "The advance payment is refundable only if the booking is cancelled within 24 hours of making the reservation.",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/rooms" },
    { label: "Gallery", href: "/gallery" },
    { label: "Facility", href: "/facilities" },
    { label: "Contact Us", href: "/contact" },
  ],

  mobileBottomNav: [
    { label: "Home", href: "/", icon: "home" as const },
    { label: "About Us", href: "/about", icon: "about" as const },
    { label: "Rooms", href: "/rooms", icon: "rooms" as const },
    { label: "Gallery", href: "/gallery", icon: "gallery" as const },
    { label: "Contact Us", href: "/contact", icon: "contact" as const },
  ],

  pageBanners: {
    about: {
      title: "About Us",
      subtitle: "An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
      breadcrumb: "About Us",
      image:
        "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
      alt: "Parudeesa aesthetic plantation pool villas in Vaduvanchal, Wayanad",
    },
    rooms: {
      title: "Rooms & Villas",
      subtitle: "Private Infinity Pool Cottages • ₹8,500/- Per Night (CP)",
      breadcrumb: "Rooms",
      image:
        "/imgs/parudeesa-aesthetic-plantation-pool-villa-resort-wayanad.jpeg",
      alt: "Parudeesa private infinity pool villas in Vaduvanchal, Wayanad",
    },
    facilities: {
      title: "Facilities",
      subtitle: "Curated Comforts Amidst Emerald Tea Slopes",
      breadcrumb: "Facilities",
      image:
        "/imgs/parudeesa-viewpoint-bridge-deck-vaduvanchal-wayanad.jpeg",
      alt: "Elevated sky deck bridge at Parudeesa resort Wayanad",
    },
    gallery: {
      title: "Gallery",
      subtitle: "Real Glimpses of Parudeesa Plantation Pool Villa",
      breadcrumb: "Gallery",
      image:
        "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
      alt: "Private infinity pool deck at Parudeesa resort Wayanad",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Plan Your Escape in Vaduvanchal, Wayanad",
      breadcrumb: "Contact Us",
      image:
        "/imgs/parudeesa-plantation-dining-veranda-resort-wayanad.jpeg",
      alt: "Parudeesa dining veranda and hospitality lounge in Wayanad",
    },
  },

  hero: {
    topTitle: "VADUVANCHAL, WAYANAD • COUPLE FRIENDLY SANCTUARY",
    heading: "Parudeesa",
    subheading: "An Aesthetic Plantation Pool Villa",
    description:
      "Private infinity plunge pools, emerald tea slopes, and serene mornings designed exclusively for unhurried escapes.",
    desktopImage:
      "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
    mobileImage:
      "/imgs/parudeesa-aesthetic-sky-deck-sunset-resort-wayanad.jpeg",
    alt: "Parudeesa Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    ratePill: "₹8,500 / Night • 2 Adults (CP) • Breakfast Included",
  },

  about: {
    badge: "A SLICE OF",
    titleMain: "PARADISE",
    titleConnector: "in",
    titleLocation: "WAYANAD",
    subtitle: "An Aesthetic Plantation Pool Villa",
    description:
      "Nestled in the tranquil tea and areca-palm hills of Vaduvanchal, Wayanad, Parudeesa offers an intimate, couple-friendly retreat where privacy meets natural beauty. Wake up in forest-green gabled cottages overlooking emerald rows, step straight from your bedroom to your private infinity plunge pool, and unwind at our elevated sky deck as mountain mist rolls across the estate.",
    sketchTopImage: "/imgs/abtleft1.png",
    sketchTopAlt:
      "Hand-drawn sketch of Parudeesa Plantation Pool Villa cottage amidst trees in Wayanad",
    sketchBottomImage: "/imgs/abtleft2.png",
    sketchBottomAlt:
      "Line art illustration of couple overlooking emerald Vaduvanchal hills in Wayanad",
    leftImage:
      "/imgs/parudeesa-plantation-walk-steps-aesthetic-resort-wayanad.jpeg",
    leftAlt:
      "Stone steps winding through green tea plantations at Parudeesa resort Wayanad",
    rightImage:
      "/imgs/parudeesa-aesthetic-botanical-suite-resort-wayanad.jpeg",
    rightAlt:
      "Parudeesa aesthetic plantation pool villas and sky deck in Vaduvanchal, Wayanad",
    ctaLabel: "BOOK YOUR STAY",

    explore: {
      monogram: "E",
      words: ["XPLORE", "NJOY", "XPERIENCE"],
      description:
        "Every stay at Parudeesa includes thoughtful warm comforts — from your refreshing welcome drink and homemade Wayanad breakfast to evening tea, indoor games, high-speed Wi-Fi, and private estate parking.",
      leftImage:
        "/imgs/parudeesa-plantation-dining-veranda-resort-wayanad.jpeg",
      leftAlt:
        "Couple friendly private pool villa nestled in Vaduvanchal plantation, Wayanad",
      sectionBarTitle: "INCLUSIONS & EXPERIENCES",
      tabs: [


         {
          id: "welcome-drink",
          name: "Welcome Drink",
          shortLabel: "Welcome\nDrink",
          image:
            "/imgs/parudeesa-golden-hour-poolside-sitout-wayanad.jpeg",
          alt: "Golden hour poolside sit-out veranda at Parudeesa aesthetic villa Wayanad",
          description:
            "Be greeted with a refreshing estate welcome drink as you settle into the calm rhythm of Vaduvanchal.",
        },
        {
          id: "breakfast",
          name: "Breakfast (CP Plan)",
          shortLabel: "Breakfast\nIncluded",
          image:
            "/imgs/parudeesa-plantation-dining-veranda-resort-wayanad.jpeg",
          alt: "Plantation dining veranda serving complimentary breakfast at Parudeesa Wayanad",
          description:
            "Start your morning on our breezy plantation veranda with freshly prepared complimentary breakfast (CP plan included in your stay).",
        },
       
        {
          id: "evening-tea",
          name: "Evening Tea & Snacks",
          shortLabel: "Evening Tea\n& Snacks",
          image:
            "/imgs/parudeesa-tea-coffee-corner-aesthetic-villa-wayanad.jpeg",
          alt: "Aesthetic tea and coffee corner inside Parudeesa villa in Wayanad",
          description:
            "Savor hot evening tea and local snacks as the afternoon mist drifts across the surrounding tea garden.",
        },
        {
          id: "indoor-games",
          name: "Indoor Games",
          shortLabel: "Indoor\nGames",
          image:
            "/imgs/parudeesa-indoor-games-lounge-resort-wayanad.jpeg",
          alt: "Indoor games lounge with chess, ludo, and card games at Parudeesa Wayanad",
          description:
            "Enjoy relaxed evenings indoors with wooden chess, Ludo, tic-tac-toe, and classic board and card games.",
        },
        {
          id: "sky-deck",
          name: "Sky Deck & Walk",
          shortLabel: "Sky Deck\n& Trails",
          image:
            "/imgs/parudeesa-viewpoint-bridge-deck-vaduvanchal-wayanad.jpeg",
          alt: "Elevated sky deck bridge over tea plantations at Parudeesa Vaduvanchal",
          description:
            "Stroll across our signature elevated sky deck and stone plantation paths framed by tall silver oaks and cardamom hills.",
        },
        {
          id: "wifi-parking",
          name: "Wi-Fi & Parking",
          shortLabel: "Wi-Fi &\nParking",
          image:
            "/imgs/parudeesa-aerial-plantation-estate-parking-resort-wayanad.jpeg",
          alt: "Aerial view of Parudeesa plantation estate and private guest parking in Wayanad",
          description:
            "Stay connected effortlessly with complimentary Wi-Fi and convenient on-site private parking inside the estate.",
        },
      ] as InclusionTabItem[],
    },

    celebrate: {
      heading: "Couple Friendly\nPlantation Escape",
      subheading: "Vaduvanchal, Wayanad",
      tagline: "Whispered breezes, private pools, and unhurried mornings",
      description:
        "Thoughtfully designed as a serene, couple-friendly sanctuary, Parudeesa gives you your own secluded world surrounded by greenery. Lounge beside your private infinity pool on handcrafted teak chairs, gaze out from bright white-grid French windows, and share quiet moments in complete privacy.",
      leftImage:
        "/imgs/parudeesa-luxury-couple-bedroom-aesthetic-resort-wayanad.jpeg",
      leftAlt:
        "Aesthetic couple-friendly bedroom with teak bed at Parudeesa resort Wayanad",
      rightImage:
        "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
      rightAlt:
        "Private infinity plunge pool and teak deck chairs at Parudeesa Wayanad",
    },
  },

  rooms: {
    label: "ACCOMMODATIONS",
    heading: "Private Plantation Pool Villas",
    description:
      "Intimate forest-green villas perched over lush Wayanad tea slopes. Every villa features a private outdoor plunge pool, bright aesthetic interiors, ensuite rain shower, and thoughtful CP inclusions — at ₹8,500/- per night for 2 adults.",
    items: [
      {
        id: "plantation-pool-villa",
        name: "Plantation Private Pool Villa",
        subTitle: "Private Infinity Pool • Tea Garden View",
        rate: "₹8,500/-",
        rateNote: "Per Night • 2 Adults (CP — Breakfast Included)",
        description:
          "Our signature gabled plantation cottage opening directly onto an elevated blue-tiled private plunge pool, framed by palms and fresh mountain air.",
        image:
          "/imgs/parudeesa-aesthetic-plantation-pool-villa-resort-wayanad.jpeg",
        alt: "Parudeesa aesthetic plantation private pool villa in Vaduvanchal, Wayanad",
        poolHighlight: "Private Infinity Plunge Pool",
        features: [
          "Private Plunge Pool",
          "Breakfast Included (CP)",
          "Welcome Drink & Evening Tea",
          "Private Poolside Sit-Out",
          "Wi-Fi & Parking",
        ],
      },
      {
        id: "couple-sanctuary-villa",
        name: "Couple Sanctuary Pool Villa",
        subTitle: "Couple Friendly • Aesthetic Bedroom & Deck",
        rate: "₹8,500/-",
        rateNote: "Per Night • 2 Adults (CP — Breakfast Included)",
        description:
          "Crafted for couples seeking quiet seclusion. Features warm wooden furnishings, patterned mosaic floors, French grid doors to your pool deck, and serene plantation views.",
        image:
          "/imgs/parudeesa-private-pool-cottages-vaduvanchal-wayanad.jpeg",
        alt: "Couple friendly private pool cottages nestled in tea slopes at Parudeesa Wayanad",
        poolHighlight: "Couple Friendly Privacy",
        features: [
          "Couple Friendly Retreat",
          "French Doors to Pool",
          "Ensuite Rain Shower",
          "Indoor Games & Sky Deck",
          "Check-in 2 PM • Out 11 AM",
        ],
      },
    ] as VillaRoom[],
    spotlight: {
      leftImage:
        "/imgs/parudeesa-aesthetic-villa-bedroom-pool-access-wayanad.jpeg",
      leftAlt:
        "Aesthetic bedroom with glass French doors opening to private pool at Parudeesa Wayanad",
      rightImage:
        "/imgs/parudeesa-golden-hour-poolside-sitout-wayanad.jpeg",
      rightAlt:
        "Golden hour wooden lounge chairs beside private pool at Parudeesa Wayanad",
      circleTop: "2 Adults • CP Plan",
      circleMain: "₹8,500",
      circleBottom: "Per Night\nBreakfast Included",
    },
  },

  facilities: {
    label: "RESORT FACILITIES",
    heading: "Facilities & Comforts",
    subheading:
      "Thoughtful plantation amenities curated for a peaceful, unhurried stay in Vaduvanchal.",
    items: [
      {
        id: "private-pool",
        name: "Private Infinity Pool",
        subtitle: "Every Villa Includes Its Own Pool",
        description:
          "Each cottage comes with its own clean, private mosaic plunge pool overlooking lush green tea rows and tall palms — complete with teak lounge chairs for quiet poolside afternoons.",
        image:
          "/imgs/parudeesa-aerial-private-pool-villas-wayanad.jpeg",
        alt: "Aerial view of Parudeesa private infinity pool villas in Wayanad",
      },
      {
        id: "sky-deck",
        name: "Elevated Sky Deck",
        subtitle: "Bonfire & Panoramic Tea Views",
        description:
          "Walk out across our elevated white steel viewpoint bridge perched above the plantation canopy. Enjoy evening campfire warmth, mountain breezes, and golden sunset vistas.",
        image:
          "/imgs/parudeesa-aesthetic-campfire-sky-deck-resort-wayanad.jpeg",
        alt: "Aesthetic sky deck and campfire viewpoint over tea plantation in Wayanad",
      },
      {
        id: "indoor-games",
        name: "Indoor Games Lounge",
        subtitle: "Chess, Ludo & Board Games",
        description:
          "Unwind indoors during cozy misty evenings with handcrafted wooden chess, tic-tac-toe, Ludo, and UNO card games in a warm, welcoming lounge corner.",
        image:
          "/imgs/parudeesa-indoor-games-lounge-resort-wayanad.jpeg",
        alt: "Indoor games corner with chess and ludo at Parudeesa resort Wayanad",
      },
      {
        id: "dining-veranda",
        name: "Dining & Tea Veranda",
        subtitle: "Breakfast, Welcome Drink & Snacks",
        description:
          "Dine on our airy elevated plantation veranda where complimentary breakfast (CP), welcome drinks, and evening tea & snacks are served with panoramic garden views.",
        image:
          "/imgs/parudeesa-dining-lounge-sky-deck-resort-wayanad.jpeg",
        alt: "Plantation dining cottage and sky deck at Parudeesa Vaduvanchal Wayanad",
      },
    ] as FacilityCard[],
    quoteBanner: {
      line1: "Wander where the",
      highlight1: "PLANTATIONS",
      line2: "whisper and the",
      highlight2: "MIST",
      line3: "follows",
      bgImage:
        "/imgs/parudeesa-viewpoint-bridge-deck-vaduvanchal-wayanad.jpeg",
      alt: "Elevated viewpoint bridge deck over tea estate at Parudeesa Wayanad",
    },
  },

  gallery: {
    label: "VISUAL TOUR",
    heading: "Gallery & Villa Showcase",
    subheading:
      "Real moments captured across Parudeesa’s private pool villas, aesthetic interiors, and emerald Vaduvanchal estates.",
    categories: [
      "All",
      "Pool Villas",
      "Interiors",
      "Sky Deck & Nature",
      "Amenities",
    ] as const,
    items: [
      {
        id: 1,
        title: "Twin Private Pool Villas in Tea Garden",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-aesthetic-plantation-pool-villa-resort-wayanad.jpeg",
        alt: "Parudeesa aesthetic plantation pool villa twin cottages Wayanad",
      },
      {
        id: 2,
        title: "Private Infinity Pool & Teak Deck",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
        alt: "Private infinity pool with teak lounge chairs at Parudeesa Wayanad",
      },
      {
        id: 3,
        title: "Sunset Mist Over the Sky Deck",
        category: "Sky Deck & Nature",
        image:
          "/imgs/parudeesa-aesthetic-sky-deck-sunset-resort-wayanad.jpeg",
        alt: "Sunset mist over sky deck and villas at Parudeesa resort Wayanad",
      },
      {
        id: 4,
        title: "French Doors Opening to Private Pool",
        category: "Interiors",
        image:
          "/imgs/parudeesa-aesthetic-villa-bedroom-pool-access-wayanad.jpeg",
        alt: "Aesthetic villa bedroom opening directly to private pool in Wayanad",
      },
      {
        id: 5,
        title: "Warm Couple Suite & Mosaic Flooring",
        category: "Interiors",
        image:
          "/imgs/parudeesa-luxury-couple-bedroom-aesthetic-resort-wayanad.jpeg",
        alt: "Couple friendly aesthetic bedroom interior at Parudeesa Wayanad",
      },
      {
        id: 6,
        title: "Elevated Viewpoint Bridge & Tea Slopes",
        category: "Sky Deck & Nature",
        image:
          "/imgs/parudeesa-viewpoint-bridge-deck-vaduvanchal-wayanad.jpeg",
        alt: "Elevated viewpoint bridge deck above green tea gardens at Parudeesa",
      },
      {
        id: 7,
        title: "Plantation Dining Veranda",
        category: "Amenities",
        image:
          "/imgs/parudeesa-plantation-dining-veranda-resort-wayanad.jpeg",
        alt: "Open air plantation dining veranda at Parudeesa resort Wayanad",
      },
      {
        id: 8,
        title: "Indoor Games Corner",
        category: "Amenities",
        image:
          "/imgs/parudeesa-indoor-games-lounge-resort-wayanad.jpeg",
        alt: "Indoor games corner with chess, ludo, and cards at Parudeesa Wayanad",
      },
      {
        id: 9,
        title: "Golden Hour Poolside Veranda",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-golden-hour-poolside-sitout-wayanad.jpeg",
        alt: "Golden hour wooden lounge sitout next to pool at Parudeesa Wayanad",
      },
      {
        id: 10,
        title: "Botanical Aesthetic Villa Room",
        category: "Interiors",
        image:
          "/imgs/parudeesa-aesthetic-botanical-suite-resort-wayanad.jpeg",
        alt: "Botanical themed aesthetic bedroom suite at Parudeesa Wayanad",
      },
      {
        id: 11,
        title: "Modern Ensuite Rain Shower",
        category: "Interiors",
        image:
          "/imgs/parudeesa-modern-ensuite-bathroom-villa-wayanad.jpeg",
        alt: "Modern minimalist bathroom with patterned tiles at Parudeesa villa",
      },
      {
        id: 12,
        title: "Aerial View of Estate & Parking",
        category: "Sky Deck & Nature",
        image:
          "/imgs/parudeesa-aerial-plantation-estate-parking-resort-wayanad.jpeg",
        alt: "Aerial drone view of Parudeesa estate cottages and parking in Wayanad",
      },
      {
        id: 13,
        title: "Couple Friendly Pool Villa Amidst Palms",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-couple-friendly-pool-villa-resort-wayanad.jpeg",
        alt: "Couple friendly private pool villa surrounded by palms in Wayanad",
      },
      {
        id: 14,
        title: "Private Pool Cottages Side by Side",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-private-pool-cottages-vaduvanchal-wayanad.jpeg",
        alt: "Private pool cottages in Vaduvanchal tea plantation",
      },
      {
        id: 15,
        title: "Aerial View of Private Pool Roofs",
        category: "Pool Villas",
        image:
          "/imgs/parudeesa-aerial-private-pool-villas-wayanad.jpeg",
        alt: "Aerial drone view of private infinity pool villas at Parudeesa",
      },
      {
        id: 16,
        title: "Stone Steps Plantation Walkway",
        category: "Sky Deck & Nature",
        image:
          "/imgs/parudeesa-plantation-walk-steps-aesthetic-resort-wayanad.jpeg",
        alt: "Stone staircase through lush tea garden at Parudeesa Wayanad",
      },
      {
        id: 17,
        title: "Elevated Campfire Sky Deck View",
        category: "Amenities",
        image:
          "/imgs/parudeesa-aesthetic-campfire-sky-deck-resort-wayanad.jpeg",
        alt: "Top view of campfire sky deck in tea plantation at Parudeesa",
      },
      {
        id: 18,
        title: "Dining Cottage & Sky Deck Canopy",
        category: "Amenities",
        image:
          "/imgs/parudeesa-dining-lounge-sky-deck-resort-wayanad.jpeg",
        alt: "Parudeesa dining lounge cottage and sky deck in Vaduvanchal",
      },
      {
        id: 19,
        title: "Aesthetic Cottage Bedroom & Tiles",
        category: "Interiors",
        image:
          "/imgs/parudeesa-aesthetic-cottage-interior-bedroom-wayanad.jpeg",
        alt: "Aesthetic cottage bedroom interior with wooden bed and patterned tiles",
      },
      {
        id: 20,
        title: "Suite Walkthrough Out to Private Pool",
        category: "Interiors",
        image:
          "/imgs/parudeesa-villa-suite-walkthrough-pool-view-wayanad.jpeg",
        alt: "Interior suite view looking out onto private infinity pool",
      },
      {
        id: 21,
        title: "Tea & Coffee Station Corner",
        category: "Amenities",
        image:
          "/imgs/parudeesa-tea-coffee-corner-aesthetic-villa-wayanad.jpeg",
        alt: "In-room tea and coffee station with botanical curtains",
      },
      {
        id: 22,
        title: "Panoramic Estate & Tea Slopes",
        category: "Sky Deck & Nature",
        image:
          "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
        alt: "Wide panoramic view of Parudeesa plantation pool villas in Wayanad",
      },
    ] as GalleryItem[],
  },

  testimonials: {
    label: "GUEST VOICES",
    heading: "Hear What Our Guests Say About Their Parudeesa Moments",
    subheading:
      "Memorable couple getaways and quiet plantation retreats in Vaduvanchal, Wayanad.",
    storyCards: [
      {
        id: "story-1",
        title: "Misty Pool Mornings in Vaduvanchal",
        tag: "Couple Retreat",
        image:
          "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
        alt: "Misty pool mornings at Parudeesa plantation pool villa Wayanad",
      },
      {
        id: "story-2",
        title: "Aesthetic Comfort Amidst Tea Gardens",
        tag: "Villa Experience",
        image:
          "/imgs/parudeesa-aesthetic-botanical-suite-resort-wayanad.jpeg",
        alt: "Aesthetic suite interior at Parudeesa resort Wayanad",
      },
    ],
    items: [
      {
        id: "1",
        name: "Arjun & Meera",
        city: "Kochi, Kerala",
        villa: "Plantation Pool Villa",
        rating: 5,
        title: "Complete couple privacy & stunning aesthetic interiors",
        review:
          "Stepping straight from our bedroom through those white French doors to our own private plunge pool surrounded by tea plants was magical. Very calm, spotless, and truly couple-friendly.",
      },
      {
        id: "2",
        name: "Rohan & Kavya",
        city: "Bengaluru, Karnataka",
        villa: "Couple Sanctuary Villa",
        rating: 5,
        title: "The elevated sky deck at sunset is unforgettable",
        review:
          "Loved the welcome drink, evening tea and snacks on the veranda, and spending the evening on the sky deck watching mist roll across Vaduvanchal. Worth every rupee at ₹8,500 with breakfast included.",
      },
      {
        id: "3",
        name: "Nithin & Sneha",
        city: "Calicut, Kerala",
        villa: "Plantation Pool Villa",
        rating: 5,
        title: "Peaceful plantation stay away from crowded spots",
        review:
          "If you want quiet mornings, clean private pool water, indoor games for the evening, and warm hospitality, Parudeesa is a gem in Wayanad.",
      },
    ] as TestimonialItem[],
    hospitality: {
      badge: "HOSPITALITY & TIMINGS",
      heading: "Your Hosts in Vaduvanchal",
      description:
        "From your refreshing welcome drink on arrival to morning breakfast on the veranda and evening tea & snacks, our on-site team ensures every detail of your Parudeesa stay feels effortless, warm, and deeply private.",
      image:
        "/imgs/parudeesa-villa-suite-walkthrough-pool-view-wayanad.jpeg",
      alt: "Walkthrough view inside Parudeesa villa looking out to private pool in Wayanad",
      photoCaption:
        "Wake up to fresh mountain breeze, complimentary Kerala breakfast (CP), and direct pool access right outside your French doors.",
    },
  },

  instagram: {
    label: "INSTAGRAM MOMENTS",
    heading: "Explore More",
    handle: "@parudeesa_poolvillas",
    url: "https://www.instagram.com/parudeesa_poolvillas?gwpx=MXY1ODZlNGlpeDMwdQ%3D%3D&utm_source=qr",
    featuredImage:
      "/imgs/parudeesa-viewpoint-bridge-deck-vaduvanchal-wayanad.jpeg",
    featuredAlt:
      "Elevated sky deck viewpoint amidst emerald tea plantations at Parudeesa Wayanad",
    feed: [
      {
        id: 1,
        title: "Sunset Sky Deck",
        image:
          "/imgs/parudeesa-aesthetic-sky-deck-sunset-resort-wayanad.jpeg",
        alt: "Parudeesa sky deck at sunset in Wayanad",
      },
      {
        id: 2,
        title: "Private Infinity Pool",
        image:
          "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
        alt: "Parudeesa private infinity pool Wayanad",
      },
      {
        id: 3,
        title: "Aesthetic Villa Bed",
        image:
          "/imgs/parudeesa-aesthetic-cottage-interior-bedroom-wayanad.jpeg",
        alt: "Parudeesa aesthetic villa bedroom Wayanad",
      },
      {
        id: 4,
        title: "Tea & Coffee Corner",
        image:
          "/imgs/parudeesa-tea-coffee-corner-aesthetic-villa-wayanad.jpeg",
        alt: "Parudeesa aesthetic tea and coffee corner",
      },
      {
        id: 5,
        title: "Indoor Games Evening",
        image:
          "/imgs/parudeesa-indoor-games-lounge-resort-wayanad.jpeg",
        alt: "Parudeesa indoor games corner",
      },
      {
        id: 6,
        title: "Plantation Walk",
        image:
          "/imgs/parudeesa-plantation-walk-steps-aesthetic-resort-wayanad.jpeg",
        alt: "Parudeesa plantation steps walk in Vaduvanchal Wayanad",
      },
    ],
  },

  footer: {
    description:
      "Parudeesa — An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad. Couple-friendly private pool cottages at ₹8,500/night (CP).",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Rooms", href: "/rooms" },
      { label: "Facilities", href: "/facilities" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
    copyright: "© 2026 Parudeesa Plantation Pool Villa. All rights reserved.",
    creditText: "Designed & Developed by",
    creditName: "Zywebs",
    creditUrl: "https://www.zywebs.online/",
  },
};

export const getWhatsAppUrl = (customMessage?: string) => {
  const message = customMessage || siteData.brand.whatsapp.defaultMessage;
  return `https://wa.me/${siteData.brand.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(
    message
  )}`;
};

export const openBookingModal = (roomName?: string) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-booking-modal", {
        detail: { roomName: roomName || "" },
      })
    );
  }
};
