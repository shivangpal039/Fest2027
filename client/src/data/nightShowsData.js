export const EXCLUSIVE_NIGHT_SHOWS = [
  {
    id: "night-1-campus-unbound",
    nightBadge: "NIGHT 01 • COLLEGE CULTURAL GALA",
    uniqueTitle: "RANGMANCH & RHYTHM: CAMPUS UNBOUND",
    title: "Night 1: College Dance, Songs & Natak Night",
    category: "Exclusive Night",
    fee: 0,
    isFree: true,
    maxSeats: 500,
    bookedSeats: 340,
    venue: "Open Air Amphitheatre • Main Campus",
    timing: "Day 1 • 6:30 PM – 10:30 PM",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
    tagline:
      "Student-directed stage & street nataks, live acoustic & Sufi songs, and high-voltage group dance medleys.",
    highlights: [
      "Free Entry for All Students",
      "2 Full Nataks (Stage & Nukkad)",
      "13+ Live Songs & Dance Acts",
    ],
    performances: [
      {
        slot: "6:30 PM – 7:05 PM",
        actTitle: "Beats of Bharat (Opening Fusion Dance)",
        actType: "Group Dance Medley",
        songs: [
          "Deva Shree Ganesha (Live Dhol Intro)",
          "Malhari (Classical-HipHop Fusion)",
          "Naatu Naatu (Campus Arena Remix)",
        ],
        castAndRoles: [
          { name: "Aarav Sharma (3rd Yr CSE)", role: "Lead Choreographer & Center Dancer" },
          { name: "Riya Verma (2nd Yr ECE)", role: "Semi-Classical Solo Lead" },
          { name: "Team Ignite (16 Students)", role: "Synchronized Dance Ensemble" },
        ],
      },
      {
        slot: "7:10 PM – 7:50 PM",
        actTitle: "Aakhri Bench Ki Aawaaz",
        actType: "Main Stage Natak (Drama)",
        songs: [
          "Aarambh Hai Prachand (Live Chorus)",
          "Original Live Flute & Tabla Background Score",
        ],
        castAndRoles: [
          { name: "Siddharth Shukla (Final Yr)", role: "Lead Actor — plays 'Raghav' (The Rebellious Coder)" },
          { name: "Ananya Mishra (3rd Yr IT)", role: "Co-Lead — plays 'Prof. Meera' (Strict Mentor)" },
          { name: "Devansh Tiwari (2nd Yr ME)", role: "Supporting — plays 'Bittu' (Comic Narrator)" },
          { name: "Sneha Gupta (3rd Yr CSE)", role: "Playwright & Stage Director" },
        ],
      },
      {
        slot: "7:55 PM – 8:35 PM",
        actTitle: "Raat Baaki Hai (Unplugged & Sufi Night)",
        actType: "Live College Band & Vocals",
        songs: [
          "Kun Faya Kun",
          "Channa Mereya",
          "Ilahi (Acoustic Mashup)",
          "Tera Yaar Hoon Main",
        ],
        castAndRoles: [
          { name: "Ishaan Malhotra (3rd Yr)", role: "Lead Vocalist & Rhythm Guitarist" },
          { name: "Pranav Joshi (Final Yr)", role: "Lead Electric Guitarist" },
          { name: "Tanvi Saxena (2nd Yr)", role: "Keyboard & Backing Harmonies" },
          { name: "Manan Verma (2nd Yr)", role: "Cajón, Drums & Percussion" },
        ],
      },
      {
        slot: "8:40 PM – 9:15 PM",
        actTitle: "Digital Pinjra",
        actType: "High-Energy Nukkad Natak",
        songs: [
          "Live Dholak & Clapping Rhythms",
          "Jago Campus Jago (Original Street Anthem)",
        ],
        castAndRoles: [
          { name: "Harshita Yadav (3rd Yr)", role: "Sutradhar (Main Street Narrator)" },
          { name: "Vivek Pandey (2nd Yr)", role: "Antagonist — plays 'The Algorithm'" },
          { name: "Abhinay Theatre Club (14 Students)", role: "Human Prop & Chorus Crew" },
        ],
      },
      {
        slot: "9:20 PM – 10:30 PM",
        actTitle: "Dhol Baaje 2027 (Grand Finale Bash)",
        actType: "Bollywood & Bhangra Dance Finale",
        songs: [
          "Gallan Goodiyaan",
          "Badtameez Dil",
          "Nagada Sang Dhol",
          "Morni Banke",
        ],
        castAndRoles: [
          { name: "Kabir Singh & Simran Kaur", role: "Lead Bhangra Pair" },
          { name: "DJ Nikhil (4th Yr)", role: "Live Console & Beat Drop Mixing" },
          { name: "All Cultural Societies", role: "Grand Curtain Call Finale" },
        ],
      },
    ],
    rulesAndManagement: {
      entryGuidelines: [
        "100% Free for all college students — claim your free digital pass to reserve a seat.",
        "Gates open at 5:45 PM; scan your My Passes QR at the amphitheatre entrance.",
        "Front rows are allocated on a first-come, first-served basis.",
      ],
      authorityAndJury: [
        "Dr. S. K. Tiwari — Dean, Student Welfare (Chief Patron)",
        "Prof. Meenakshi Awasthi — Faculty Convener, Cultural Council",
        "Rohan Verma & Sneha Gupta — Student Cultural Secretaries",
      ],
    },
  },
  {
    id: "night-2-aujla-diljit-exclusive",
    nightBadge: "NIGHT 02 • EXCLUSIVE CELEBRITY PRO-NIGHT",
    uniqueTitle: "TURBAN CROWN & BASS: KARAN AUJLA × DILJIT DOSANJH",
    title: "Night 2: Karan Aujla & Diljit Dosanjh Live",
    category: "Exclusive Night",
    fee: 0,
    isFree: true,
    maxSeats: 500,
    bookedSeats: 438,
    venue: "Main Cricket Ground Arena • Concert Stage",
    timing: "Day 2 • 6:30 PM – 11:00 PM",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80",
    tagline:
      "Fest 2027's flagship exclusive night — Karan Aujla and Diljit Dosanjh performing live on one campus stage.",
    highlights: [
      "Free Student Pass Claim",
      "Karan Aujla Live (90 Mins)",
      "Diljit Dosanjh Finale (105 Mins)",
    ],
    performances: [
      {
        slot: "6:30 PM – 7:30 PM",
        actTitle: "Neon Pulse: Pre-Show Arena Warm-Up",
        actType: "Opening DJ & Laser Set",
        songs: [
          "Brown Munde (Arena Bass Edit)",
          "Excuses (Festival Drop)",
          "Proper Patola",
        ],
        castAndRoles: [
          { name: "DJ Zayaan", role: "Official Tour Opening DJ & Crowd Warm-Up" },
          { name: "MC Aryan (Student Host)", role: "Official Stage Anchor & Crowd Hype" },
        ],
      },
      {
        slot: "7:30 PM – 9:00 PM",
        actTitle: "Making Memories Live — Karan Aujla",
        actType: "Exclusive Headliner Set I",
        songs: [
          "Tauba Tauba",
          "Softly",
          "52 Bars",
          "Admirin' You",
          "On Top",
          "Winning Speech",
          "Chitta Kurta",
        ],
        castAndRoles: [
          { name: "Karan Aujla", role: "Headliner Singer, Lyricist & Lead Performer" },
          { name: "Tour Beat & Synth Crew", role: "Live Trap & Punjabi Backing Production" },
          { name: "Royal Dhol Squad", role: "Live Punjabi Dhol & Pyro Entry Crew" },
        ],
      },
      {
        slot: "9:15 PM – 11:00 PM",
        actTitle: "Dil-Luminati Campus Edition — Diljit Dosanjh",
        actType: "Grand Finale Headliner Set II",
        songs: [
          "G.O.A.T.",
          "Born to Shine",
          "Lover",
          "Naina",
          "Kinni Kinni",
          "Do You Know",
          "5 Taara",
          "Patiala Peg",
        ],
        castAndRoles: [
          { name: "Diljit Dosanjh", role: "Grand Finale Headliner & Lead Vocalist" },
          { name: "Live Concert Band (6 Musicians)", role: "Live Drums, Electric Guitar, Bass & Brass" },
          { name: "Bhangra Regiment (8 Dancers)", role: "Traditional Folk Bhangra Stage Crew" },
        ],
      },
    ],
    rulesAndManagement: {
      entryGuidelines: [
        "Free exclusive entry for registered college students — claim 1 pass per student ID.",
        "Mandatory QR Pass verification at Gate 1 & Gate 2 starting 5:00 PM.",
        "Re-entry is closed once you exit the concert arena after 7:30 PM.",
      ],
      authorityAndJury: [
        "Prof. (Dr.) A. K. Verma — Director & Fest 2027 Patron",
        "Prof. Gaurav Chaturvedi — Chief Convener, Pro-Night Security & Stage",
        "Fest 2027 Core Organizing & Artist Management Committee",
      ],
    },
  },
];