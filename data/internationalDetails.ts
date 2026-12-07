
import { internationalDestinations } from "./international";


export type PackageItinerary = {
  day: number;
  title: string;
  description: string;
};

export type HolidayPackage = {
  id: string;
  title: string;
  duration: string;
  description: string;

  // Optional package information
  highlights?: string[];
  coveredPlaces?: string[];

  // Optional pricing
  price?: number;
  priceLabel?: string;

  // Optional detailed package sections
  itinerary?: PackageItinerary[];
  inclusions?: string[];
  exclusions?: string[];
};

export type DestinationFAQItem = {
  question: string;
  answer: string;
};

export type DestinationDetail = {
  slug: string;
  name: string;
  title: string;
  image: string;
  description: string;

  // Optional destination information
  whyVisit?: string;
  bestTime?: string;
  duration?: string;
  howToReach?: string;

  // Optional destination sections
  packages?: HolidayPackage[];
  faqs?: DestinationFAQItem[];

  // Optional travel categories
  honeymoonText?: string;
  familyText?: string;
  groupText?: string;
};


// const destinationContent: Record<
//   string,
//   Pick<
//     DestinationDetail,
//     "whyVisit" | "bestTime" | "duration" | "howToReach" | "packages" | "faqs"
//   >
// > = {

type DestinationContent = Pick<
  DestinationDetail,
  | "whyVisit"
  | "bestTime"
  | "duration"
  | "howToReach"
  | "packages"
  | "faqs"
  | "honeymoonText"
  | "familyText"
  | "groupText"
>;

const destinationContent: Record<string, DestinationContent> = {
  dubai: {
    whyVisit:
      "Dubai combines modern architecture, desert adventures, luxury shopping and family-friendly attractions. Explore Burj Khalifa, Dubai Mall, Palm Jumeirah and traditional souks.",
    bestTime:
      "November to March is generally ideal for outdoor sightseeing and desert activities. Summer months are much hotter.",
    duration:
      "A 3 to 5-day itinerary is a good starting point for Dubai's main attractions. Longer trips can include Abu Dhabi.",
    howToReach:
      "Dubai International Airport (DXB) is connected to several major Indian cities through direct and connecting flights.",
    packages: [
      {
        id: "dubai-4d",
        title: "Dubai Discovery Tour",
        duration: "3 Nights / 4 Days",
        description: "A short Dubai city and desert experience.",
        highlights: ["City Tour", "Burj Khalifa", "Desert Safari"],
      },
      {
        id: "dubai-5d",
        title: "Dubai Family Holiday",
        duration: "4 Nights / 5 Days",
        description: "A relaxed family-oriented Dubai itinerary.",
        highlights: ["Dubai Mall", "Marina", "Family Attractions"],
      },
      {
        id: "dubai-6d",
        title: "Dubai Extended Escape",
        duration: "5 Nights / 6 Days",
        description: "Explore Dubai with additional leisure time.",
        highlights: ["Palm Jumeirah", "Desert Experience", "Leisure"],
      },
    ],
    faqs: [
      {
        question: "Is desert safari included in every package?",
        answer:
          "Not necessarily. Inclusions depend on the selected itinerary. Please confirm with our travel expert.",
      },
      {
        question: "Do I need a visa for Dubai?",
        answer:
          "Visa requirements depend on your nationality and travel documents. Contact our team for guidance on current requirements.",
      },
      {
        question: "Can Abu Dhabi be added to the trip?",
        answer:
          "Yes, a custom itinerary can include an Abu Dhabi day trip.",
      },
      {
        question: "How hot is Dubai during summer?",
        answer:
          "Summer is generally very hot, so indoor attractions and suitable travel timings are recommended.",
      },
      {
        question: "How can I book a customized Dubai trip?",
        answer:
          "Contact LV Sky High through WhatsApp or the contact page with your dates, budget and group size.",
      },
    ],
  },

  thailand: {
    whyVisit:
      "Thailand offers beautiful islands, lively cities, temples, tropical beaches and a wide variety of experiences for families and couples.",
    bestTime:
      "November to February is generally comfortable for many destinations, although weather varies by region.",
    duration:
      "5 to 7 days works well for combining Bangkok with Pattaya or Phuket.",
    howToReach:
      "International flights connect major Indian cities with Bangkok and Phuket, depending on airline schedules.",
    packages: [
      {
        id: "thailand-5d",
        title: "Bangkok & Pattaya Escape",
        duration: "4 Nights / 5 Days",
        description: "City experiences and coastal leisure.",
        highlights: ["Bangkok", "Pattaya", "Sightseeing"],
      },
      {
        id: "thailand-6d",
        title: "Phuket Island Holiday",
        duration: "5 Nights / 6 Days",
        description: "A relaxing island-focused itinerary.",
        highlights: ["Phuket", "Island Excursion", "Beaches"],
      },
    ],
    faqs: [
      {
        question: "Which places should I visit in Thailand?",
        answer:
          "Bangkok, Pattaya, Phuket and Krabi are popular choices, depending on your interests.",
      },
      {
        question: "Is Thailand suitable for family holidays?",
        answer:
          "Yes, Thailand offers beaches, attractions and resorts suitable for different age groups.",
      },
      {
        question: "Can I customize my Thailand package?",
        answer:
          "Yes, LV Sky High can help plan an itinerary based on your travel requirements.",
      },
    ],
  },

  "malaysia-singapore": {
    whyVisit:
      "Combine Kuala Lumpur's city attractions, Genting Highlands and Singapore's famous landmarks in one multi-country holiday.",
    bestTime:
      "Both destinations can be visited year-round, although tropical rainfall and humidity are common.",
    duration:
      "6 to 8 days is a useful starting point for a combined itinerary.",
    howToReach:
      "International flights serve Kuala Lumpur and Singapore from various Indian airports.",
    packages: [
      {
        id: "malaysia-singapore-7d",
        title: "Malaysia & Singapore Highlights",
        duration: "6 Nights / 7 Days",
        description: "Explore two destinations in one journey.",
        highlights: ["Kuala Lumpur", "Genting Highlands", "Singapore"],
      },
    ],
    faqs: [
      {
        question: "Can I visit Malaysia and Singapore in one trip?",
        answer:
          "Yes, a combined itinerary can cover major attractions in both destinations.",
      },
      {
        question: "Do both countries have separate entry requirements?",
        answer:
          "Yes, entry requirements must be checked separately for each destination.",
      },
    ],
  },

  bali: {
    whyVisit:
      "Bali is known for scenic rice terraces, temples, tropical beaches, wellness retreats and romantic resorts.",
    bestTime:
      "April to October is generally Bali's drier season.",
    duration:
      "5 to 7 days allows time for Ubud and coastal areas.",
    howToReach:
      "Fly to Ngurah Rai International Airport in Bali, using available direct or connecting flights.",
    packages: [
      {
        id: "bali-6d",
        title: "Beautiful Bali Escape",
        duration: "5 Nights / 6 Days",
        description: "Discover Bali's culture, nature and beaches.",
        highlights: ["Ubud", "Temples", "Beaches"],
      },
    ],
    faqs: [
      {
        question: "Is Bali good for honeymoon trips?",
        answer:
          "Yes, Bali is popular for romantic villas, scenic locations and private experiences.",
      },
      {
        question: "Can I include Ubud and beach resorts?",
        answer:
          "Yes, a custom itinerary can combine both areas.",
      },
    ],
  },

  maldives: {
    whyVisit:
      "The Maldives is famous for turquoise lagoons, white-sand beaches, overwater villas and marine experiences.",
    bestTime:
      "November to April is generally a popular period for drier weather.",
    duration:
      "4 to 6 days is a common choice for a resort holiday.",
    howToReach:
      "Fly to Velana International Airport in Malé, followed by a resort transfer.",
    packages: [
      {
        id: "maldives-5d",
        title: "Maldives Island Retreat",
        duration: "4 Nights / 5 Days",
        description: "Enjoy a relaxing tropical island escape.",
        highlights: ["Island Resort", "Beach Leisure", "Snorkelling"],
      },
    ],
    faqs: [
      {
        question: "Are resort transfers included?",
        answer:
          "Transfer arrangements depend on the selected resort and package.",
      },
      {
        question: "Is Maldives suitable for honeymoon trips?",
        answer:
          "Yes, many resorts offer romantic accommodation and experiences.",
      },
    ],
  },

  // "sri-lanka": {
  //   whyVisit:
  //     "Sri Lanka offers cultural landmarks, scenic tea plantations, wildlife experiences and beautiful coastal destinations.",
  //   bestTime:
  //     "The ideal season depends on the region because weather patterns differ across the island.",
  //   duration:
  //     "5 to 8 days can cover several major attractions.",
  //   howToReach:
  //     "International flights connect India with Colombo, subject to schedules.",
  //   packages: [
  //     {
  //       id: "sri-lanka-6d",
  //       title: "Sri Lanka Scenic Discovery",
  //       duration: "5 Nights / 6 Days",
  //       description: "Explore culture, hill country and scenic landscapes.",
  //       highlights: ["Kandy", "Ella", "Coastal Leisure"],
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Can I combine beaches and hill stations?",
  //       answer:
  //         "Yes, a custom itinerary can include both coastal and hill-country destinations.",
  //     },
  //     {
  //       question: "Is Sri Lanka suitable for family holidays?",
  //       answer:
  //         "Yes, it offers a variety of cultural, nature and leisure experiences.",
  //     },
  //   ],
  // },


"sri-lanka": {
  whyVisit:
    "Explore Sri Lanka's cultural heritage, scenic tea plantations, beautiful waterfalls, wildlife experiences and relaxing beaches. Discover Colombo, Kandy, Nuwara Eliya and Bentota in one memorable holiday.",

  bestTime:
    "The ideal travel season depends on the regions you plan to visit, as weather conditions vary across Sri Lanka. Check seasonal conditions before confirming your travel dates.",

  duration:
    "6 Nights / 7 Days is ideal for exploring Colombo, Kandy, Nuwara Eliya and Bentota with a combination of cultural sightseeing, hill-country experiences and coastal leisure.",

  howToReach:
    "Enjoy convenient round-trip Air India flights from Delhi to Colombo, subject to confirmed flight schedules. Airport assistance and transfers are included in the package.",

  packages: [
    {
      id: "sri-lanka-6-nights-7-days",
      title:
        "Sri Lanka Holiday Package – 6 Nights / 7 Days with 4-Star Hotels & Flights",

      duration: "6 Nights / 7 Days",

      description:
        "Discover Sri Lanka with a 7-day holiday covering Colombo, Kandy, Nuwara Eliya and Bentota. Enjoy round-trip Air India flights from Delhi, 4-star hotel accommodation, daily breakfast, private mini coach transfers and an English-speaking national guide.",

      highlights: [
        "Colombo City Tour",
        "Pinnawala Elephant Experience",
        "Kandy Cultural Show",
        "Temple of the Tooth",
        "Nuwara Eliya Tea Factory",
        "Ramboda Falls",
        "Sita Amman Temple",
        "Bentota Beach",
        "Madu River",
        "Kosgoda Turtle Conservation Project",
      ],

      inclusions: [
        "Round-trip Air India flights from Delhi",
        "6 nights accommodation in 4-star hotels",
        "1 night stay in Colombo",
        "2 nights stay in Kandy",
        "1 night stay in Nuwara Eliya",
        "2 nights stay in Bentota",
        "Daily breakfast at hotels",
        "Arrival assistance and garland welcome",
        "Mini coach transfers",
        "English-speaking national guide",
        "One 500 ml water bottle per person per day",
        "Parking charges and highway tolls",
        "Airport transfer on departure",
        "All applicable Sri Lankan taxes",
      ],

      exclusions: [
        "Entrance fees not specifically included in the package",
        "All lunches and dinners",
        "Visa charges",
        "Video and camera permits",
        "Water sports at Bentota",
        "Shopping and personal expenses",
        "Early check-in and late check-out charges",
        "Meals outside the stated meal plan",
      ],

      itinerary: [
        {
          day: 1,
          title: "Arrival in Colombo & City Tour",
          description:
            "Arrive at Colombo International Airport (CMB). As per the provided itinerary, Air India flight AI 283 arrives at 10:55. Receive a traditional welcome and airport assistance before transferring to your Colombo hotel by mini coach with an English-speaking national guide. Explore Galle Face Green, Old Parliament, Dutch Hospital Square, Red Mosque (Jami Ul Alfar), Pettah Market, Lotus Tower (entrance not included), Viharamahadevi Park, Town Hall, Lotus Theatre (window show), Independence Square, Gangaramaya Temple and Port City beach area. Shopping options include One Galle Face Mall, Colombo City Centre, Liberty Plaza, ODEL and Dutch Hospital precinct. Colombo nightlife is optional with one-way drop only. Overnight stay in Colombo.",
        },
        {
          day: 2,
          title: "Colombo to Kandy",
          description:
            "Enjoy breakfast at the hotel before transferring to Kandy. Visit Pinnawala Elephant Orphanage or the Happy Elephant Experience (entrance not included). En route, enjoy a complimentary visit to the Spice and Herbal Garden at Mawanella, where you can learn about cloves, pepper, ginger, nutmeg and cinnamon. Overnight stay in Kandy.",
        },
        {
          day: 3,
          title: "Kandy City Tour & Cultural Experience",
          description:
            "After breakfast, visit Dalada Maligawa, also known as the Temple of the Tooth, believed to house the left upper canine tooth of Lord Buddha (entrance not included). Explore Kandy city and visit the Peradeniya Royal Botanical Garden (entrance not included), known for its orchids, spices, medicinal plants and palms. Enjoy a Kandy Cultural Show and Gem Museum complimentary combined visit, featuring traditional Sri Lankan folk dances. Overnight stay in Kandy.",
        },
        {
          day: 4,
          title: "Kandy to Nuwara Eliya",
          description:
            "After breakfast, transfer to Nuwara Eliya. Visit the beautiful Ramboda Falls and enjoy a complimentary tea factory visit and experience. Continue with Nuwara Eliya city sightseeing, including Gregory Lake, where optional activities include boat rides, jet skiing and pedal boating, or enjoy a lakeside walk. Visit a strawberry plantation and enjoy a glass of fresh strawberries, followed by Victoria Park, the Race Course and the Golf Course. Overnight stay in Nuwara Eliya.",
        },
        {
          day: 5,
          title: "Nuwara Eliya to Bentota",
          description:
            "After breakfast, visit Sita Amman Temple and Hakgala Botanical Gardens, also known as Ashok Vatika, both associated with the Ramayana story (entrance not included). Transfer to Bentota via Kithulgala. White-water rafting at Kithulgala is optional and not included in the package. Enjoy the evening at leisure at your Bentota hotel. Overnight stay in Bentota.",
        },
        {
          day: 6,
          title: "Bentota Sightseeing & Leisure",
          description:
            "After breakfast, enjoy a Madu River journey and visit Cinnamon Island (entrance not included). The river features a cluster of small islands surrounded by mangroves. Continue to the Kosgoda Sea Turtle Conservation Project, which works to protect local turtle nesting sites (entrance not included). Water sports at Bentota are optional and chargeable separately. Overnight stay in Bentota.",
        },
        {
          day: 7,
          title: "Bentota to Colombo & Departure to Delhi",
          description:
            "Enjoy breakfast at the hotel and complete checkout. Transfer from Bentota to Bandaranaike International Airport, Colombo, with assistance from your national guide. As per the provided itinerary, Air India flight AI 278 departs Colombo at 17:05 and arrives in Delhi at 20:50. This marks the end of your memorable Sri Lanka holiday.",
        },
      ],
    },
  ],

  faqs: [
    {
      question:
        "What is included in the Sri Lanka 6 Nights / 7 Days package?",
      answer:
        "The package includes round-trip Air India flights from Delhi, 6 nights of 4-star hotel accommodation, daily breakfast, airport assistance, mini coach transfers, an English-speaking national guide, parking, highway tolls and applicable Sri Lankan taxes.",
    },
    {
      question:
        "Which destinations are covered in this Sri Lanka tour?",
      answer:
        "The itinerary covers Colombo, Kandy, Nuwara Eliya and Bentota, including cultural attractions, tea plantations, waterfalls and coastal experiences.",
    },
    {
      question:
        "Are international flights included in the package?",
      answer:
        "Yes. Round-trip Air India flights between Delhi and Colombo are included, subject to confirmed flight schedules.",
    },
    {
      question:
        "Are meals included in the Sri Lanka package?",
      answer:
        "Daily breakfast at the hotels is included. Lunches and dinners are not included in the package.",
    },
    {
      question:
        "Are sightseeing entrance fees and water sports included?",
      answer:
        "Entrance fees not specifically listed as included, Bentota water sports, optional activities and personal expenses are excluded and payable separately.",
    },
  ],
},

};

export const internationalDetails: DestinationDetail[] =
  internationalDestinations
    .filter((destination) => destinationContent[destination.slug])
    .map((destination) => ({
      slug: destination.slug,
      name: destination.name,
      title: destination.title,
      image: destination.image,
      description: destination.description,
      ...destinationContent[destination.slug],
    }));
