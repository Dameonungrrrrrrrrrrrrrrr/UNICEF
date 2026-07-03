export type Difficulty = "beginner" | "intermediate" | "advanced";

export const regions = [
  "Almaty, Kazakhstan",
  "Astana, Kazakhstan",
  "Shymkent, Kazakhstan",
  "Turkistan Region, Kazakhstan",
  "Kyzylorda, Kazakhstan",
  "Bishkek, Kyrgyzstan",
  "Osh, Kyrgyzstan",
  "Naryn, Kyrgyzstan",
  "Tashkent, Uzbekistan",
  "Samarkand, Uzbekistan",
  "Fergana, Uzbekistan",
  "Nukus, Uzbekistan",
  "Dushanbe, Tajikistan",
  "Khujand, Tajikistan",
  "Ashgabat, Turkmenistan",
];

export const interests = [
  { id: "debate", key: "interest.debate" },
  { id: "programming", key: "interest.programming" },
  { id: "ai", key: "interest.ai" },
  { id: "entrepreneurship", key: "interest.entrepreneurship" },
  { id: "volunteering", key: "interest.volunteering" },
  { id: "events", key: "interest.events" },
  { id: "speaking", key: "interest.speaking" },
];

export type Mentor = {
  id: string;
  name: string;
  photo: string;
  profession: string;
  country: string;
  languages: string[];
  rating: number;
  reviewCount: number;
  skills: string[];
  experienceYears: number;
  availability: string;
  bio: string;
  achievements: string[];
  organizations: string[];
  sessionsCompleted: number;
  responseTime: string;
};

export const mentors: Mentor[] = [
  {
    id: "aizhan-bekova",
    name: "Aizhan Bekova",
    photo: "/mentors/aizhan.png",
    profession: "Senior Software Engineer",
    country: "Kazakhstan",
    languages: ["Kazakh", "Russian", "English"],
    rating: 4.9,
    reviewCount: 87,
    skills: ["Programming", "AI", "Career Guidance"],
    experienceYears: 9,
    availability: "Mon, Wed, Sat evenings",
    bio: "I grew up in a small town near Taraz and taught myself to code from a shared library computer. Today I build ML systems at an international fintech company. I mentor because I know exactly how far a little guidance can take you when you live far from the big cities.",
    achievements: [
      "Google Developer Expert in Machine Learning",
      "Built 3 open-source tools used by 10k+ developers",
      "Speaker at Central Asia Tech Summit 2025",
    ],
    organizations: ["Kaspi.kz (former)", "TechAsia Community", "GDG Almaty"],
    sessionsCompleted: 214,
    responseTime: "Usually responds within 2 hours",
  },
  {
    id: "timur-yusupov",
    name: "Timur Yusupov",
    photo: "/mentors/timur.png",
    profession: "Startup Founder & Product Lead",
    country: "Uzbekistan",
    languages: ["Uzbek", "Russian", "English"],
    rating: 4.8,
    reviewCount: 64,
    skills: ["Entrepreneurship", "Fundraising", "Pitching"],
    experienceYears: 7,
    availability: "Tue, Thu evenings",
    bio: "Founder of two ed-tech startups, one exit. I help teenagers turn raw ideas into real projects: from the first pitch deck to finding the first sponsor. My students have raised over $40,000 for youth initiatives.",
    achievements: [
      "Forbes 30 Under 30 Central Asia",
      "Raised $1.2M seed round for EdTech startup",
      "Mentored 12 winning hackathon teams",
    ],
    organizations: ["IT Park Tashkent", "Founders Guild CA"],
    sessionsCompleted: 156,
    responseTime: "Usually responds within 4 hours",
  },
  {
    id: "gulnara-osmonova",
    name: "Gulnara Osmonova",
    photo: "/mentors/gulnara.png",
    profession: "Debate Coach & Educator",
    country: "Kyrgyzstan",
    languages: ["Kyrgyz", "Russian", "English"],
    rating: 5.0,
    reviewCount: 112,
    skills: ["Debate", "Public Speaking", "Critical Thinking"],
    experienceYears: 15,
    availability: "Weekends",
    bio: "For 15 years I have coached national debate teams and built debate clubs in 20+ schools across Kyrgyzstan. I believe every teenager can learn to speak with confidence — even the shyest ones. Especially the shyest ones.",
    achievements: [
      "Coached national team to World Schools semifinals",
      "Founded 23 school debate clubs",
      "Author of 'Debate for Everyone' methodology",
    ],
    organizations: ["Kyrgyz Debate Association", "IDEA Central Asia"],
    sessionsCompleted: 340,
    responseTime: "Usually responds within 1 hour",
  },
  {
    id: "daniyar-akhmetov",
    name: "Daniyar Akhmetov",
    photo: "/mentors/daniyar.png",
    profession: "Event Producer",
    country: "Kazakhstan",
    languages: ["Kazakh", "Russian"],
    rating: 4.7,
    reviewCount: 45,
    skills: ["Event Management", "Sponsorship", "Team Building"],
    experienceYears: 10,
    availability: "Flexible",
    bio: "I produce festivals, hackathons and conferences from 50 to 5,000 people. I started by organizing a school talent show with zero budget. I can teach you how to plan, find venues, negotiate sponsors and lead volunteer teams.",
    achievements: [
      "Produced HackAlmaty — 1,200 participants",
      "Organized 40+ youth events across Kazakhstan",
      "TEDx licensee and organizer",
    ],
    organizations: ["EventLab KZ", "TEDxAlmaty"],
    sessionsCompleted: 98,
    responseTime: "Usually responds within 6 hours",
  },
  {
    id: "madina-rahimova",
    name: "Madina Rahimova",
    photo: "/mentors/madina.png",
    profession: "AI Researcher",
    country: "Tajikistan",
    languages: ["Tajik", "Russian", "English"],
    rating: 4.9,
    reviewCount: 53,
    skills: ["AI", "Programming", "Research"],
    experienceYears: 5,
    availability: "Mon–Fri evenings",
    bio: "PhD researcher working on natural language processing for Central Asian languages. I came from Khujand and won a full scholarship abroad. I mentor students on AI fundamentals, competitive programming, and applying to international programs.",
    achievements: [
      "Published at top NLP conferences",
      "Full scholarship recipient, TU Munich",
      "Built first open Tajik language dataset",
    ],
    organizations: ["TU Munich", "ML Collective"],
    sessionsCompleted: 121,
    responseTime: "Usually responds within 3 hours",
  },
  {
    id: "rustam-nazarov",
    name: "Rustam Nazarov",
    photo: "/mentors/rustam.png",
    profession: "Nonprofit Director",
    country: "Uzbekistan",
    languages: ["Uzbek", "Russian", "English"],
    rating: 4.8,
    reviewCount: 71,
    skills: ["Volunteering", "Community Building", "Grant Writing"],
    experienceYears: 18,
    availability: "Weekends, Wed",
    bio: "I run a nonprofit that has mobilized 5,000+ volunteers across Uzbekistan. If you want to start a volunteer movement in your town, win your first grant, or build a community that lasts — I have made every mistake already, so you don't have to.",
    achievements: [
      "Mobilized 5,000+ volunteers nationwide",
      "Won $300k in grants for youth programs",
      "UN Volunteers award 2024",
    ],
    organizations: ["Yoshlar Foundation", "UN Volunteers UZ"],
    sessionsCompleted: 189,
    responseTime: "Usually responds within 5 hours",
  },
];

export type PlaybookStep = {
  title: string;
  description: string;
  duration: string;
};

export type Playbook = {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  duration: string;
  progress: number;
  author: string;
  authorRole: string;
  language: string;
  category: string;
  rating: number;
  learners: number;
  bookmarked: boolean;
  checklist: string[];
  steps: PlaybookStep[];
  templates: { name: string; type: string; size: string }[];
  faq: { q: string; a: string }[];
  comments: {
    author: string;
    initials: string;
    time: string;
    text: string;
    likes: number;
  }[];
};

export const playbooks: Playbook[] = [
  {
    id: "create-debate-club",
    title: "Create a Debate Club",
    description:
      "Everything you need to launch a debate club at your school — from convincing your principal to running your first tournament.",
    difficulty: "beginner",
    duration: "4 weeks",
    progress: 65,
    author: "Gulnara Osmonova",
    authorRole: "Debate Coach",
    language: "EN / RU",
    category: "Debate",
    rating: 4.9,
    learners: 1240,
    bookmarked: true,
    checklist: [
      "Get permission from school administration",
      "Find a room and a weekly time slot",
      "Recruit at least 8 founding members",
      "Choose a debate format (BP or Karl Popper)",
      "Run your first practice debate",
      "Set up a Telegram group for the club",
      "Plan your first friendly tournament",
    ],
    steps: [
      {
        title: "Pitch the idea to your school",
        description:
          "Prepare a one-page proposal explaining the educational value of debate. Use our template letter to the principal, and bring one supportive teacher on board as a curator.",
        duration: "3 days",
      },
      {
        title: "Recruit founding members",
        description:
          "Make announcements in classes, put up posters, post in school chats. Aim for 8–16 members. Don't worry about experience — enthusiasm matters more.",
        duration: "1 week",
      },
      {
        title: "Learn the format together",
        description:
          "Watch example debates, learn the roles and timing of the Karl Popper format. Run a mock debate on a fun topic like 'Homework should be banned'.",
        duration: "1 week",
      },
      {
        title: "Run weekly practice debates",
        description:
          "Set a fixed weekly schedule. Rotate roles so everyone tries speaking, judging and coaching. Keep topics relevant to teenagers.",
        duration: "Ongoing",
      },
      {
        title: "Host your first tournament",
        description:
          "Invite a neighboring school or run an internal championship. Use our judging sheets and certificate templates to make it feel official.",
        duration: "1 week",
      },
    ],
    templates: [
      { name: "Letter to principal", type: "DOCX", size: "24 KB" },
      { name: "Club poster pack", type: "FIGMA", size: "2.1 MB" },
      { name: "Judging sheets", type: "PDF", size: "180 KB" },
      { name: "Certificate template", type: "PPTX", size: "540 KB" },
    ],
    faq: [
      {
        q: "What if my school says no?",
        a: "Start informally — meet in a library or online. Once you show consistent attendance, schools almost always come around.",
      },
      {
        q: "Which format is better for beginners?",
        a: "Karl Popper format is more structured and easier to learn. British Parliamentary is better once members have 3+ months of experience.",
      },
      {
        q: "Do we need a coach?",
        a: "No, but a curator teacher helps with logistics. You can find volunteer debate coaches right here on QORVIX.",
      },
    ],
    comments: [
      {
        author: "Aruzhan S.",
        initials: "AS",
        time: "2 days ago",
        text: "We used this playbook in Kyzylorda and now have 14 members! The letter template convinced our principal in one day.",
        likes: 23,
      },
      {
        author: "Bekzat T.",
        initials: "BT",
        time: "1 week ago",
        text: "Step 3 was gold. The mock debate on the homework topic got everyone hooked.",
        likes: 11,
      },
    ],
  },
  {
    id: "organize-hackathon",
    title: "Organize a Hackathon",
    description:
      "Plan and run a school or city hackathon: theme, teams, judges, prizes, and everything in between.",
    difficulty: "intermediate",
    duration: "6 weeks",
    progress: 30,
    author: "Daniyar Akhmetov",
    authorRole: "Event Producer",
    language: "EN / RU",
    category: "Events",
    rating: 4.8,
    learners: 890,
    bookmarked: false,
    checklist: [
      "Define theme, format and target audience",
      "Secure a venue with reliable internet",
      "Recruit 3–5 judges and 2–3 mentors",
      "Find prize sponsors or in-kind partners",
      "Open registration and promote for 3 weeks",
      "Prepare run-of-show and volunteer roles",
      "Run the event and collect feedback",
    ],
    steps: [
      {
        title: "Define your concept",
        description:
          "Pick a theme that matters locally: ecology, education, tourism. Decide on duration (24h vs weekend), team sizes, and who can join.",
        duration: "1 week",
      },
      {
        title: "Lock the venue and date",
        description:
          "Schools, universities and IT hubs often give space for free to youth events. Check internet capacity and power outlets before committing.",
        duration: "1 week",
      },
      {
        title: "Assemble judges and sponsors",
        description:
          "Local IT companies love visibility with young talent. Ask for prizes, mentors and jury members — our sponsor deck template helps a lot.",
        duration: "2 weeks",
      },
      {
        title: "Promote and register teams",
        description:
          "Use school networks, Telegram channels and Instagram. Aim to over-register by 30% because some teams won't show up.",
        duration: "3 weeks",
      },
      {
        title: "Run the event",
        description:
          "Brief volunteers, keep the schedule visible, feed people on time, and keep judging criteria transparent. Celebrate every team, not just winners.",
        duration: "1 weekend",
      },
    ],
    templates: [
      { name: "Sponsor pitch deck", type: "PPTX", size: "3.4 MB" },
      { name: "Run-of-show schedule", type: "XLSX", size: "38 KB" },
      { name: "Judging rubric", type: "PDF", size: "120 KB" },
      { name: "Registration form", type: "LINK", size: "—" },
    ],
    faq: [
      {
        q: "What budget do I need?",
        a: "A minimal school hackathon can run on $0 if the venue and prizes are sponsored. Food is usually the biggest cost — ask a local cafe to partner.",
      },
      {
        q: "How many participants for a first event?",
        a: "30–60 people (6–12 teams) is the sweet spot. Big enough to feel real, small enough to manage.",
      },
    ],
    comments: [
      {
        author: "Nilufar K.",
        initials: "NK",
        time: "5 days ago",
        text: "Ran our first hackathon in Fergana with 8 teams using this. The sponsor deck got us three partners!",
        likes: 31,
      },
    ],
  },
  {
    id: "find-sponsors",
    title: "Find Sponsors for Your Project",
    description:
      "A practical system for getting local businesses and organizations to fund youth initiatives.",
    difficulty: "intermediate",
    duration: "3 weeks",
    progress: 0,
    author: "Timur Yusupov",
    authorRole: "Startup Founder",
    language: "EN / RU",
    category: "Entrepreneurship",
    rating: 4.7,
    learners: 2100,
    bookmarked: true,
    checklist: [
      "Define exactly what you need (money, goods, space)",
      "Build a list of 20 potential sponsors",
      "Prepare a one-page sponsorship offer",
      "Send personalized outreach messages",
      "Follow up after 3 days",
      "Close the deal and document agreements",
    ],
    steps: [
      {
        title: "Know your ask",
        description:
          "Sponsors say yes to specific asks. '10 pizzas for 50 participants' works better than 'support for our event'. List everything you need and its market value.",
        duration: "2 days",
      },
      {
        title: "Map your sponsors",
        description:
          "Local businesses, national brands with regional offices, government youth programs, alumni of your school. Prioritize businesses whose customers are your audience.",
        duration: "3 days",
      },
      {
        title: "Craft the offer",
        description:
          "One page: what you're doing, who will be there, what the sponsor gets (logo, mentions, access to talent). Make the value concrete.",
        duration: "2 days",
      },
      {
        title: "Outreach and follow up",
        description:
          "Personalized messages beat mass emails. Reference something real about their business. Follow up once after 3 days — most yeses come from follow-ups.",
        duration: "2 weeks",
      },
    ],
    templates: [
      { name: "Sponsorship one-pager", type: "DOCX", size: "31 KB" },
      { name: "Outreach message scripts", type: "PDF", size: "95 KB" },
      { name: "Sponsor tracker", type: "XLSX", size: "22 KB" },
    ],
    faq: [
      {
        q: "What if I get rejected?",
        a: "Expect 1 yes per 10 asks in the beginning. Every no is data — ask what would make it a yes next time.",
      },
    ],
    comments: [
      {
        author: "Dias M.",
        initials: "DM",
        time: "3 days ago",
        text: "Got our first sponsor — a local computer store gave us 3 keyboards as prizes. The one-pager template worked.",
        likes: 18,
      },
    ],
  },
  {
    id: "organize-youth-forum",
    title: "Organize a Youth Forum",
    description:
      "Bring together young leaders from your region for a day of talks, workshops and networking.",
    difficulty: "advanced",
    duration: "8 weeks",
    progress: 0,
    author: "Daniyar Akhmetov",
    authorRole: "Event Producer",
    language: "RU",
    category: "Events",
    rating: 4.6,
    learners: 430,
    bookmarked: false,
    checklist: [
      "Form an organizing committee of 5+ people",
      "Define forum theme and target outcomes",
      "Invite speakers and workshop leaders",
      "Secure venue, catering, and transport partners",
      "Launch registration campaign",
      "Prepare program booklet and materials",
      "Run the forum and publish results",
    ],
    steps: [
      {
        title: "Build your core team",
        description:
          "A forum is too big for one person. Assign leads for program, logistics, partnerships, and communications. Meet weekly.",
        duration: "1 week",
      },
      {
        title: "Design the program",
        description:
          "Mix keynote talks, hands-on workshops, and structured networking. Invite speakers your audience actually wants to hear — young founders and organizers beat officials.",
        duration: "3 weeks",
      },
      {
        title: "Lock logistics and partners",
        description:
          "Venue, food, badges, sound. Universities and youth centers often partner for free. Have a plan B for every critical vendor.",
        duration: "3 weeks",
      },
      {
        title: "Fill the room",
        description:
          "Registration should open 4 weeks before. Partner with schools and clubs across the region so participants come from beyond your city.",
        duration: "4 weeks",
      },
      {
        title: "Deliver and document",
        description:
          "Brief volunteers, run rehearsals with speakers, capture photos and outcomes. Publish a results post within 48 hours while energy is high.",
        duration: "1 week",
      },
    ],
    templates: [
      { name: "Committee structure chart", type: "PDF", size: "88 KB" },
      { name: "Speaker invitation letter", type: "DOCX", size: "26 KB" },
      { name: "Forum budget template", type: "XLSX", size: "44 KB" },
    ],
    faq: [
      {
        q: "How far in advance should we start?",
        a: "Minimum 8 weeks for a 100-person forum. 12 weeks is comfortable.",
      },
    ],
    comments: [],
  },
  {
    id: "recruit-volunteers",
    title: "Recruit Volunteers",
    description:
      "Build a motivated volunteer team for your event or ongoing initiative — and keep them engaged.",
    difficulty: "beginner",
    duration: "2 weeks",
    progress: 100,
    author: "Rustam Nazarov",
    authorRole: "Nonprofit Director",
    language: "EN / RU",
    category: "Volunteering",
    rating: 4.8,
    learners: 1560,
    bookmarked: false,
    checklist: [
      "Define volunteer roles and time commitment",
      "Write a compelling call for volunteers",
      "Post in schools, universities and Telegram",
      "Interview and select candidates",
      "Run an onboarding meeting",
      "Set up recognition and certificates",
    ],
    steps: [
      {
        title: "Design real roles",
        description:
          "People volunteer for meaningful work, not vague 'help'. Define 3–6 concrete roles with clear responsibilities and time expectations.",
        duration: "2 days",
      },
      {
        title: "Publish the call",
        description:
          "Explain the mission, what volunteers will learn, and what they get (experience, certificate, network). Post where your audience already is.",
        duration: "1 week",
      },
      {
        title: "Select and onboard",
        description:
          "Short 15-minute chats beat formal interviews. At onboarding, introduce the team, tools and expectations. Give everyone a buddy.",
        duration: "4 days",
      },
      {
        title: "Recognize and retain",
        description:
          "Thank volunteers publicly, give certificates, celebrate milestones. Retained volunteers become your future co-organizers.",
        duration: "Ongoing",
      },
    ],
    templates: [
      { name: "Volunteer call template", type: "DOCX", size: "19 KB" },
      { name: "Role description cards", type: "PDF", size: "150 KB" },
      { name: "Volunteer certificate", type: "PPTX", size: "480 KB" },
    ],
    faq: [
      {
        q: "How many volunteers do I need?",
        a: "Rule of thumb for events: 1 volunteer per 10 participants, plus 20% reserve.",
      },
    ],
    comments: [
      {
        author: "Zarina A.",
        initials: "ZA",
        time: "1 day ago",
        text: "Finished this playbook and recruited 12 volunteers for our eco-cleanup. The role cards made everything clear.",
        likes: 9,
      },
    ],
  },
  {
    id: "first-coding-club",
    title: "Start a Coding Club",
    description:
      "Launch a peer-learning coding club even if you're still learning yourself.",
    difficulty: "beginner",
    duration: "3 weeks",
    progress: 0,
    author: "Aizhan Bekova",
    authorRole: "Software Engineer",
    language: "EN / RU",
    category: "Programming",
    rating: 4.9,
    learners: 1830,
    bookmarked: false,
    checklist: [
      "Choose a beginner-friendly curriculum",
      "Find a room with computers or BYOD",
      "Recruit 6+ members",
      "Set a weekly meeting rhythm",
      "Complete a first mini-project together",
    ],
    steps: [
      {
        title: "Pick your learning path",
        description:
          "You don't need to be an expert — peer learning works. Start with free resources: web basics, Python, or Scratch for younger members.",
        duration: "3 days",
      },
      {
        title: "Solve the computer problem",
        description:
          "School computer labs, libraries, or bring-your-own-device with phones. Many coding basics can be learned on a phone with the right apps.",
        duration: "4 days",
      },
      {
        title: "Run learning sprints",
        description:
          "Weekly 90-minute sessions: 30 min learning together, 60 min building. Everyone works toward a small demo every 3 weeks.",
        duration: "Ongoing",
      },
      {
        title: "Ship a group project",
        description:
          "Build something for your school or community: a website for a local event, a bot for the school Telegram. Real projects keep people coming back.",
        duration: "2 weeks",
      },
    ],
    templates: [
      { name: "12-week curriculum", type: "PDF", size: "310 KB" },
      { name: "Session plan template", type: "DOCX", size: "17 KB" },
    ],
    faq: [
      {
        q: "I'm a beginner myself. Can I still lead?",
        a: "Yes — the best club leaders learn alongside members. Your job is organizing consistency, not teaching everything.",
      },
    ],
    comments: [
      {
        author: "Olzhas B.",
        initials: "OB",
        time: "4 days ago",
        text: "Our club in Naryn now has 9 members meeting every Saturday. We're building a website for the school library!",
        likes: 27,
      },
    ],
  },
];

export type Post = {
  id: string;
  author: string;
  initials: string;
  role: string;
  region: string;
  time: string;
  type: "project" | "event" | "question";
  title: string;
  body: string;
  likes: number;
  comments: number;
  liked: boolean;
  tags: string[];
};

export const posts: Post[] = [
  {
    id: "p1",
    author: "Aruzhan Serikova",
    initials: "AS",
    role: "Student · 17",
    region: "Kyzylorda",
    time: "2h ago",
    type: "project",
    title: "Our debate club just held its first city tournament!",
    body: "Three months ago we were 5 people meeting in a library corner. Yesterday we hosted 8 teams from 4 schools with real judges and certificates. Huge thanks to mentor Gulnara for guiding us through every step. Next goal: regional championship!",
    likes: 128,
    comments: 24,
    liked: true,
    tags: ["Debate", "Success Story"],
  },
  {
    id: "p2",
    author: "Bekzat Tulegenov",
    initials: "BT",
    role: "Student · 16",
    region: "Shymkent",
    time: "5h ago",
    type: "question",
    title: "How do you keep volunteers motivated after the first month?",
    body: "We recruited 15 volunteers for our eco-project but after 4 weeks only 6 stay active. Those of you running long-term initiatives — what actually works to keep people engaged?",
    likes: 34,
    comments: 18,
    liked: false,
    tags: ["Volunteering", "Advice"],
  },
  {
    id: "p3",
    author: "Nilufar Karimova",
    initials: "NK",
    role: "Student · 18",
    region: "Fergana",
    time: "1d ago",
    type: "event",
    title: "FerganaHack 2026 — registration is open!",
    body: "We're organizing the first-ever hackathon in Fergana for high school students. 24 hours, theme: 'Tech for our city'. 12 team slots, prizes from 3 local IT companies. Beginners welcome — mentors will help every team!",
    likes: 96,
    comments: 31,
    liked: false,
    tags: ["Hackathon", "Event"],
  },
  {
    id: "p4",
    author: "Olzhas Baitursynov",
    initials: "OB",
    role: "Student · 15",
    region: "Naryn",
    time: "1d ago",
    type: "project",
    title: "Week 6 of our coding club — first website shipped",
    body: "Our club built and launched a website for the school library. 9 members, zero prior experience, one very patient mentor (thanks Aizhan!). Sharing our repo and lessons learned in the comments.",
    likes: 87,
    comments: 15,
    liked: true,
    tags: ["Programming", "Success Story"],
  },
  {
    id: "p5",
    author: "Zarina Abdullaeva",
    initials: "ZA",
    role: "Student · 19",
    region: "Samarkand",
    time: "2d ago",
    type: "question",
    title: "First sponsor meeting tomorrow — what should I NOT do?",
    body: "A local cafe chain agreed to meet about sponsoring our youth forum. It's my first ever sponsor meeting and I'm nervous. Any last-minute advice from people who've done this?",
    likes: 41,
    comments: 22,
    liked: false,
    tags: ["Sponsorship", "Advice"],
  },
];

export const communityEvents = [
  { name: "FerganaHack 2026", date: "Jul 18–19", region: "Fergana" },
  { name: "Debate Summer Camp", date: "Jul 25", region: "Bishkek" },
  { name: "Youth Forum Aral", date: "Aug 2", region: "Nukus" },
  { name: "AI Study Jam", date: "Aug 9", region: "Online" },
];

export const trendingTopics = [
  { tag: "Hackathon", posts: 43 },
  { tag: "Success Story", posts: 38 },
  { tag: "Sponsorship", posts: 27 },
  { tag: "Debate", posts: 25 },
  { tag: "Volunteering", posts: 19 },
];

export type Notification = {
  id: string;
  type: "mentorship" | "message" | "achievement" | "community";
  title: string;
  body: string;
  time: string;
  read: boolean;
};

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "mentorship",
    title: "Session reminder",
    body: "Your session with Gulnara Osmonova starts in 2 hours.",
    time: "10 min ago",
    read: false,
  },
  {
    id: "n2",
    type: "message",
    title: "New message from Aizhan Bekova",
    body: "\u201cGreat progress on the club website! For next week, let's...\u201d",
    time: "1h ago",
    read: false,
  },
  {
    id: "n3",
    type: "achievement",
    title: "Achievement unlocked",
    body: "You earned \u201cFirst Tournament\u201d — you organized your first event!",
    time: "3h ago",
    read: false,
  },
  {
    id: "n4",
    type: "community",
    title: "Aruzhan mentioned you",
    body: "\u201c...huge thanks to @Dana for handling registration!\u201d",
    time: "5h ago",
    read: true,
  },
  {
    id: "n5",
    type: "community",
    title: "24 people liked your post",
    body: "Your post about the coding club is trending in Community.",
    time: "1d ago",
    read: true,
  },
  {
    id: "n6",
    type: "mentorship",
    title: "Session completed",
    body: "Rate your session with Timur Yusupov and leave a review.",
    time: "2d ago",
    read: true,
  },
];

export type Session = {
  id: string;
  mentorId: string;
  topic: string;
  date: string;
  time: string;
  status: "upcoming" | "completed";
  notes?: string;
};

export const sessions: Session[] = [
  {
    id: "s1",
    mentorId: "gulnara-osmonova",
    topic: "Preparing for the regional debate championship",
    date: "Today",
    time: "18:00–19:00",
    status: "upcoming",
  },
  {
    id: "s2",
    mentorId: "aizhan-bekova",
    topic: "Code review: school library website",
    date: "Jul 6",
    time: "17:00–18:00",
    status: "upcoming",
  },
  {
    id: "s3",
    mentorId: "aizhan-bekova",
    topic: "Setting up the coding club curriculum",
    date: "Jun 22",
    time: "17:00–18:00",
    status: "completed",
    notes: "Chose the 12-week web path. Homework: finish HTML module.",
  },
  {
    id: "s4",
    mentorId: "timur-yusupov",
    topic: "First sponsorship pitch review",
    date: "Jun 15",
    time: "19:00–19:45",
    status: "completed",
    notes: "Rewrote the one-pager. Follow-up scripts shared.",
  },
  {
    id: "s5",
    mentorId: "gulnara-osmonova",
    topic: "Debate club launch strategy",
    date: "Jun 8",
    time: "18:00–19:00",
    status: "completed",
    notes: "Picked Karl Popper format. Planned recruitment week.",
  },
];

export type Task = {
  id: string;
  title: string;
  from: string;
  due: string;
  done: boolean;
};

export const mentorshipTasks: Task[] = [
  {
    id: "t1",
    title: "Finish HTML & CSS module (lessons 1–8)",
    from: "Aizhan Bekova",
    due: "Jul 5",
    done: true,
  },
  {
    id: "t2",
    title: "Draft judging criteria for the tournament",
    from: "Gulnara Osmonova",
    due: "Jul 4",
    done: true,
  },
  {
    id: "t3",
    title: "Record a 3-minute practice speech",
    from: "Gulnara Osmonova",
    due: "Jul 7",
    done: false,
  },
  {
    id: "t4",
    title: "Send follow-up to 5 sponsor leads",
    from: "Timur Yusupov",
    due: "Jul 8",
    done: false,
  },
  {
    id: "t5",
    title: "Deploy the library website to production",
    from: "Aizhan Bekova",
    due: "Jul 10",
    done: false,
  },
];

export type ChatMessage = {
  id: string;
  from: "mentor" | "me";
  text?: string;
  file?: { name: string; size: string };
  voice?: { duration: string };
  time: string;
};

export const chatThreads: Record<string, ChatMessage[]> = {
  "gulnara-osmonova": [
    {
      id: "m1",
      from: "mentor",
      text: "Dana, I watched your practice speech recording. Your structure is much stronger now!",
      time: "16:02",
    },
    {
      id: "m2",
      from: "mentor",
      text: "One thing to work on: slow down in the rebuttal section. You rush when you feel confident, which is ironic but very common.",
      time: "16:03",
    },
    {
      id: "m3",
      from: "me",
      text: "Thank you! I noticed that too when I rewatched it. Should I practice with a timer?",
      time: "16:15",
    },
    {
      id: "m4",
      from: "mentor",
      text: "Yes — here's the pacing exercise sheet I use with the national team.",
      time: "16:18",
    },
    {
      id: "m5",
      from: "mentor",
      file: { name: "pacing-exercises.pdf", size: "240 KB" },
      time: "16:18",
    },
    {
      id: "m6",
      from: "me",
      text: "This is great. I'll do these before our session today!",
      time: "16:30",
    },
    {
      id: "m7",
      from: "mentor",
      voice: { duration: "0:42" },
      time: "16:45",
    },
  ],
  "aizhan-bekova": [
    {
      id: "m1",
      from: "mentor",
      text: "Great progress on the club website! For next week, let's get it deployed so the librarian can actually use it.",
      time: "Yesterday",
    },
    {
      id: "m2",
      from: "me",
      text: "We're excited! Is Vercel okay for hosting? It's free for our use case.",
      time: "Yesterday",
    },
    {
      id: "m3",
      from: "mentor",
      text: "Perfect choice. I'll walk you through the deploy during our session on the 6th.",
      time: "Yesterday",
    },
  ],
  "timur-yusupov": [
    {
      id: "m1",
      from: "mentor",
      text: "How did the follow-ups go? Any responses from the sponsor list?",
      time: "Mon",
    },
    {
      id: "m2",
      from: "me",
      text: "Two replies! The computer store wants to meet, and the cafe asked for our one-pager.",
      time: "Mon",
    },
    {
      id: "m3",
      from: "mentor",
      text: "That's a 40% response rate — excellent for cold outreach. Send the one-pager today while you're fresh in their mind.",
      time: "Mon",
    },
  ],
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  icon: "trophy" | "flame" | "users" | "rocket" | "star" | "mic";
};

export const achievements: Achievement[] = [
  {
    id: "a1",
    name: "First Steps",
    description: "Completed your first playbook",
    earned: true,
    icon: "rocket",
  },
  {
    id: "a2",
    name: "First Tournament",
    description: "Organized your first event",
    earned: true,
    icon: "trophy",
  },
  {
    id: "a3",
    name: "7-Day Streak",
    description: "Learned 7 days in a row",
    earned: true,
    icon: "flame",
  },
  {
    id: "a4",
    name: "Team Builder",
    description: "Recruited 10+ volunteers",
    earned: true,
    icon: "users",
  },
  {
    id: "a5",
    name: "Rising Speaker",
    description: "Complete 10 debate practice sessions",
    earned: false,
    icon: "mic",
  },
  {
    id: "a6",
    name: "Community Star",
    description: "Get 500 likes on your posts",
    earned: false,
    icon: "star",
  },
];

export const currentUser = {
  name: "Dana Nurlanova",
  initials: "DN",
  role: "Student",
  age: 17,
  region: "Kyzylorda, Kazakhstan",
  memberSince: "March 2026",
  interests: ["Debate", "Programming", "Event Management"],
  stats: {
    sessionsCompleted: 12,
    playbooksInProgress: 2,
    playbooksCompleted: 1,
    dayStreak: 7,
    xp: 2840,
    postsWritten: 8,
    likesReceived: 215,
  },
  projects: [
    {
      name: "School Debate Club",
      status: "Active",
      members: 14,
      description: "Weekly debate club, hosted first city tournament in June.",
    },
    {
      name: "Library Website",
      status: "Shipped",
      members: 9,
      description: "Built with the coding club for our school library.",
    },
    {
      name: "Youth Forum Kyzylorda",
      status: "Planning",
      members: 6,
      description: "Regional forum for 100+ students, planned for September.",
    },
  ],
  certificates: [
    {
      name: "Debate Club Organizer",
      issuer: "QORVIX × Kyrgyz Debate Association",
      date: "Jun 2026",
    },
    {
      name: "Web Development Foundations",
      issuer: "QORVIX Learning",
      date: "May 2026",
    },
  ],
};

export type AdminUser = {
  name: string;
  initials: string;
  email: string;
  role: "Student" | "Mentor" | "Admin";
  region: string;
  joined: string;
  status: "active" | "pending" | "suspended";
};

export const adminUsers: AdminUser[] = [
  {
    name: "Dana Nurlanova",
    initials: "DN",
    email: "dana.n@example.com",
    role: "Student",
    region: "Kyzylorda",
    joined: "Mar 2026",
    status: "active",
  },
  {
    name: "Aizhan Bekova",
    initials: "AB",
    email: "aizhan.b@example.com",
    role: "Mentor",
    region: "Almaty",
    joined: "Jan 2026",
    status: "active",
  },
  {
    name: "Bekzat Tulegenov",
    initials: "BT",
    email: "bekzat.t@example.com",
    role: "Student",
    region: "Shymkent",
    joined: "Apr 2026",
    status: "active",
  },
  {
    name: "Sanjar Alimov",
    initials: "SA",
    email: "sanjar.a@example.com",
    role: "Mentor",
    region: "Tashkent",
    joined: "Jun 2026",
    status: "pending",
  },
  {
    name: "Aigerim Duisenova",
    initials: "AD",
    email: "aigerim.d@example.com",
    role: "Student",
    region: "Astana",
    joined: "May 2026",
    status: "suspended",
  },
  {
    name: "Nilufar Karimova",
    initials: "NK",
    email: "nilufar.k@example.com",
    role: "Student",
    region: "Fergana",
    joined: "Feb 2026",
    status: "active",
  },
];

export const mentorApplications = [
  {
    name: "Sanjar Alimov",
    initials: "SA",
    profession: "Product Designer",
    region: "Tashkent",
    skills: ["Design", "Public Speaking"],
    experience: "8 years",
    applied: "2 days ago",
  },
  {
    name: "Elena Kim",
    initials: "EK",
    profession: "Marketing Director",
    region: "Almaty",
    skills: ["Marketing", "Entrepreneurship"],
    experience: "12 years",
    applied: "4 days ago",
  },
  {
    name: "Farhod Tashkentov",
    initials: "FT",
    profession: "Data Scientist",
    region: "Samarkand",
    skills: ["AI", "Programming"],
    experience: "6 years",
    applied: "1 week ago",
  },
];

export const contentReports = [
  {
    id: "r1",
    content: "Post: \u201cBuy followers for your club account...\u201d",
    author: "spam_account_23",
    reason: "Spam",
    reports: 12,
    time: "1h ago",
  },
  {
    id: "r2",
    content: "Comment on \u201cFerganaHack 2026\u201d",
    author: "user_8841",
    reason: "Harassment",
    reports: 5,
    time: "6h ago",
  },
  {
    id: "r3",
    content: "Post: \u201cEasy money working from home...\u201d",
    author: "quick_cash_uz",
    reason: "Scam",
    reports: 9,
    time: "1d ago",
  },
];

export const adminMonthly = [
  { month: "Feb", users: 420, sessions: 180 },
  { month: "Mar", users: 780, sessions: 340 },
  { month: "Apr", users: 1250, sessions: 560 },
  { month: "May", users: 1900, sessions: 820 },
  { month: "Jun", users: 2600, sessions: 1150 },
  { month: "Jul", users: 3100, sessions: 1400 },
];

export function getMentor(id: string) {
  return mentors.find((m) => m.id === id);
}

export function getPlaybook(id: string) {
  return playbooks.find((p) => p.id === id);
}
