export interface MinistryItem {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  roles: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface LivestreamItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  recency: string;
  url: string;
  isLive?: boolean;
}

export interface EventAlbum {
  id: string;
  title: string;
  shortLabel: string;
  date: string;
  photoCount: number;
  description: string;
  albumUrl: string;
}

export interface EventPhoto {
  id: string;
  albumId: string;
  src: string;
  alt: string;
  caption: string;
  imagePosition?: string;
  featuredOnHome?: boolean;
}

export interface VisitorFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IS_CHRISTMAS_SEASON = true;

export const CHRISTMAS_COPY = {
  bannerShort: "Merry Christmas from Lemery Evangelical Bible Church",
  bannerVerse: "“For unto us a Child is born” — Isaiah 9:6",
  bannerCta: "Christmas Banquet Photos",
  bannerHref: "/events",
  heroSubtitle:
    "Joy to the World from Lemery, Batangas. For 51 years, Lemery Evangelical Bible Church has been a warm household proclaiming Christ as Lord—saved by grace through faith in Christ alone.",
  footerGreeting: "Maligayang Pasko mula sa #pamilyanglebc",
} as const;

export const ANNIVERSARY_COPY = {
  bannerShort: "Celebrating 51 Years of God’s Faithfulness",
  bannerVerse: "“Great is Thy faithfulness” — Lamentations 3:23",
  bannerCta: "Anniversary Photos",
  bannerHref: "/events",
  heroSubtitle:
    "Celebrating 51 years of God’s faithfulness in Lemery, Batangas—a warm, Bible-believing household proclaiming Christ as Lord, saved by grace through faith in Christ alone.",
  footerGreeting: "51 Years of God’s Faithfulness · #pamilyanglebc",
} as const;

export const CHURCH = {
  name: "Lemery Evangelical Bible Church",
  shortName: "LEBC",
  handle: "@lebcfamily",
  hashtag: "#pamilyanglebc",
  foundedYear: 1975,
  yearsLabel: "51 Years",
  pastor: "Pastor Emmanuel C. Aranas",
  pastorRole: "Senior Pastor",
  address: "Filipinismo St., Corner Mariño, Lemery, Batangas 4208, Philippines",
  addressShort: "Filipinismo St., Corner Mariño, Lemery, Batangas",
  plusCode: "VWH8+476",
  sundayTime: "9:30 AM",
  sundayLabel: "Every Sunday · 9:30 AM",
  followerCount: 984,
  followerGoal: 1000,
  tagline: "Our Mission, Your Salvation",
  theme: "Proclaiming Christ as Lord!",
  graceStatement: "Saved by Grace Through Faith in Christ Alone.",
  anniversary50Theme: "50 Years — From Vision to Fulfilment",
  tagalogWelcome:
    "Mapagpalang araw, kapatid. Malugod po naming kayong tinatanggap sa tahanan ng Diyos.",
  facebookUrl: "https://www.facebook.com/lebcfamily",
  facebookAlbumsUrl: "https://www.facebook.com/lebcfamily/photos_albums",
  facebookLiveUrl: "https://www.facebook.com/lebcfamily/live_videos",
  messengerUrl: "https://m.me/lebcfamily",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lemery+Evangelical+Bible+Church+VWH8%2B476+Filipinismo+St+Lemery+Batangas+Philippines",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Lemery+Evangelical+Bible+Church,+VWH8%2B476,+Filipinismo+St,+Lemery,+Batangas,+Philippines&z=18&output=embed",
  serviceTowns: [
    "Lemery",
    "Taal",
    "San Luis",
    "Calaca",
    "San Nicolas",
    "Sta. Teresita",
    "Bauan",
    "Cuenca",
  ],
  missionTagalog:
    "Ang Sambahayan ng Lemery Evangelical Bible Church ay magkaroon ng malapit na kaugnayan sa Dios Ama na nagkakaloob ng lahat ng bagay, sa Panginoong Hesus na ating Tagapagligtas at Panginoon, at sa Banal na Espiritu na dakila nating Tagapayo; at magkaroon ng nagkakaisang tahanan ng mga mananampalataya na may Pag-ibig, Pagpapatawaran, at Paggalang sa isa't isa bilang patotoo natin sa mundo at maging daluyan ng pagpapalang espirituwal sa pamamagitan ng pagbabahagi ng Salita ng Dios, pamumuhay nang ganap at pagtulong sa kapwa na may pusong busilak.",
  missionEnglish:
    "That the household of Lemery Evangelical Bible Church would walk in close fellowship with God the Father who provides all things, with the Lord Jesus our Savior and Lord, and with the Holy Spirit our great Counselor; and become a united home of believers marked by love, forgiveness, and mutual respect—a living witness to the world and a channel of spiritual blessing through sharing God's Word, living wholeheartedly, and helping others with a sincere heart.",
  verse1Cor1558: {
    text: "Therefore, my dear brothers and sisters, stand firm. Let nothing move you. Always give yourselves fully to the work of the Lord, because you know that your labor in the Lord is not in vain.",
    ref: "1 Corinthians 15:58",
  },
} as const;

export const LOGO_QUADRANTS = [
  {
    title: "The Dove",
    meaning: "The Holy Spirit",
    detail:
      "Our great Counselor who comforts, convicts, guides, and empowers believers to live for Christ every day.",
  },
  {
    title: "The Open Bible",
    meaning: "God's Living Word",
    detail:
      "Scripture is our foundation for truth, discipleship, family life, and proclaiming Christ clearly in Lemery.",
  },
  {
    title: "The Serving Hands",
    meaning: "Prayer & Compassion",
    detail:
      "A church that lifts one another in prayer and reaches neighbors with sincere, practical Christian love.",
  },
  {
    title: "The United Family",
    meaning: "Fellowship in Christ",
    detail:
      "Generations gathered as one household—marked by love, forgiveness, and mutual respect under the cross.",
  },
] as const;

export const CORE_BELIEFS = [
  {
    title: "Saved by Grace Alone",
    summary:
      "We believe salvation is God's free gift, received through faith in Jesus Christ—never earned by status, background, or good works.",
    reference: "Ephesians 2:8–9",
  },
  {
    title: "Jesus Christ as Savior & Lord",
    summary:
      "We proclaim Christ crucified, risen, and glorified—our closest Friend, our only Savior, and the Lord of our daily lives.",
    reference: "1 Corinthians 1:23",
  },
  {
    title: "The Authority of the Bible",
    summary:
      "God's Word shapes how we worship, parent, work, forgive, and care for our community. Every Sunday sermon opens Scripture plainly.",
    reference: "2 Timothy 3:16–17",
  },
  {
    title: "The Guidance of the Holy Spirit",
    summary:
      "We rely on the Holy Spirit to renew hearts, unite believers across generations, and strengthen us to share hope across Batangas.",
    reference: "John 14:26",
  },
  {
    title: "A Family Built on Love & Forgiveness",
    summary:
      "Church is more than a Sunday morning program. We are a real household—eating together, praying together, and walking through life side by side.",
    reference: "John 13:34–35",
  },
] as const;

export const MINISTRIES: MinistryItem[] = [
  {
    id: "worship",
    name: "Music & Praise & Worship",
    shortDesc:
      "Song leaders, guitarists, bassists, drummers, and keyboardists leading Christ-centered congregational singing.",
    description:
      "Every Sunday morning, our worship band and vocalists lead the congregation in heartfelt hymns and contemporary praise songs—keeping the focus squarely on proclaiming Christ as Lord rather than putting on a performance.",
    roles: ["Song Leaders", "Acoustic & Electric Guitar", "Bass & Drums", "Keyboard"],
    image: "/images/worship-band.jpg",
    imageAlt:
      "LEBC praise and worship band playing guitars, keyboard, bass, and drums in front of the sanctuary wall.",
    imagePosition: "object-center",
  },
  {
    id: "christian-education",
    name: "Christian Education & Kids",
    shortDesc:
      "Sunday school classes, Scripture teaching, children's outreach, and encouragement for parents.",
    description:
      "We partner with families to help children and adults grow steadily in God's Word through Sunday school teaching, Bible classes, and local children's outreach—including our ministry outreach in nearby Butong.",
    roles: ["Sunday School Teachers", "Children's Ministry", "Outreach Classes", "Parent Guidance"],
    image: "/images/christian-education.jpg",
    imageAlt:
      "A Christian education leader teaching women and children seated inside the LEBC fellowship hall.",
    imagePosition: "object-center",
  },
  {
    id: "youth",
    name: "Youth & Young Pro",
    shortDesc:
      "Discipleship gatherings, Youth Convergence, and honest fellowship for students and young professionals.",
    description:
      "Our next generation is deeply rooted here. Through Youth Discipleship, Youth Convergence, and Young Pro gatherings, students and young adults build lasting friendships while learning to follow Jesus in school, work, and home.",
    roles: ["Youth Discipleship", "Youth Convergence", "Young Pro Fellowship", "Campus Mentoring"],
    image: "/images/youth-young-pro.jpg",
    imageAlt:
      "LEBC Youth and Young Pro members smiling and posing together indoors during church fellowship.",
    imagePosition: "object-center",
  },
  {
    id: "hospitality",
    name: "Ushering & Hospitality",
    shortDesc:
      "First-time guest welcome, seating assistance, and a warm smile from the door to your seat.",
    description:
      "Walking into a church for the first time can feel unfamiliar. Our ushering and welcome team makes sure every visitor—from Lemery or neighboring Batangas towns—is greeted warmly, seated comfortably, and introduced to the church family.",
    roles: ["Guest Welcome", "Seating Assistance", "Sunday Greeting", "Visitor Follow-Up"],
    image: "/images/ushering-team.jpg",
    imageAlt:
      "LEBC Ushering and Hospitality team smiling together in matching yellow attire in front of the sanctuary stage.",
    imagePosition: "object-top",
  },
  {
    id: "fellowship",
    name: "Kitchen & Family Fellowships",
    shortDesc:
      "Shared meals, family fellowship banquets, church anniversaries, and seasonal celebrations.",
    description:
      "In Filipino culture and in the early church, faith deepens around the table. Our kitchen and catering team serves faithfully behind the scenes during family fellowships, Christmas banquets, church anniversaries, and seaside baptism gatherings.",
    roles: ["Fellowship Meals", "Catering Prep", "Family Banquets", "Event Hospitality"],
    image: "/images/kitchen-fellowship.jpg",
    imageAlt:
      "LEBC kitchen and fellowship volunteers serving warm meals to smiling church members and guests.",
    imagePosition: "object-center",
  },
  {
    id: "technical",
    name: "Technical & Multimedia",
    shortDesc:
      "Sound mixing, Facebook Live broadcasts, lyric projection, and photography for #pamilyanglebc.",
    description:
      "So every Sunday gathering serves both the room and our growing online family, our technical and creatives team handles sanctuary audio, projection, livestreaming, and candid storytelling on Facebook.",
    roles: ["Sound Engineering", "Facebook Livestreaming", "Lyric Projection", "Photography & Media"],
    image: "/images/technical-multimedia-team.jpg",
    imageAlt:
      "LEBC Technical and Multimedia creatives team smiling together in front of the Youth Convergence backdrop.",
    imagePosition: "object-center",
  },
  {
    id: "missions",
    name: "Missions, Outreach & Care",
    shortDesc:
      "Church stewardship, pastoral care, prayer meetings, baptisms, and local Batangas outreach.",
    description:
      "Guided by Pastor Emmanuel C. Aranas together with our Elders and Deacons, LEBC cares for members through face-to-face prayer meetings, pastoral visitation, baptism preparation, and outreach across Lemery and surrounding communities.",
    roles: ["Pastoral Care", "Prayer Meetings", "Baptism Preparation", "Local Outreach"],
    image: "/images/baptism-group.jpg",
    imageAlt:
      "Church members, youth, and Pastor Emmanuel C. Aranas standing together under palm trees at the 2026 beach baptism.",
    imagePosition: "object-center",
  },
];

export const RECENT_LIVESTREAMS: LivestreamItem[] = [
  {
    id: "hark",
    title: "Hark the Herald Angels Sing",
    subtitle: "Sunday Worship Service & Message",
    duration: "2h 22m",
    recency: "Recent Sunday",
    url: CHURCH.facebookLiveUrl,
  },
  {
    id: "joy",
    title: "Joy to the World! The Lord Is Come",
    subtitle: "Sunday Worship Service & Message",
    duration: "2h 27m",
    recency: "December Worship",
    url: CHURCH.facebookLiveUrl,
  },
  {
    id: "christ-we-preach",
    title: "Christ We Preach, the Crucified, Risen Lord, Now Glorified!",
    subtitle: "Sunday Worship Service & Message",
    duration: "2h 43m",
    recency: "Recent Series",
    url: CHURCH.facebookLiveUrl,
  },
  {
    id: "closest-friend",
    title: "My Saviour, My Closest Friend",
    subtitle: "Sunday Worship Service & Message",
    duration: "2h 10m",
    recency: "Recent Series",
    url: CHURCH.facebookLiveUrl,
  },
];

export const WEEKLY_GATHERINGS = [
  {
    name: "Sunday Worship Service",
    when: "Every Sunday · 9:30 AM",
    detail: "In-person inside our sanctuary in Lemery and streamed live on Facebook @lebcfamily.",
  },
  {
    name: "Sunday School & Kids Classes",
    when: "Sundays · See @lebcfamily",
    detail: "Bible learning for children, youth, and adults tailored to help every generation grow in Scripture.",
  },
  {
    name: "Face-to-Face Prayer Meeting",
    when: "Weekly Updates on Facebook",
    detail: "Midweek corporate prayer bringing burdens, thanksgiving, and our town before the Lord together.",
  },
  {
    name: "Youth, Young Pro & Family Fellowships",
    when: "Seasonal & Scheduled on Facebook",
    detail: "Discipleship gatherings, Youth Convergence, Young Pro, and quarterly family fellowships around the table.",
  },
] as const;

export const RECENT_EVENTS: EventAlbum[] = [
  {
    id: "christmas-2026",
    title: "Christmas Family Banquet 2026",
    shortLabel: "Christmas Banquet",
    date: "December 2026",
    photoCount: 180,
    description:
      "A night filled with joy, laughter, love, and thanksgiving—carols, gift-giving, and gathering together at the table because of Christ.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1515585274036512&type=3",
  },
  {
    id: "anniversary-51",
    title: "LEBC 51st Church Anniversary",
    shortLabel: "51st Anniversary",
    date: "December 7, 2026",
    photoCount: 32,
    description:
      "Celebrating 51 years of God’s goodness and faithfulness in Lemery with shared buffet service, family portraits, and warm table fellowship.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1498421135752926&type=3",
  },
  {
    id: "baptism-2026",
    title: "Baptism 2026",
    shortLabel: "Baptism 2026",
    date: "November 30, 2026",
    photoCount: 170,
    description:
      "Beachside water baptism service with outdoor worship, Scripture encouragement, and congregation fellowship by the sea.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1490814896513550&type=3",
  },
  {
    id: "fellowship-4th",
    title: "4th Family Fellowship 2026",
    shortLabel: "4th Fellowship",
    date: "November 22, 2026",
    photoCount: 35,
    description:
      "Quarterly church-wide fellowship inside the sanctuary filled with singing, open Bibles, encouragement, and warm embraces.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1482466447348395&type=3",
  },
  {
    id: "fellowship-3rd",
    title: "3rd Family Fellowship 2026",
    shortLabel: "3rd Fellowship",
    date: "August 30, 2026",
    photoCount: 233,
    description:
      "A joyful afternoon gathering highlighting congregational worship, church family portraits, and mutual encouragement.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1403572555237785&type=3",
  },
  {
    id: "youth-birthday-blast",
    title: "Youth Birthday Blast (May–Aug) 2026",
    shortLabel: "Youth Blast",
    date: "August 24, 2026",
    photoCount: 53,
    description:
      "Youth Ministry celebration honoring May to August birthday celebrants with prayer, games, gifts, and group fellowship.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1398841135710927&type=3",
  },
  {
    id: "kainos-youth-2026",
    title: "Kainos Youth Discipleship 2026",
    shortLabel: "Youth Discipleship",
    date: "July 28, 2026",
    photoCount: 25,
    description:
      "Discipleship retreat and seaside outing combining mentoring sessions, shared meals, and lasting youth friendships.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1375985247996516&type=3",
  },
  {
    id: "family-day-out-2026",
    title: "Family Day Out 2026",
    shortLabel: "Family Day Out",
    date: "July 28, 2026",
    photoCount: 183,
    description:
      "Church-wide outing filled with outdoor cottage conversations, lively fellowship games, and multi-generational bonding.",
    albumUrl: "https://www.facebook.com/media/set/?set=a.1375267781401596&type=3",
  },
];

export const EVENT_PHOTOS: EventPhoto[] = [
  {
    id: "christmas-carols",
    albumId: "christmas-2026",
    src: "/images/events/christmas-carols.jpg",
    alt: "Worship team leading Christmas carols on the decorated LEBC sanctuary stage.",
    caption: "Worship team leading Christmas carols at the 2026 Family Banquet.",
    imagePosition: "object-top",
    featuredOnHome: true,
  },
  {
    id: "christmas-gifts",
    albumId: "christmas-2026",
    src: "/images/events/christmas-gifts.jpg",
    alt: "Two church leaders hosting gift-giving beside a lit Christmas tree inside LEBC.",
    caption: "Sharing joy and thanksgiving during our Christmas gift-giving.",
    imagePosition: "object-top",
  },
  {
    id: "anniversary-table",
    albumId: "anniversary-51",
    src: "/images/events/anniversary-table.jpg",
    alt: "Youth and church members smiling warmly together around a shared fellowship table at the 51st anniversary.",
    caption: "Around the table together celebrating 51 years of God’s faithfulness.",
    imagePosition: "object-center",
    featuredOnHome: true,
  },
  {
    id: "anniversary-buffet",
    albumId: "anniversary-51",
    src: "/images/events/anniversary-buffet.jpg",
    alt: "Church hospitality team serving food along the outdoor 51st anniversary buffet line.",
    caption: "Our hospitality and kitchen team serving joyfully at the anniversary buffet.",
    imagePosition: "object-top",
  },
  {
    id: "baptism-beach-worship",
    albumId: "baptism-2026",
    src: "/images/events/baptism-beach-worship.jpg",
    alt: "Wide beach gathering under palm trees as the LEBC congregation worships beside the sea during Baptism 2026.",
    caption: "Worship and encouragement under the palms before our 2026 beach baptism.",
    imagePosition: "object-center",
    featuredOnHome: true,
  },
  {
    id: "fellowship-4th-sanctuary",
    albumId: "fellowship-4th",
    src: "/images/events/fellowship-4th-sanctuary.jpg",
    alt: "LEBC congregation of all ages standing and smiling together inside the sanctuary during the 4th Family Fellowship.",
    caption: "Generations connecting side by side during our 4th Family Fellowship.",
    imagePosition: "object-center",
    featuredOnHome: true,
  },
  {
    id: "fellowship-4th-hugs",
    albumId: "fellowship-4th",
    src: "/images/events/fellowship-4th-hugs.jpg",
    alt: "Church members smiling, hugging, and holding open Bibles during the 4th Family Fellowship.",
    caption: "Open Bibles, warm embraces, and genuine friendship in Christ.",
    imagePosition: "object-top",
  },
  {
    id: "fellowship-3rd-portrait",
    albumId: "fellowship-3rd",
    src: "/images/events/fellowship-3rd-portrait.jpg",
    alt: "Bright candid portrait of two smiling church members in white attire during the 3rd Family Fellowship.",
    caption: "Warm smiles inside the sunlit sanctuary at the 3rd Family Fellowship.",
    imagePosition: "object-top",
  },
  {
    id: "youth-birthday-blast",
    albumId: "youth-birthday-blast",
    src: "/images/events/youth-birthday-blast.jpg",
    alt: "Fourteen smiling youth birthday celebrants wearing party hats and holding gifts at Youth Birthday Blast 2026.",
    caption: "Celebrating May–August youth birthdays together as one family.",
    imagePosition: "object-center",
  },
  {
    id: "kainos-seaside-table",
    albumId: "kainos-youth-2026",
    src: "/images/events/kainos-seaside-table.jpg",
    alt: "Kainos Youth participants sharing snacks and conversation around a bamboo table by the sea.",
    caption: "Honest conversations and seaside fellowship at Kainos Youth Discipleship.",
    imagePosition: "object-center",
    featuredOnHome: true,
  },
  {
    id: "family-day-out-gazebo",
    albumId: "family-day-out-2026",
    src: "/images/events/family-day-out-gazebo.jpg",
    alt: "Church youth and adults gathered happily around an outdoor wooden gazebo during Family Day Out 2026.",
    caption: "Unplugged rest and laughter together at Family Day Out 2026.",
    imagePosition: "object-center",
    featuredOnHome: true,
  },
  {
    id: "family-day-out-game",
    albumId: "family-day-out-2026",
    src: "/images/events/family-day-out-game.jpg",
    alt: "Lively indoor game during Family Day Out 2026 with church members laughing and peeking over a white blanket.",
    caption: "Friendly games and shared laughter across the whole church family.",
    imagePosition: "object-top",
  },
];

export const VISITOR_FAQS: VisitorFaqItem[] = [
  {
    id: "wear",
    question: "What should I wear?",
    answer:
      "Wear whatever makes you feel comfortable and respectful—polo shirts, casual dresses, jeans, or Sunday best are all part of our congregation every week.",
  },
  {
    id: "parking",
    question: "Where do I park?",
    answer:
      "Street and courtyard parking is available along Filipinismo St. and Corner Mariño right beside our church in Lemery. Arrive 10 to 15 minutes before our 9:30 AM service and our ushers at the entrance will gladly assist you and your family.",
  },
  {
    id: "children",
    question: "Are children and families welcome?",
    answer:
      "Yes—children, teenagers, parents, and grandparents are at the heart of LEBC. Our Christian Education team leads Sunday School classes and kids' outreach designed to help young hearts know Jesus personally.",
  },
  {
    id: "length",
    question: "How long is Sunday Worship?",
    answer:
      "We begin worship at 9:30 AM. Plan for about two hours of unhurried congregational singing, Scripture reading, prayer, and a clear message from God’s Word—followed by warm conversation after service.",
  },
  {
    id: "welcome",
    question: "Will I be asked to stand up or speak?",
    answer:
      "Never put on the spot. Our ushers will welcome you warmly at the door, and you are free to sit, listen, and participate at your own comfort level.",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/visit", label: "I'm New" },
  { href: "/about", label: "About" },
  { href: "/ministries", label: "Ministries" },
  { href: "/events", label: "Events" },
  { href: "/watch", label: "Watch" },
] as const;

export function buildMessengerLink(message: string): string {
  return `${CHURCH.messengerUrl}?text=${encodeURIComponent(message)}`;
}
