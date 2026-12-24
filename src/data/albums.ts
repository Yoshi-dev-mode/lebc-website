export interface ArchiveAlbum {
  id: string;
  title: string;
  year: 2026 | 2025 | 2024 | 2023;
  date: string;
  photoCount: number;
  description: string;
  albumUrl: string;
}

const fbAlbumUrl = (id: string) =>
  `https://www.facebook.com/media/set/?set=a.${id}&type=3`;

export const ARCHIVE_YEARS = [2026, 2025, 2024, 2023] as const;

export const FACEBOOK_ALBUM_ARCHIVE: ArchiveAlbum[] = [
  // ── 2026 (20 albums) ────────────────────────────────────────────────────────
  {
    id: "1515585274036512",
    title: "Christmas Family Banquet 2026",
    year: 2026,
    date: "December 23, 2026",
    photoCount: 180,
    description:
      "A night filled with joy, laughter, love, and thanksgiving—carols, gift-giving, and gathering together at the table because of Christ.",
    albumUrl: fbAlbumUrl("1515585274036512"),
  },
  {
    id: "1498421135752926",
    title: "LEBC 51st Church Anniversary",
    year: 2026,
    date: "December 7, 2026",
    photoCount: 32,
    description:
      "Celebrating 51 years of God’s goodness and faithfulness in Lemery with shared buffet service, family portraits, and warm table fellowship.",
    albumUrl: fbAlbumUrl("1498421135752926"),
  },
  {
    id: "1490814896513550",
    title: "Baptism 2026",
    year: 2026,
    date: "November 30, 2026",
    photoCount: 170,
    description:
      "Beachside water baptism service with outdoor worship, Scripture encouragement, and congregation fellowship by the sea.",
    albumUrl: fbAlbumUrl("1490814896513550"),
  },
  {
    id: "1482466447348395",
    title: "4th Family Fellowship 2026",
    year: 2026,
    date: "November 22, 2026",
    photoCount: 35,
    description:
      "Quarterly church-wide fellowship inside the sanctuary filled with singing, open Bibles, encouragement, and warm embraces.",
    albumUrl: fbAlbumUrl("1482466447348395"),
  },
  {
    id: "1403572555237785",
    title: "3rd Family Fellowship 2026",
    year: 2026,
    date: "August 30, 2026",
    photoCount: 233,
    description:
      "A joyful afternoon gathering highlighting congregational worship, church family portraits, and mutual encouragement.",
    albumUrl: fbAlbumUrl("1403572555237785"),
  },
  {
    id: "1398841135710927",
    title: "Youth Birthday Blast (May–Aug) 2026",
    year: 2026,
    date: "August 24, 2026",
    photoCount: 53,
    description:
      "Youth Ministry celebration honoring May to August birthday celebrants with prayer, games, gifts, and group fellowship.",
    albumUrl: fbAlbumUrl("1398841135710927"),
  },
  {
    id: "1398024185792622",
    title: "Youth Birthday Blast (Jan–Apr) 2026",
    year: 2026,
    date: "August 23, 2026",
    photoCount: 145,
    description:
      "Celebrating January to April youth birthday celebrants with thanksgiving, games, and fellowship across the Youth Ministry.",
    albumUrl: fbAlbumUrl("1398024185792622"),
  },
  {
    id: "1391782999750074",
    title: "Baccalaureate Service",
    year: 2026,
    date: "August 16, 2026",
    photoCount: 66,
    description:
      "Honoring our 2026 graduates in prayer and thanksgiving as they step into their next chapter anchored in Christ.",
    albumUrl: fbAlbumUrl("1391782999750074"),
  },
  {
    id: "1375985247996516",
    title: "Kainos Youth Discipleship 2026",
    year: 2026,
    date: "July 28, 2026",
    photoCount: 25,
    description:
      "Discipleship retreat and seaside outing combining mentoring sessions, shared meals, and lasting youth friendships.",
    albumUrl: fbAlbumUrl("1375985247996516"),
  },
  {
    id: "1375267781401596",
    title: "Family Day Out 2026",
    year: 2026,
    date: "July 27, 2026",
    photoCount: 183,
    description:
      "Church-wide outing filled with outdoor cottage conversations, lively fellowship games, and multi-generational bonding.",
    albumUrl: fbAlbumUrl("1375267781401596"),
  },
  {
    id: "1351199060475135",
    title: "Wellness Seminar 2026",
    year: 2026,
    date: "June 28, 2026",
    photoCount: 47,
    description:
      "Practical learning and community care focused on whole-person health and faithful stewardship of the bodies God entrusted to us.",
    albumUrl: fbAlbumUrl("1351199060475135"),
  },
  {
    id: "1327373726191002",
    title: "2nd Family Fellowship 2026",
    year: 2026,
    date: "May 31, 2026",
    photoCount: 143,
    description:
      "Our second quarterly family gathering of 2026—shared meals, worship, and warm conversations across generations.",
    albumUrl: fbAlbumUrl("1327373726191002"),
  },
  {
    id: "1308309528097422",
    title: "Mini Sportsfest 2026",
    year: 2026,
    date: "May 8, 2026",
    photoCount: 726,
    description:
      "Energetic teams, friendly matches, and joyful cheering as #pamilyanglebc gathered for fellowship through sports.",
    albumUrl: fbAlbumUrl("1308309528097422"),
  },
  {
    id: "1282197807375261",
    title: "1st Family Fellowship 2026",
    year: 2026,
    date: "April 5, 2026",
    photoCount: 123,
    description:
      "Opening the year’s quarterly fellowships with heartfelt worship, shared food, and encouragement for every household.",
    albumUrl: fbAlbumUrl("1282197807375261"),
  },
  {
    id: "1280075407587501",
    title: "Youth Convergence 2026 (2.0)",
    year: 2026,
    date: "April 2, 2026",
    photoCount: 388,
    description:
      "The second wave of Youth Convergence 2026—worship, Scripture sessions, small groups, and new friendships in Christ.",
    albumUrl: fbAlbumUrl("1280075407587501"),
  },
  {
    id: "1275940051334370",
    title: "RCT SHS Recollection 2026 (BATCH 2)",
    year: 2026,
    date: "March 28, 2026",
    photoCount: 533,
    description:
      "Campus outreach and spiritual recollection serving Batch 2 of Senior High School students with encouragement and the Gospel.",
    albumUrl: fbAlbumUrl("1275940051334370"),
  },
  {
    id: "1275818001346575",
    title: "RCT SHS Recollection 2026 (BATCH 1)",
    year: 2026,
    date: "March 28, 2026",
    photoCount: 319,
    description:
      "A meaningful recollection day with Batch 1 of Senior High School students filled with reflection, worship, and mentoring.",
    albumUrl: fbAlbumUrl("1275818001346575"),
  },
  {
    id: "1270021018592940",
    title: "RCT JHS Recollection 2026",
    year: 2026,
    date: "March 21, 2026",
    photoCount: 309,
    description:
      "Partnering in campus ministry with Junior High School students through interactive activities, reflection, and prayer.",
    albumUrl: fbAlbumUrl("1270021018592940"),
  },
  {
    id: "1260837252844650",
    title: "Youth Convergence 2026 (1.0)",
    year: 2026,
    date: "March 9, 2026",
    photoCount: 342,
    description:
      "Kicking off Youth Convergence 2026 with passionate praise, biblical teaching, games, and deep youth community.",
    albumUrl: fbAlbumUrl("1260837252844650"),
  },
  {
    id: "1248834770711565",
    title: "AGAPE (Youth X Young Pro Fellowship)",
    year: 2026,
    date: "February 22, 2026",
    photoCount: 153,
    description:
      "Students and young professionals gathered together to celebrate Christ-centered love, community, and honest conversation.",
    albumUrl: fbAlbumUrl("1248834770711565"),
  },

  // ── 2025 (14 albums) ────────────────────────────────────────────────────────
  {
    id: "1210160107912365",
    title: "Youth Christmas Party 2025 & Birthday Blast (Sept–Dec)",
    year: 2025,
    date: "December 2025 · Posted Jan 5, 2026",
    photoCount: 255,
    description:
      "Year-end youth Christmas celebration paired with our September to December birthday blast of games, gifts, and thanksgiving.",
    albumUrl: fbAlbumUrl("1210160107912365"),
  },
  {
    id: "1201231225471920",
    title: "Christmas Banquet 2025",
    year: 2025,
    date: "December 23, 2025",
    photoCount: 790,
    description:
      "Our church family’s joyful 2025 Christmas banquet celebrating the birth of our Savior with carols, dinner, and portraits.",
    albumUrl: fbAlbumUrl("1201231225471920"),
  },
  {
    id: "1201222745472768",
    title: "LEBC 50th Anniversary (Motorcade)",
    year: 2025,
    date: "December 23, 2025",
    photoCount: 184,
    description:
      "Celebrating our Golden Jubilee through the streets of Lemery with joyful gratitude for 50 years of God’s faithfulness.",
    albumUrl: fbAlbumUrl("1201222745472768"),
  },
  {
    id: "1193882212873488",
    title: "Baptism 2025",
    year: 2025,
    date: "December 13, 2025",
    photoCount: 90,
    description:
      "Rejoicing with new believers publicly professing their faith in Jesus Christ through water baptism.",
    albumUrl: fbAlbumUrl("1193882212873488"),
  },
  {
    id: "1189933706601672",
    title: "Golden Age of LEBC (December 7, 2025)",
    year: 2025,
    date: "December 8, 2025",
    photoCount: 472,
    description:
      "Honoring five decades of ministry in Lemery, Batangas—50 years of grace, Scripture, and generations following Christ.",
    albumUrl: fbAlbumUrl("1189933706601672"),
  },
  {
    id: "1173938981534478",
    title: "Young Pro Convergence 2025",
    year: 2025,
    date: "November 16, 2025",
    photoCount: 313,
    description:
      "Equipping and encouraging young professionals to live out faithful witness in the workplace, church, and family.",
    albumUrl: fbAlbumUrl("1173938981534478"),
  },
  {
    id: "1132346075693769",
    title: "Parent's Convergence 2025",
    year: 2025,
    date: "September 28, 2025",
    photoCount: 212,
    description:
      "Strengthening fathers and mothers with biblical wisdom, prayer, and practical fellowship for Christ-centered homes.",
    albumUrl: fbAlbumUrl("1132346075693769"),
  },
  {
    id: "1110099031251807",
    title: "3rd Family Fellowship 2025",
    year: 2025,
    date: "August 31, 2025",
    photoCount: 96,
    description:
      "Gathering around the Word and the table for our third quarterly family fellowship of 2025.",
    albumUrl: fbAlbumUrl("1110099031251807"),
  },
  {
    id: "1104602041801506",
    title: "Building Foundation Day (August 24, 2025)",
    year: 2025,
    date: "August 24, 2025",
    photoCount: 108,
    description:
      "Thanking the Lord for our sanctuary home in Lemery and remembering the faithful prayers and hands that built it.",
    albumUrl: fbAlbumUrl("1104602041801506"),
  },
  {
    id: "1099057972355913",
    title: "Women's Convergence 2025",
    year: 2025,
    date: "August 17, 2025",
    photoCount: 255,
    description:
      "A refreshing day of worship, testimony, and sisterhood as women of LEBC grew deeper in God’s grace.",
    albumUrl: fbAlbumUrl("1099057972355913"),
  },
  {
    id: "1085389290389448",
    title: "Church Family Day Out 2025",
    year: 2025,
    date: "July 31, 2025",
    photoCount: 273,
    description:
      "Sunlit outing with games, shared food, and laughter bringing kids, youth, parents, and elders together.",
    albumUrl: fbAlbumUrl("1085389290389448"),
  },
  {
    id: "1061185159476528",
    title: "2nd Family Fellowship 2025",
    year: 2025,
    date: "June 29, 2025",
    photoCount: 167,
    description:
      "Shared meals, joyful songs, and warm table conversations at our second family fellowship of 2025.",
    albumUrl: fbAlbumUrl("1061185159476528"),
  },
  {
    id: "1024428746485503",
    title: "Youth Convergence 2025",
    year: 2025,
    date: "May 9, 2025",
    photoCount: 422,
    description:
      "Annual youth gathering filled with biblical encouragement, energetic praise, and growing friendships.",
    albumUrl: fbAlbumUrl("1024428746485503"),
  },
  {
    id: "1010558457872532",
    title: "Youth Birthday Blast 2025",
    year: 2025,
    date: "April 20, 2025",
    photoCount: 337,
    description:
      "Honoring youth birthday celebrants with prayers, surprises, fellowship games, and plenty of smiles.",
    albumUrl: fbAlbumUrl("1010558457872532"),
  },

  // ── 2024 (12 albums) ────────────────────────────────────────────────────────
  {
    id: "926942039567508",
    title: "Christmas Banquet 2024",
    year: 2024,
    date: "December 25, 2024",
    photoCount: 484,
    description:
      "Celebrating Christmas Day with music, thanksgiving, shared dinner, and joyful fellowship across the congregation.",
    albumUrl: fbAlbumUrl("926942039567508"),
  },
  {
    id: "926132616315117",
    title: "Youth Ministry Christmas Party x Birthday Blast",
    year: 2024,
    date: "December 24, 2024",
    photoCount: 256,
    description:
      "Closing out 2024 with our Youth Ministry’s combined Christmas celebration and birthday blast.",
    albumUrl: fbAlbumUrl("926132616315117"),
  },
  {
    id: "915841440677568",
    title: "LEBC 49th Church Anniversary",
    year: 2024,
    date: "December 8, 2024",
    photoCount: 197,
    description:
      "Marking 49 faithful years of proclaiming the Gospel in Lemery with thanksgiving worship and shared celebration.",
    albumUrl: fbAlbumUrl("915841440677568"),
  },
  {
    id: "882447540683625",
    title: "Katuwang Interzone Fellowship (Zone 1 & Zone 2)",
    year: 2024,
    date: "October 20, 2024",
    photoCount: 168,
    description:
      "Partnering together across Zone 1 and Zone 2 for encouragement, shared worship, and inter-church fellowship.",
    albumUrl: fbAlbumUrl("882447540683625"),
  },
  {
    id: "866983708896675",
    title: "3rd Family Fellowship 2024",
    year: 2024,
    date: "September 29, 2024",
    photoCount: 176,
    description:
      "Warm Sunday afternoon of fellowship meals, singing, and family portraits across LEBC.",
    albumUrl: fbAlbumUrl("866983708896675"),
  },
  {
    id: "827186696209710",
    title: "Church Family Outing 2024",
    year: 2024,
    date: "July 29, 2024",
    photoCount: 448,
    description:
      "Full-church getaway filled with group games, rest, laughter, and lasting memories together.",
    albumUrl: fbAlbumUrl("827186696209710"),
  },
  {
    id: "810897051172008",
    title: "Youth Convergence 2024",
    year: 2024,
    date: "July 1, 2024",
    photoCount: 538,
    description:
      "Hundreds of youth moments from worship, Bible workshops, and unforgettable fellowship in 2024.",
    albumUrl: fbAlbumUrl("810897051172008"),
  },
  {
    id: "810867204508326",
    title: "Youth Birthday Blast 2024",
    year: 2024,
    date: "July 1, 2024",
    photoCount: 192,
    description:
      "Celebrating youth birthdays in unity with prayers, games, and shared refreshments.",
    albumUrl: fbAlbumUrl("810867204508326"),
  },
  {
    id: "785436623718051",
    title: "54th Birthday Celebration of Ptr. Manny",
    year: 2024,
    date: "May 19, 2024",
    photoCount: 110,
    description:
      "Honoring and thanking God for the life and faithful pastoral ministry of Pastor Emmanuel C. Aranas.",
    albumUrl: fbAlbumUrl("785436623718051"),
  },
  {
    id: "756575513270829",
    title: "Mini Sportsfest 2024",
    year: 2024,
    date: "March 31, 2024",
    photoCount: 81,
    description:
      "A lively day of sports, teamwork, and joyful camaraderie among families and youth.",
    albumUrl: fbAlbumUrl("756575513270829"),
  },
  {
    id: "725532656375115",
    title: "Baptism (January 28, 2024)",
    year: 2024,
    date: "February 4, 2024",
    photoCount: 334,
    description:
      "Outdoor baptism celebration welcoming newly baptized brothers and sisters into #pamilyanglebc.",
    albumUrl: fbAlbumUrl("725532656375115"),
  },
  {
    id: "713285070933207",
    title: "Youth Year End Party",
    year: 2024,
    date: "January 14, 2024",
    photoCount: 225,
    description:
      "Thanking God for the previous year with games, worship, and joyful youth fellowship.",
    albumUrl: fbAlbumUrl("713285070933207"),
  },

  // ── 2023 (6 albums) ─────────────────────────────────────────────────────────
  {
    id: "705543315040716",
    title: "Volunteer's Appreciation",
    year: 2023,
    date: "December 31, 2023",
    photoCount: 114,
    description:
      "Recognizing and praying for the faithful servants behind every Sunday gathering and ministry.",
    albumUrl: fbAlbumUrl("705543315040716"),
  },
  {
    id: "697406515854396",
    title: "Christmas Fellowship 2023",
    year: 2023,
    date: "December 17, 2023",
    photoCount: 170,
    description:
      "Gathering together in song, thanksgiving, and shared meals to celebrate the gift of Jesus.",
    albumUrl: fbAlbumUrl("697406515854396"),
  },
  {
    id: "689837529944628",
    title: "48th Church Anniversary",
    year: 2023,
    date: "December 3, 2023",
    photoCount: 95,
    description:
      "Celebrating 48 years of God’s steadfast faithfulness to Lemery Evangelical Bible Church.",
    albumUrl: fbAlbumUrl("689837529944628"),
  },
  {
    id: "671865621741819",
    title: "4th Family Fellowship 2023",
    year: 2023,
    date: "October 29, 2023",
    photoCount: 208,
    description:
      "Closing out the 2023 quarterly fellowships with warm meals, singing, and church family portraits.",
    albumUrl: fbAlbumUrl("671865621741819"),
  },
  {
    id: "648889094039472",
    title: "Family Mission Sunday (September 17, 2023)",
    year: 2023,
    date: "September 17, 2023",
    photoCount: 78,
    description:
      "Focusing our hearts together on local and global missions—sharing Christ’s love beyond our walls.",
    albumUrl: fbAlbumUrl("648889094039472"),
  },
  {
    id: "637984728463242",
    title: "LEBC Foundation Day 2023",
    year: 2023,
    date: "August 27, 2023",
    photoCount: 215,
    description:
      "Celebrating the founding heritage of Lemery Evangelical Bible Church in gratitude and shared fellowship.",
    albumUrl: fbAlbumUrl("637984728463242"),
  },
];
