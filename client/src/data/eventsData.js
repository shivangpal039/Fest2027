export function calculatePrizeDetails(
  fee,
  currentParticipants,
  maxSeats,
  payoutRatio = 0.7
) {
  const currentPool = Math.round(fee * currentParticipants * payoutRatio);
  const maxPool = Math.round(fee * maxSeats * payoutRatio);

  return {
    currentPool,
    maxPool,
    firstPlace: Math.round(currentPool * 0.5),
    secondPlace: Math.round(currentPool * 0.3),
    thirdPlace: Math.round(currentPool * 0.2),
    maxFirstPlace: Math.round(maxPool * 0.5),
  };
}

export const FEST_EVENTS = [
  {
    id: "cup-toss",
    title: "Throw Ball in Cups",
    category: "Fun Carnival",
    fee: 15,
    maxSeats: 500,
    bookedSeats: 342,
    payoutRatio: 0.7,
    teamSize: "Solo",
    venue: "Main Atrium • Booth #3",
    timing: "Day 1 & 2 • All Day",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#FF6B2C] via-[#D7263D] to-[#121829]",
    tagline: "Precision toss challenge under 45 seconds.",
    howToPlay: [
      "Stand behind the 7-foot marked throw line facing a 10-cup triangle rack.",
      "You receive 6 ping-pong balls per registered attempt.",
      "Bounce or direct-toss balls into distinct cups before the 45-second buzzer.",
      "Landing 4+ cups qualifies you for the hourly leaderboard shootout.",
    ],
    rules: [
      "Leaning or stepping across the foul line invalidates that throw.",
      "If two balls land in the same cup, only one cup is counted.",
      "Once a cup is scored, the table volunteer removes it immediately.",
      "Top 3 highest scorers across all 500 slots split the live prize pool.",
    ],
    groupsAndRounds: {
      groupFormation:
        "Open rolling batches of 20 players every 30 minutes across 5 parallel tables.",
      rounds: [
        {
          name: "Round 1: Arena Qualifier",
          format: "6 balls • 45 seconds per player",
          advancement: "Players scoring 4+ cups enter the Top-32 Tiebreaker.",
        },
        {
          name: "Round 2: Sudden-Death Shootout",
          format: "3 balls • 20 seconds sudden death",
          advancement: "Top 8 advance to the Grand Finale.",
        },
        {
          name: "Round 3: Grand Finale",
          format: "10 cups • Full 60-second rack clear",
          advancement: "Top 3 win 50% / 30% / 20% of the total prize pool.",
        },
      ],
    },
    jury: {
      authority: "Dr. S. K. Tiwari (Dean, Student Welfare)",
      professors: [
        "Prof. Meenakshi Awasthi (Coordinator, Cultural Committee)",
        "Prof. Vivek Srivastava (Dept. of Applied Sciences)",
      ],
      management: [
        "Rohan Verma (Carnival Floor Lead)",
        "Ananya Gupta & 6 Student Table Referees",
      ],
    },
  },
  {
    id: "frontend-quiz",
    title: "Frontend & UI Sprint Quiz",
    category: "Tech Quiz",
    fee: 20,
    maxSeats: 250,
    bookedSeats: 168,
    payoutRatio: 0.75,
    teamSize: "Solo / Duo",
    venue: "CS Lab 205 • Block B",
    timing: "Day 1 • 12:30 PM",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#FFB400] via-[#FF6B2C] to-[#121829]",
    tagline: "React internals, CSS architecture, and live UI bug hunts.",
    howToPlay: [
      "Log in on the lab terminal using your Fest 2027 Pass Receipt ID.",
      "Complete 30 rapid-fire MCQs on HTML5, CSS Grid/Flexbox, JS DOM, and React hooks.",
      "Qualified teams enter a 20-minute live component debugging sprint.",
    ],
    rules: [
      "AI code assistants, browser extensions, and mobile phones are strictly prohibited.",
      "Each wrong answer in the rapid-fire round carries a -0.25 negative mark.",
      "In case of a tie, submission timestamp decides the higher rank.",
    ],
    groupsAndRounds: {
      groupFormation:
        "Participants are divided into 5 lab batches of up to 50 seats each.",
      rounds: [
        {
          name: "Round 1: DOM & React Rapid Quiz",
          format: "30 questions • 20 minutes",
          advancement: "Top 30 participants/teams advance to Round 2.",
        },
        {
          name: "Round 2: Broken UI Live Fix",
          format: "Fix 4 broken React/CSS layouts in 25 minutes",
          advancement: "Top 3 highest-scoring entries win the prize pool.",
        },
      ],
    },
    jury: {
      authority: "Dr. R. K. Sharma (HOD, Computer Science & Engineering)",
      professors: [
        "Prof. Neha Kapoor (Web Technologies & HCI)",
        "Prof. Aditya Saxena (Software Engineering)",
      ],
      management: [
        "Devansh Mishra (Tech Lead, Coding Club)",
        "Priya Singh (Lab Proctor & Scorekeeper)",
      ],
    },
  },
  {
    id: "carrom-singles",
    title: "Carrom Knockout Championship",
    category: "Indoor Game",
    fee: 30,
    maxSeats: 200,
    bookedSeats: 146,
    payoutRatio: 0.75,
    teamSize: "Solo (1v1)",
    venue: "Student Activity Center • Hall A",
    timing: "Day 1 • 11:00 AM",
    image:
      "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#FFB400] via-[#D7263D] to-[#1B2340]",
    tagline: "Single-elimination 1v1 carrom battles on tournament boards.",
    howToPlay: [
      "Coin toss decides break; player breaking plays White coins.",
      "Pocket all 9 of your assigned coins plus the Red Queen (must be covered).",
      "Matches run for 4 boards or 15 minutes, whichever finishes first.",
    ],
    rules: [
      "Thumb shots are permitted; elbow must not cross the board diagonal.",
      "Pocketing the striker incurs a 1-coin penalty returned to the center circle.",
      "Referee's call on thumb-foul or Queen cover is final.",
    ],
    groupsAndRounds: {
      groupFormation:
        "200 players are seeded randomly into 8 knockout pools (A through H) of 25 players.",
      rounds: [
        {
          name: "Round 1 & 2: Pool Knockouts",
          format: "1v1 • Best of 4 boards (15 min cap)",
          advancement: "Top 2 winners from each of the 8 pools advance (16 players).",
        },
        {
          name: "Round 3: Pre-Quarters & Quarter-Finals",
          format: "1v1 • 6 boards",
          advancement: "4 winners qualify for Semi-Finals.",
        },
        {
          name: "Round 4: Semi-Finals & Grand Final",
          format: "Full 25-point standard match",
          advancement: "Champion, Runner-up & 3rd place share the pool.",
        },
      ],
    },
    jury: {
      authority: "Prof. Harish Chandra (Chairperson, Campus Sports Council)",
      professors: [
        "Dr. Alok Pandey (Faculty Advisor, Indoor Sports)",
        "Prof. Kavita Joshi (Physical Education Dept.)",
      ],
      management: [
        "Siddharth Yadav (Indoor Games Secretary)",
        "10 Certified Student Board Umpires",
      ],
    },
  },
  {
    id: "ai-quiz",
    title: "AI & ML Arena Showdown",
    category: "Tech Quiz",
    fee: 50,
    maxSeats: 300,
    bookedSeats: 215,
    payoutRatio: 0.75,
    teamSize: "Solo / Duo",
    venue: "Main Auditorium • Hall 1",
    timing: "Day 1 • 2:00 PM",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#FFB400] via-[#D7263D] to-[#121829]",
    tagline: "Deep learning, LLMs, prompt engineering, and buzzer rounds.",
    howToPlay: [
      "Round 1 is a 25-minute digital aptitude + ML concept round on your phone/laptop.",
      "Top 8 teams take the main auditorium stage for a live buzzer & architecture round.",
      "Finalists solve a real-world model debugging scenario in front of the faculty jury.",
    ],
    rules: [
      "Maximum 2 members per team; cross-year teams are allowed.",
      "Tab switching during Round 1 auto-submits the quiz immediately.",
      "Buzzer round awards +20 for correct answers and -10 for wrong buzzes.",
    ],
    groupsAndRounds: {
      groupFormation:
        "All 300 seats compete simultaneously in Round 1; Top 8 form 2 semi-final groups of 4.",
      rounds: [
        {
          name: "Round 1: Neural & LLM Screening",
          format: "35 questions • 25 minutes",
          advancement: "Top 8 teams qualify for the Auditorium Stage.",
        },
        {
          name: "Round 2: Live Stage Buzzer",
          format: "2 groups of 4 teams • Visual & audio AI clues",
          advancement: "Top 2 teams from each group reach the Finale.",
        },
        {
          name: "Round 3: Jury Rapid-Fire Finale",
          format: "4 teams • Direct faculty questioning",
          advancement: "Top 3 teams claim 50% / 30% / 20% of the prize pool.",
        },
      ],
    },
    jury: {
      authority: "Dr. R. K. Sharma (HOD, CSE & AI/ML)",
      professors: [
        "Dr. Manish Kumar (Associate Professor, Deep Learning Lab)",
        "Prof. Shweta Tripathi (NLP & Data Science)",
      ],
      management: [
        "Aryan Shukla (AI Society President)",
        "Quizmaster & Stage Tech Crew",
      ],
    },
  },
  {
    id: "backend-hackathon",
    title: "Backend & System Design Sprint",
    category: "Coding & Strategy",
    fee: 75,
    maxSeats: 200,
    bookedSeats: 134,
    payoutRatio: 0.75,
    teamSize: "Solo / Duo",
    venue: "Central Computing Center",
    timing: "Day 2 • 10:30 AM",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#FF6B2C] via-[#1B2340] to-[#121829]",
    tagline: "Build rate-limited APIs, fix race conditions, and scale schemas.",
    howToPlay: [
      "Clone the starter Node/Python repository provided at the start of the round.",
      "Pass all automated Postman/Pytest integration test suites within 90 minutes.",
      "Top 10 scorers present their database indexing & caching design to the jury.",
    ],
    rules: [
      "Only official language documentation is allowed; pre-built templates are banned.",
      "Every API endpoint must return proper HTTP status codes and handle edge cases.",
      "Final ranking weighs automated test pass rate (70%) + jury architecture review (30%).",
    ],
    groupsAndRounds: {
      groupFormation:
        "Assigned into 4 lab zones (50 seats each) with identical problem statements.",
      rounds: [
        {
          name: "Round 1: API & Concurrency Build",
          format: "90 minutes • 12 automated test cases",
          advancement: "Top 10 highest-scoring builds advance to Jury Defense.",
        },
        {
          name: "Round 2: 5-Minute Architecture Defense",
          format: "Live code & schema walkthrough with professors",
          advancement: "Top 3 teams win the scaled prize pool.",
        },
      ],
    },
    jury: {
      authority: "Dr. P. N. Gupta (Dean Academics)",
      professors: [
        "Prof. Rajeev Ranjan (Distributed Systems & DBMS)",
        "Prof. Garima Singh (Cloud & Network Security)",
      ],
      management: [
        "Karan Malhotra (Systems Club Lead)",
        "Automated Judge & Lab Coordinators",
      ],
    },
  },
  {
    id: "campus-esports",
    title: "Campus Tactical Showdown (5v5 / 1v1)",
    category: "Arena Flagship",
    fee: 100,
    maxSeats: 500,
    bookedSeats: 388,
    payoutRatio: 0.8,
    teamSize: "Solo / Squad",
    venue: "Main Indoor Stadium • Arena Stage",
    timing: "Day 2 • 1:30 PM",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    fallbackGradient: "from-[#D7263D] via-[#FF6B2C] to-[#121829]",
    tagline: "Flagship 500-seat auditorium tournament with live big-screen casting.",
    howToPlay: [
      "Check in 30 minutes early at the Main Indoor Stadium desk with your pass.",
      "Play seeded group-stage elimination matches on campus LAN.",
      "Semi-finals and Grand Finale are live-casted on the main stage LED wall.",
    ],
    rules: [
      "Players may bring their own wired mouse/earphones; campus PCs are provided.",
      "Any third-party overlay, macro, or toxic behavior results in instant disqualification.",
      "80% of all entry fees go directly into the Top-3 winner prize pool.",
    ],
    groupsAndRounds: {
      groupFormation:
        "500 seats split into 10 seeded groups of 50 players/teams in Swiss elimination format.",
      rounds: [
        {
          name: "Round 1: Swiss Group Stage",
          format: "10 groups • Top 3 per group qualify",
          advancement: "30 qualifiers advance to Knockout Play-offs.",
        },
        {
          name: "Round 2: Main Stage Play-offs",
          format: "Single-elimination bracket",
          advancement: "Top 4 enter the Live Casted Finale.",
        },
        {
          name: "Round 3: Grand Finale",
          format: "Best-of-3 championship series",
          advancement: "Top 3 split 80% of the total collected pool (up to ₹40,000).",
        },
      ],
    },
    jury: {
      authority: "Prof. (Dr.) A. K. Verma (Director / Fest Patron)",
      professors: [
        "Dr. S. K. Tiwari (Dean, Student Welfare)",
        "Prof. Gaurav Chaturvedi (Fest Chief Convener)",
      ],
      management: [
        "Fest 2027 Core Organizing Committee",
        "4 Match Admins & Live Broadcast Team",
      ],
    },
  },
];