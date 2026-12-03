import { images } from "./../../lib/images";
import type { ProjectData } from "./types";

// All projects live here. This file replaced projects.json.
// To add a project: copy one object, paste it at the end of the array, change the values.
// The slug becomes the URL (/<slug>) and the project shows up on /projects automatically.
// Field names and what they do are documented in ./types.ts, TypeScript will flag any mistake.
export const projects: ProjectData[] = [
  {
    slug: "lodha-aureus",
    name: "Lodha Aureus",
    tagline: "Luxury residences in Sewri, South Mumbai",
    propertyType: "Luxury apartments",
    status: "Under-Contruction",
    possession: "March 27",
    developer: {
      name: "Lodha",
      description:
        "Lodha is a Mumbai-based real estate developer. Add verified background, completed projects and credibility details here. Lodha is a Mumbai-based real estate developer. Add verified background, completed projects and credibility details here. Lodha is a Mumbai-based real estate developer. Add verified background, completed projects and credibility details here.",
    },
    location: {
      locality: "Sewri",
      city: "Mumbai",
      state: "Maharashtra",
      address: "Sewri, South Mumbai, Maharashtra",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Lodha+Aureus+Sewri+Mumbai&output=embed",
    },
    rera: {
      number: "P51900000000",
      url: "https://maharera.maharashtra.gov.in",
    },
    heroImage: {
      src: "/images/projects/lodha-aureus/banner/desktop_banner1.jpg",
      alt: "Modern luxury residential tower at dusk",
      width: 2200,
      height: 1467,
    },
    logo: {
      src: "/images/logo/zenvara-logo.png",
      alt: "Lodha Aureus logo",
      width: 220,
      height: 64,
    },
    description: [
      "Lodha Aureus brings premium apartment living to Sewri, on Mumbai's eastern waterfront, within reach of South Mumbai's business districts.",
      "Located on Zakaria Bunder Road in Sewri, Lodha Aureus is an ultra-luxury residential development overlooking Mumbai's eastern waterfront. Spread across five acres, the project comprises two Art Deco-inspired high-rise towers rising to G+66 floors.",
    ],
    highlights: [
      {
        title: "Sewri location",
        description:
          "A South Mumbai address close to the island city's business districts.",
      },
      {
        title: "Lodha development",
        description:
          "Delivered by Lodha, one of Mumbai's best-known developers.",
      },
      {
        title: "Thoughtful planning",
        description: "Add confirmed planning and design features here.",
      },
      {
        title: "Everyday convenience",
        description:
          "Add confirmed on-site and neighbourhood conveniences here.",
      },
    ],
    specifications: [
      {
        label: "Location",
        value: "Sewri, Mumbai",
      },
      {
        label: "Developer",
        value: "Lodha",
      },
      {
        label: "Property type",
        value: "Luxury apartments",
      },
    ],
    overviewImage: {
      src: "/images/projects/lodha-aureus/overview/overview.jpg",
      alt: "Elegant living room with large windows",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        category: "Exterior",
        src: "/images/projects/lodha-aureus/gallery/gallery-1.jpg",
        alt: "Tower facade with glass balconies",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/lodha-aureus/gallery/gallery-2.jpg",
        alt: "Contemporary residence exterior",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/lodha-aureus/gallery/gallery-3.jpg",
        alt: "Spacious living and dining area",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/lodha-aureus/gallery/gallery-4.jpg",
        alt: "Modern home with landscaped frontage",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/lodha-aureus/gallery/gallery-5.jpg",
        alt: "Bright master bedroom",
        width: 1500,
        height: 1000,
      },
      {
        category: "Lifestyle",
        src: "/images/projects/lodha-aureus/gallery/gallery-6.jpg",
        alt: "Residence with pool and terrace",
        width: 1500,
        height: 1000,
      },
    ],
    videos: [
      {
        type: "youtube",
        src: "ZlKi3z64C2M",
        title: "Lodha Aureus - Project Overview",
        poster: {
          src: "/images/projects/lodha-aureus/banner/desktop_banner1.jpg",
          alt: "Lodha Aureus luxury residential tower",
          width: 1200,
          height: 675,
        },
        uploadDate: "2026-10-21",
      },
      {
        type: "youtube",
        src: "i3y36DROdMM",
        title: "Lodha Aureus - Project Walkthrough",
        poster: {
          src: "/images/projects/lodha-aureus/gallery/gallery-2.jpg",
          alt: "Lodha Aureus project walkthrough preview",
          width: 1200,
          height: 675,
        },
      },
    ],
    configurations: [
      {
        name: "2 BHK",
        carpetArea: "",
        price: "",
      },
      {
        name: "3 BHK",
        carpetArea: "",
        price: "",
      },
      {
        name: "4 BHK",
        carpetArea: "",
        price: "",
      },
    ],
    pricingDisclaimer:
      "Prices and areas are indicative and subject to change without notice. Please contact the sales team for current details.",
    amenities: [
      {
        name: "Swimming pool",
        description: "Lorem ipsum dolor sit amet.",
        icon: "pool",
        isFeatured: true,
        image: {
          src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=75",
          alt: "Residential swimming pool",
          width: 1200,
          height: 800,
        },
      },
      {
        name: "Landscaped garden",
        description: "Lorem ipsum dolor sit amet.",
        icon: "garden",
        isFeatured: true,
        image: {
          src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=75",
          alt: "Landscaped garden",
          width: 1200,
          height: 800,
        },
      },
      {
        name: "Gymnasium",
        description: "Lorem ipsum dolor sit amet.",
        icon: "gym",
        isFeatured: false,
      },
      {
        name: "Covered parking",
        description: "Lorem ipsum dolor sit amet.",
        icon: "parking",
        isFeatured: false,
      },
      {
        name: "Power backup",
        description: "Lorem ipsum dolor sit amet.",
        icon: "power",
        isFeatured: false,
      },
      {
        name: "24x7 security",
        description: "Lorem ipsum dolor sit amet.",
        icon: "security",
        isFeatured: false,
      },
    ],
    nearby: [
      {
        name: "Sewri railway station",
        category: "Rail",
      },
      {
        name: "Atal Setu (MTHL)",
        category: "Highway",
      },
      {
        name: "Chhatrapati Shivaji Maharaj International Airport",
        category: "Airport",
      },
    ],
    contact: {
      phone: "+9100000 00000",
      email: "info@zenvara.in",
      whatsapp: "+9100000 00000",
    },
    faqs: [
      {
        question: "Where is Lodha Aureus located?",
        answer:
          "Lodha Aureus is in Sewri, South Mumbai, Maharashtra. Confirm the full address with the sales team.",
      },
      {
        question: "What configurations are available?",
        answer:
          "Sample answer. Replace with the confirmed configurations and carpet areas.",
      },
      {
        question: "What is the price of an apartment?",
        answer:
          "Pricing is shared by the sales team and changes with floor, view and availability. Use the enquiry form to request current prices.",
      },
      {
        question: "When is possession?",
        answer:
          "Sample answer. Replace with the possession date from the RERA registration.",
      },
      {
        question: "How can I book a site visit?",
        answer:
          "Submit the enquiry form and the sales team will contact you to arrange a visit.",
      },
    ],
    seo: {
      title: "Lodha Aureus Sewri | Luxury Apartments in South Mumbai",
      description:
        "Explore Lodha Aureus, luxury apartments in Sewri, South Mumbai. View configurations, amenities, location and enquire for current prices.",
      socialImage:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=75",
    },
    legalDisclaimer:
      "This website is for information only and does not constitute an offer. Images are artistic impressions. Details are subject to change and approval by the relevant authorities.",
    projectArea: "5 acres",
    possessionYear: "2032",
    stats: [
      {
        value: "2",
        label: "Towers",
      },
      {
        value: "66",
        label: "Floors (G+66)",
      },
      {
        value: "354",
        label: "Residences",
      },
      {
        value: "25",
        label: "+ Amenities",
      },
      {
        value: "5",
        label: "Acres land parcel",
      },
      {
        value: "2032",
        label: "Possession year",
      },
    ],
    trustBadges: [
      "RERA registered",
      "Bank approved project",
      "1 km from Sewri station",
      "Prime South Mumbai address",
    ],
    // Slugs of other projects in this file. Their cards show up in "Similar projects" (max 3 recommended).
    // Example: similarProjects: ["project-one", "project-two", "project-three"]
    similarProjects: [],
  },
  {
    slug: "raheja-district",
    name: "Raheja District",
    tagline: "Premium 2 & 3 BHK residences in Juinagar, Navi Mumbai",
    propertyType: "Luxury apartments",
    status: "Under Construction",
    possession: "December 2029",
    developer: {
      name: "Raheja Universal",
      description:
        "Founded in 1980, Raheja Universal is a Mumbai-based real estate developer operating across the Mumbai Metropolitan Region. Its portfolio includes residential properties, IT parks and commercial developments.",
    },
    location: {
      locality: "Juinagar",
      city: "Navi Mumbai",
      state: "Maharashtra",
      address:
        "Raheja District, Opp. Juinagar Station Road, MIDC Industrial Area, Juinagar, Navi Mumbai, Maharashtra 400705",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Raheja+Lunaris+Juinagar+Navi+Mumbai&output=embed",
    },
    rera: {
      number: "PR1331012501769",
      url: "https://maharera.maharashtra.gov.in",
    },
    heroImage: {
      src: "/images/projects/raheja-district/banner/desktop-banner.png",
      alt: "Raheja Lunaris residential development at Juinagar",
      width: 2200,
      height: 1467,
    },
    logo: {
      src: "/images/projects/raheja-district/logo/logo.svg",
      alt: "Raheja Lunaris logo",
      width: 220,
      height: 64,
    },
    description: [
      "Raheja Lunaris is a premium residential development by Raheja Universal, located within the Raheja District township at Juinagar, Navi Mumbai. The project offers thoughtfully designed 2 and 3 BHK residences with contemporary interiors and modern lifestyle features.",
      "The development is part of an integrated township featuring residential, commercial and retail clusters. Residents can enjoy a range of lifestyle amenities, including a clubhouse, swimming pool, gymnasium, spa, jogging track and a proposed 5-acre District Park, along with convenient connectivity to major educational, healthcare and commercial destinations.",
    ],
    highlights: [
      {
        title: "Prime Juinagar location",
        description:
          "Located within Raheja District, Vashi NX, opposite Juinagar Station Road in Navi Mumbai.",
      },
      {
        title: "Premium residences",
        description:
          "Thoughtfully designed 2 and 3 BHK apartments with contemporary features and branded CP fittings.",
      },
      {
        title: "Integrated township",
        description:
          "Part of a mixed-use township featuring residential, commercial and retail developments.",
      },
      {
        title: "Lifestyle amenities",
        description:
          "Access to a clubhouse, swimming pool, gymnasium, spa, jogging track and a proposed 5-acre District Park.",
      },
    ],
    specifications: [
      {
        label: "Location",
        value: "Juinagar, Navi Mumbai",
      },
      {
        label: "Developer",
        value: "Raheja Universal",
      },
      {
        label: "Property type",
        value: "2 & 3 BHK Apartments",
      },
    ],
    overviewImage: {
      src: "/images/projects/raheja-district/banner/desktop-banner.png",
      alt: "Raheja Lunaris project overview",
      width: 1400,
      height: 933,
    },
    gallery: [
      {
        category: "Interiors",
        src: "/images/projects/raheja-district/gallery/g1-1400w.jpg",
        alt: "Raheja Lunaris residential exterior",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/raheja-district/gallery/g2-1400w.jpg",
        alt: "Raheja Lunaris apartment interiors",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/raheja-district/gallery/g3-1400w.jpg",
        alt: "Raheja Lunaris lifestyle amenities",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/raheja-district/gallery/g4-1400w.jpg",
        alt: "Raheja Lunaris swimming pool",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/raheja-district/gallery/g5-1400w.jpg",
        alt: "Raheja Lunaris clubhouse",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/raheja-district/gallery/g6-1400w.jpg",
        alt: "Raheja District township",
        width: 1500,
        height: 1000,
      },
    ],
    videos: [
      // {
      //   type: "youtube",
      //   src: "",
      //   title: "Raheja Lunaris - Project Overview",
      //   poster: {
      //     src: "",
      //     alt: "Raheja Lunaris project overview video",
      //     width: 1200,
      //     height: 675,
      //   },
      //   uploadDate: "",
      // },
      // {
      //   type: "youtube",
      //   src: "",
      //   title: "Raheja Lunaris - Project Walkthrough",
      //   poster: {
      //     src: "",
      //     alt: "Raheja Lunaris project walkthrough",
      //     width: 1200,
      //     height: 675,
      //   },
      // },
    ],
    configurations: [
      {
        name: "1 BHK",
        carpetArea: "435 sq. ft.",
        price: "₹1.10 Cr onwards",
      },
      {
        name: "2 BHK",
        carpetArea: "649–715 sq. ft.",
        price: "₹1.70 Cr onwards",
      },
      {
        name: "3 BHK",
        carpetArea: "1366–1406 sq. ft.",
        price: "₹4.9 Cr onwards",
      },
      {
        name: "4 BHK",
        carpetArea: "2032 sq. ft.",
        price: "₹7.5 Cr onwards",
      },
    ],
    pricingDisclaimer:
      "Prices and carpet areas are indicative and subject to change without notice. Please contact the sales team for the latest pricing, availability and cost sheet.",
    amenities: [
      {
        name: "Swimming pool",
        description:
          "Enjoy a refreshing swimming experience within the residential community.",
        icon: "pool",
        isFeatured: true,
        image: {
          src: "/images/common/swimming-pool.webp",
          alt: "Raheja Lunaris swimming pool",
          width: 1200,
          height: 800,
        },
      },
      {
        name: "Spa",
        description:
          "Relax and refresh with soothing spa treatments that help you feel calm, comfortable, and refreshed.",
        icon: "spa",
        isFeatured: true,
        image: {
          src: "/images/common/spa.webp",
          alt: "Raheja Spa",
          width: 1200,
          height: 800,
        },
      },
      {
        name: "Indoor games",
        description: "Indoor recreational activities for residents.",
        icon: "sports",
        isFeatured: false,
      },
      {
        name: "Jogging track",
        description: "Dedicated space for walking and outdoor fitness.",
        icon: "jogging",
        isFeatured: false,
      },
      {
        name: "Kids' play area",
        description: "A dedicated recreational space for children.",
        icon: "play",
        isFeatured: false,
      },
      {
        name: "Outdoor gym",
        description: "Outdoor fitness facilities for an active lifestyle.",
        icon: "gym",
        isFeatured: false,
      },
      {
        name: "Banquet Hall",
        description:
          "Celebrate special moments in a spacious banquet hall, perfect for hosting memorable events and gatherings.",
        icon: "banquet",
        isFeatured: false,
      },
      {
        name: "Clubhouse",
        description:
          "A welcoming space for social gatherings and community activities.",
        icon: "clubhouse",
        isFeatured: false,
      },
      {
        name: "Yoga & Meditation Room",
        description:
          "A peaceful space dedicated to yoga, meditation and wellness.",
        icon: "yoga",
        isFeatured: false,
      },
      {
        name: "CCTV Surveillance",
        description:
          "Enhanced security with CCTV cameras monitoring common areas and key access points.",
        icon: "cctv",
        isFeatured: false,
      },
      // {
      //   name: "Mini Theatre",
      //   description:
      //     "Enjoy a cinematic entertainment experience with family and friends.",
      //   icon: "theatre",
      //   isFeatured: false,
      // },
    ],
    nearby: [
      {
        name: "Juinagar Railway Station",
        category: "Railway",
      },
      {
        name: "DY Patil University",
        category: "Education",
      },
      {
        name: "Inorbit Mall",
        category: "Shopping",
      },
    ],
    contact: {
      phone: "+919920931788",
      email: "info@zenvara.co.in",
      whatsapp: "+919920931788",
    },
    faqs: [
      {
        question: "Where is Raheja Lunaris located?",
        answer:
          "Raheja Lunaris is located within Raheja District, opposite Juinagar Station Road, MIDC Industrial Area, Juinagar, Navi Mumbai, Maharashtra.",
      },
      {
        question: "Who is the developer of Raheja Lunaris?",
        answer:
          "Raheja Lunaris is developed by Raheja Universal, a real estate developer established in 1980.",
      },
      {
        question: "What configurations are available at Raheja Lunaris?",
        answer:
          "The project offers 2 BHK apartments with carpet areas of 452 and 649 sq. ft., and 3 BHK apartments with a carpet area of 725 sq. ft., as listed on the project website.",
      },
      {
        question: "What is the possession date of Raheja Lunaris?",
        answer:
          "The project website lists December 2029 as the expected possession timeline. Please verify the applicable phase-specific possession date with MahaRERA.",
      },
      {
        question: "What amenities are available at Raheja Lunaris?",
        answer:
          "Amenities listed include a clubhouse, indoor games, jogging track, kids' play area, outdoor gym, senior citizen corner, spa and swimming pool.",
      },
    ],
    seo: {
      title: "Raheja Lunaris Juinagar | 2 & 3 BHK Apartments in Navi Mumbai",
      description:
        "Explore Raheja Lunaris by Raheja Universal in Juinagar, Navi Mumbai. Discover 2 and 3 BHK apartments, carpet areas, pricing, amenities and location.",
      socialImage: "/images/projects/raheja-district/banner/desktop-banner.png",
    },
    legalDisclaimer:
      "This website is for informational purposes only and does not constitute an offer. Images are artistic impressions and indicative in nature. Prices, configurations, amenities, specifications and possession timelines are subject to change. Buyers should independently verify all project details and MahaRERA registration information before making any purchase decision.",
    projectArea: "60 acres",
    possessionYear: "2029",
    stats: [
      {
        value: "60",
        label: "Acres township",
      },
      {
        value: "G+32",
        label: "Storeys",
      },
      {
        value: "2 & 3",
        label: "BHK configurations",
      },
      {
        value: "2029",
        label: "Expected possession",
      },
      {
        value: "5",
        label: "Acres proposed District Park",
      },
      {
        value: "1980",
        label: "Developer established",
      },
    ],
    trustBadges: [
      "MahaRERA registered",
      "Established developer",
      "Integrated township",
      "Juinagar location",
    ],
    similarProjects: [],
  },

  {
    slug: "dream-meadows",
    name: "Dream Meadows",
    tagline: "An affluent life experience at the fresher side of Kharghar",
    propertyType: "Premium apartments",
    status: "Ongoing",
    possession: "March 2026",
    developer: {
      name: "Dream Developers",
      description:
        "Dream Developers has over 14 years of experience in the real estate industry, with 17+ delivered projects as per the supplied project data.",
    },
    location: {
      locality: "Upper Kharghar",
      city: "Navi Mumbai",
      state: "Maharashtra",
      address:
        "Rohinjan, Upper Kharghar, Opp. Gazebo Dhaba, Navi Mumbai, Maharashtra",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Dream+Meadows+Upper+Kharghar+Navi+Mumbai&output=embed",
    },
    rera: {
      number: "P52000078514",
      url: "https://maharera.maharashtra.gov.in",
    },
    heroImage: {
      src: "/images/projects/dream-meadows/desktop-banner.png",
      alt: "Dream Meadows residential development at Upper Kharghar",
      width: 2200,
      height: 1467,
    },
    logo: {
      src: "/images/projects/dream-meadows/logo.png",
      alt: "Dream Meadows logo",
      width: 220,
      height: 64,
    },
    description: [
      "Dream Meadows by Dream Developers is a premium residential development located at Rohinjan, Upper Kharghar, Navi Mumbai. Experience an affluent lifestyle surrounded by greenery and beautiful Kharghar Hill views.",
      "The project features 3 majestic skyscrapers rising up to 41 storeys, with more than 30 handpicked lifestyle amenities spread across a 1,35,000 sq. ft. podium. The development offers thoughtfully planned recreational, wellness and social spaces for residents.",
    ],
    highlights: [
      {
        title: "Prime Upper Kharghar Location",
        description:
          "Located at Rohinjan, Upper Kharghar, opposite Gazebo Dhaba, Navi Mumbai.",
      },
      {
        title: "3 Majestic Skyscrapers",
        description: "Three residential towers rising up to 41 storeys.",
      },
      {
        title: "30+ Lifestyle Amenities",
        description:
          "Handpicked lifestyle amenities spread across a 1,35,000 sq. ft. podium.",
      },
      {
        title: "Green Surroundings",
        description:
          "Nestled amidst greenery with beautiful views of the Kharghar Hills.",
      },
    ],
    specifications: [
      {
        label: "Location",
        value: "Upper Kharghar, Navi Mumbai",
      },
      {
        label: "Developer",
        value: "Dream Developers",
      },
      {
        label: "Property type",
        value: "1 & 2 BHK Apartments",
      },
    ],
    overviewImage: {
      src: "/images/projects/dream-meadows/overview.jpg",
      alt: "Dream Meadows project overview",
      width: 1500,
      height: 1000,
    },
    gallery: [
      {
        category: "Exterior",
        src: "/images/projects/dream-meadows/club-house.jpg",
        alt: "Raheja Lunaris swimming pool",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/raheja-district/gallery/g1-1400w.jpg",
        alt: "Raheja Lunaris residential exterior",
        width: 1500,
        height: 1000,
      },

      {
        category: "Exterior",
        src: "/images/projects/dream-meadows/gallery-3.jpg",
        alt: "Raheja Lunaris lifestyle amenities",
        width: 1500,
        height: 1000,
      },
      {
        category: "Interiors",
        src: "/images/projects/raheja-district/gallery/g2-1400w.jpg",
        alt: "Raheja Lunaris apartment interiors",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/dream-meadows/gallery-1.jpg",
        alt: "Raheja Lunaris clubhouse",
        width: 1500,
        height: 1000,
      },
      {
        category: "Exterior",
        src: "/images/projects/dream-meadows/gallery-2.jpg",
        alt: "Raheja District township",
        width: 1500,
        height: 1000,
      },
    ],
    videos: [],
    configurations: [
      {
        name: "1 BHK",
        carpetArea: "457–508 sq. ft.",
        price: "₹55 Lakh onwards",
      },
      {
        name: "2 BHK",
        carpetArea: "634–958 sq. ft.",
        price: "₹85 Lakh onwards",
      },
    ],
    pricingDisclaimer:
      "Prices and carpet areas are indicative and subject to change without notice. Please contact the sales team for the latest pricing, availability and cost sheet.",
    amenities: [
      {
        name: "Swimming Pool",
        description:
          "Enjoy a refreshing swimming experience within the residential community.",
        icon: "pool",
        isFeatured: true,
        image: {
          src: "/images/common/swimming-pool.webp",
          alt: "Dream Meadows swimming pool",
          width: 1200,
          height: 800,
        },
      },
      {
        name: "Spa & Wellness Centre",
        description:
          "Relax and refresh with dedicated spa and wellness facilities.",
        icon: "spa",
        isFeatured: true,
        image: {
          src: "/images/common/spa.webp",
          alt: "Dream Meadows spa and wellness centre",
          width: 1200,
          height: 800,
        },
      },

      {
        name: "Senior Citizen Lawn",
        description: "Relaxation space for senior citizens.",
        icon: "community",
        isFeatured: false,
      },
      {
        name: "Library & Study Area",
        description: "Quiet space for reading and studying.",
        icon: "community",
        isFeatured: false,
      },
      {
        name: "European Garden & Lawn",
        description: "Landscaped green spaces for relaxation.",
        icon: "garden",
        isFeatured: false,
      },

      {
        name: "Kids Play Area",
        description: "Dedicated play area for children.",
        icon: "play",
        isFeatured: false,
      },

      {
        name: "Turf",
        description: "Recreational cricket facility.",
        icon: "sports",
        isFeatured: false,
      },

      {
        name: "Jogging Track",
        description: "Dedicated jogging and walking pathway.",
        icon: "jogging",
        isFeatured: false,
      },

      {
        name: "Yoga & Meditation",
        description: "Dedicated space for mindfulness and meditation.",
        icon: "yoga",
        isFeatured: false,
      },
      {
        name: "Banquet / Multipurpose Hall",
        description: "Space for celebrations and social events.",
        icon: "banquet",
        isFeatured: false,
      },

      {
        name: "Gym",
        description: "Fitness facilities on the first floor.",
        icon: "gym",
        isFeatured: false,
      },

      {
        name: "Kids Pool",
        description: "Dedicated swimming space for children.",
        icon: "pool",
        isFeatured: false,
      },
      {
        name: "Rain & Adventure Pool",
        description: "Recreational water experience.",
        icon: "pool",
        isFeatured: false,
      },

      {
        name: "Barbeque Grill",
        description: "Outdoor barbeque and social gathering facility.",
        icon: "community",
        isFeatured: false,
      },
    ],
    nearby: [
      {
        name: "Kharghar Metro Station",
        category: "Metro",
        distance: "5 Mins",
      },
      {
        name: "Kharghar Railway Station",
        category: "Railway",
        distance: "10 Mins",
      },
      {
        name: "Kharghar Turbhe Link Road",
        category: "Highway",
        distance: "12 Mins",
      },
      {
        name: "Sion-Panvel Highway",
        category: "Highway",
        distance: "15 Mins",
      },
      {
        name: "Navi Mumbai International Airport",
        category: "Airport",
        distance: "25 Mins",
      },
      {
        name: "Atal Setu (MTHL)",
        category: "Infrastructure",
        distance: "25 Mins",
      },
    ],
    contact: {
      phone: "+917045091800",
      email: "info@dreamdevelopers.in",
      whatsapp: "+917045091800",
    },
    faqs: [
      {
        question: "Where is Dream Meadows located?",
        answer:
          "Dream Meadows is located at Rohinjan, Upper Kharghar, opposite Gazebo Dhaba, Navi Mumbai, Maharashtra.",
      },
      {
        question: "Who is the developer of Dream Meadows?",
        answer: "Dream Meadows is developed by Dream Developers.",
      },
      {
        question: "What is the RERA number of Dream Meadows?",
        answer:
          "Dream Meadows is registered under MahaRERA number P52000078514.",
      },
      {
        question: "What configurations are available at Dream Meadows?",
        answer: "The project offers 1 BHK and 2 BHK residential apartments.",
      },

      {
        question: "How many towers are there in Dream Meadows?",
        answer:
          "Dream Meadows features 3 residential towers rising up to 41 storeys.",
      },
    ],
    seo: {
      title: "Dream Meadows Upper Kharghar | 1 & 2 BHK Flats in Navi Mumbai",
      description:
        "Explore Dream Meadows by Dream Developers in Upper Kharghar, Navi Mumbai. Discover 1 & 2 BHK apartments, carpet areas, prices, 30+ amenities and location.",
      socialImage: "/images/projects/dream-meadows/banner/desktop-banner.png",
    },
    legalDisclaimer:
      "This website is for informational purposes only and does not constitute an offer. Images are artistic impressions and indicative in nature. Prices, configurations, amenities, specifications and possession timelines are subject to change. Buyers should independently verify all project details and MahaRERA registration information before making any purchase decision.",
    projectArea: "3 acres",
    possessionYear: "2026",
    stats: [
      {
        value: "3",
        label: "Residential towers",
      },
      {
        value: "G+41",
        label: "Storeys",
      },
      {
        value: "900+",
        label: "Residences",
      },
      {
        value: "30+",
        label: "Lifestyle amenities",
      },
      {
        value: "3",
        label: "Acres land parcel",
      },
      {
        value: "14+",
        label: "Years of experience",
      },
    ],
    trustBadges: [
      "MahaRERA registered",
      "All national banks approved",
      "30+ lifestyle amenities",
      "Upper Kharghar location",
    ],
    similarProjects: [],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((project) => project.slug === slug);
}

// Fail early (at build / dev start) if a "similarProjects" slug is wrong.
for (const project of projects) {
  for (const slug of project.similarProjects) {
    if (slug === project.slug) {
      throw new Error(
        `Project "${project.slug}" lists itself in similarProjects.`,
      );
    }
    if (!getProjectBySlug(slug)) {
      throw new Error(
        `Project "${project.slug}": similarProjects slug "${slug}" does not exist in projects.ts.`,
      );
    }
  }
}
