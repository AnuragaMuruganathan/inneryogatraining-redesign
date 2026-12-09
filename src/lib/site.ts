export const CONTACT = {
  phone: "+62 819 3966 4470",
  phoneHref: "tel:+6281939664470",
  email: "join@inneryogatraining.com",
  emailHref: "mailto:join@inneryogatraining.com",
  whatsapp: "https://wa.me/6281939664470",
  call: "https://calendly.com/inneryogatraining/20min",
  address: "Azadi Retreat, Ubud, Bali",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Trainings", href: "/trainings/200-hour-yoga-teacher-training-bali", children: true },
  { label: "Dates & pricing", href: "/dates-pricing" },
  { label: "Accommodation", href: "/accommodation" },
  { label: "Contact", href: "/contact" },
] as const;

export type Room = { name: string; price: string; note: string; popular?: boolean };
export type Phase = { title: string; label: string; text: string };
export type Module = { title: string; text: string };
export type Teacher = { name: string; role: string; img: string };

export type Training = {
  slug: string;
  short: string;
  menu: string;
  title: string;
  titleSecond: string;
  tagline: string;
  intro: string;
  hero: string;
  heroPos?: string;
  gallery: [string, string];
  facts: { k: string; v: string }[];
  from: string;
  days: string;
  level: string;
  cardImg: string;
  cardText: string;
  suits: { title: string; text: string }[];
  phases: Phase[];
  modules: Module[];
  team: Teacher[];
  day: [string, string][];
  outcomes: string[];
  quote: { text: string; by: string };
  rooms: Room[];
  dates: [string, string][];
  datesNote: string;
  outcomeImg: string;
  curriculumImg: string;
};

const jose: Teacher = { name: "José Luis Jiménez", role: "Vinyasa and anatomy, E-RYT500", img: "jose" };
const wine: Teacher = { name: "Winé Pramiyanti", role: "Yin Yoga", img: "wine" };
const ravinjay: Teacher = { name: "Dr. Ravinjay Kuckreja", role: "Yoga philosophy and Ayurveda", img: "ravinjay" };
const marc: Teacher = { name: "Dr. Marc Senator", role: "Traditional Chinese Medicine", img: "marc" };
const georgina: Teacher = { name: "Georgina Watson", role: "Founder, Sadhana and personal development", img: "georgina" };

export const TEACHERS = [jose, wine, ravinjay, marc];

const monthly200: [string, string][] = [
  ["5 Jan", "25 Jan"], ["5 Feb", "25 Feb"], ["5 Mar", "25 Mar"], ["2 Apr", "22 Apr"],
  ["1 May", "21 May"], ["4 Jun", "24 Jun"], ["2 Jul", "22 Jul"], ["6 Aug", "26 Aug"],
  ["3 Sep", "23 Sep"], ["1 Oct", "21 Oct"], ["5 Nov", "25 Nov"],
];
const monthly100: [string, string][] = [
  ["5 Jan", "19 Jan"], ["5 Feb", "19 Feb"], ["5 Mar", "19 Mar"], ["2 Apr", "16 Apr"],
  ["1 May", "15 May"], ["4 Jun", "18 Jun"], ["2 Jul", "16 Jul"], ["6 Aug", "20 Aug"],
  ["3 Sep", "17 Sep"], ["1 Oct", "15 Oct"], ["5 Nov", "19 Nov"],
];

export const TRAININGS: Training[] = [
  {
    slug: "200-hour-yoga-teacher-training-bali",
    short: "200 Hour",
    menu: "200 Hour Yoga Teacher Training",
    title: "200 Hour Vinyasa and Yin Yoga",
    titleSecond: "Teacher Training in Bali",
    tagline: "Where most people begin.",
    intro:
      "A 21-day residential Yoga Alliance RYT 200 course. Certify in both Vinyasa and Yin, learn from five specialist teachers, in a group of no more than 18.",
    hero: "banner-200",
    heroPos: "50% 40%",
    gallery: ["teaching-circle", "beyond-mat"],
    facts: [
      { k: "Certification", v: "Yoga Alliance RYT 200" },
      { k: "Duration", v: "21 days" },
      { k: "Group size", v: "Max 18 students" },
      { k: "Next start", v: "5 January 2027" },
    ],
    from: "$2,750",
    days: "21 days",
    level: "All levels",
    cardImg: "beyond-mat",
    cardText: "Ready to teach, or ready for something to change. Dual certification in Vinyasa and Yin.",
    suits: [
      { title: "New teachers", text: "A complete foundation to teach a confident Vinyasa and Yin class." },
      { title: "Committed practitioners", text: "Go deeper into the why behind your practice, with or without teaching." },
      { title: "People ready for change", text: "About a third of students come for personal transformation." },
    ],
    phases: [
      { label: "Week 1", title: "You are finally here", text: "New material, a new home and a group that already feels like friends. Learning becomes embodied faster than you expect." },
      { label: "Week 2", title: "The transformation week", text: "The training starts working on you beyond the classroom. Your teachers support you through the harder moments." },
      { label: "Week 3", title: "Everything comes together", text: "Modules connect, you teach more, give feedback, and feel what it is like to actually teach yoga." },
    ],
    modules: [
      { title: "Vinyasa Yoga", text: "Build intelligent sequences for different levels and bodies." },
      { title: "Yin Yoga", text: "All 26 foundational Yin postures, adapted to every body." },
      { title: "Applied anatomy", text: "Practical anatomy that makes you a safer, more observant teacher." },
      { title: "Meditation & pranayama", text: "A steady personal practice you can share with clarity." },
      { title: "Chinese medicine", text: "Sequence and theme classes by meridians, emotions and organs." },
      { title: "Philosophy & Ayurveda", text: "The why behind the practice, made relevant to modern life." },
      { title: "Teaching & voice", text: "Teach from early on and find your own voice with direct feedback." },
      { title: "Business of yoga", text: "Studios, retreats and online: leave with a plan, not just a certificate." },
    ],
    team: [jose, wine, ravinjay, marc],
    day: [
      ["06:30", "Meditation and pranayama"],
      ["07:00", "Morning asana practice"],
      ["08:30", "Breakfast"],
      ["09:30", "Asana clinic and teaching practice"],
      ["11:30", "Philosophy and anatomy"],
      ["13:00", "Lunch"],
      ["14:00", "Anatomy, philosophy or TCM"],
      ["16:00", "Yin Yoga clinic"],
      ["17:30", "Yin Yoga practice"],
      ["19:00", "Dinner"],
    ],
    outcomes: [
      "Teach a complete 60-minute Vinyasa class with confidence",
      "Teach a complete 60-minute Yin class",
      "Blend both styles into one class that flows",
      "Teach all 26 Yin postures with functional anatomy",
      "Apply TCM meridian theory to sequencing and theming",
      "Guide pranayama and meditation safely",
      "Teach in your own authentic voice",
      "Plan a conscious teaching career",
    ],
    quote: { text: "I learned so much about myself in those three weeks, it felt as if years went by.", by: "Marek Sitarski, 200 Hour graduate" },
    rooms: [
      { name: "Triple share", price: "$2,750", note: "3 people sharing" },
      { name: "Twin share", price: "$3,250", note: "2 people sharing", popular: true },
      { name: "Private room", price: "$3,750", note: "Solo occupancy" },
    ],
    dates: monthly200,
    datesNote: "Groups are capped at 18 students, never larger.",
    outcomeImg: "find-purpose",
    curriculumImg: "curriculum",
  },
  {
    slug: "100-hour-yin-yoga-teacher-training-bali",
    short: "100 Hour Yin",
    menu: "100 Hour Yin Yoga Teacher Training",
    title: "100 Hour Yin Yoga",
    titleSecond: "Teacher Training in Bali",
    tagline: "Go deeper into stillness.",
    intro:
      "A 15-day residential Yoga Alliance YACEP course covering Yin methodology, fascia and Traditional Chinese Medicine meridians.",
    hero: "yin-hero",
    heroPos: "50% 55%",
    gallery: ["yin-bolster", "yin-group"],
    facts: [
      { k: "Certification", v: "Yoga Alliance YACEP, 100 hours" },
      { k: "Duration", v: "15 days" },
      { k: "Group size", v: "Max 18 across both cohorts" },
      { k: "Next start", v: "5 January 2027" },
    ],
    from: "$1,625",
    days: "15 days",
    level: "Teachers and practitioners",
    cardImg: "yin-legs",
    cardText: "For teachers and practitioners ready to specialise in Yin, or anyone who needs to slow down.",
    suits: [
      { title: "Certified teachers", text: "100 Continuing Education hours and a genuine Yin specialisation." },
      { title: "Dedicated Yin practitioners", text: "Understand fascia, meridians and the nervous system in a long hold." },
      { title: "People who need to slow down", text: "Stillness with real structure, and tools that stay with you." },
    ],
    phases: [
      { label: "Week 1", title: "Foundations", text: "Anatomy and Paul Grilley’s 14/10/7 model: see bodies clearly and teach from what you observe." },
      { label: "Week 2", title: "Energy, theory and teaching", text: "The 12 meridians, Five Element Theory, myofascial release and teaching practice." },
      { label: "Throughout", title: "Shared with the 200 Hour", text: "You train inside the 200 Hour cohort, sharing practice, meals and study, and finish on day 15." },
    ],
    modules: [
      { title: "Yin methodology", text: "Sequence, theme and teach a complete Yin class." },
      { title: "Functional anatomy", text: "Grilley’s 14/10/7 model to read bodies and teach functionally." },
      { title: "Fascia science", text: "How fascia stores emotional and physical patterns." },
      { title: "Meridians & Five Elements", text: "TCM theory applied to sequencing and theming." },
      { title: "Myofascial release", text: "Workshops that build on the fascia science." },
      { title: "Holding stillness", text: "Verbal precision that keeps students in the hold." },
      { title: "Hands-on adjustments", text: "Offered with sensitivity and awareness." },
      { title: "Voice activation", text: "Develop your own authentic teaching voice." },
    ],
    team: [wine, marc, jose],
    day: [
      ["06:30", "Morning Vinyasa practice"],
      ["08:00", "Breakfast"],
      ["09:00", "Yin Yoga and anatomy"],
      ["11:00", "TCM, workshop or teaching practice"],
      ["13:00", "Lunch and rest"],
      ["14:30", "Fascia and myofascial release"],
      ["16:30", "Teaching practice and sequencing"],
      ["18:00", "Evening Yin practice"],
    ],
    outcomes: [
      "Teach a complete 60-minute Yin class with confidence",
      "Read bodies with Grilley’s 14/10/7 model",
      "Understand fascia and the patterns it holds",
      "Sequence with meridians and Five Element Theory",
      "Guide long holds with verbal precision",
      "Offer sensitive hands-on adjustments",
    ],
    quote: { text: "This was so much more than yoga training. It was an emotional and transforming experience.", by: "Nat Giles, 100 Hour Yin graduate" },
    rooms: [
      { name: "Triple share", price: "$1,625", note: "3 people sharing" },
      { name: "Twin share", price: "$1,875", note: "2 people sharing", popular: true },
      { name: "Private room", price: "$2,125", note: "Solo occupancy" },
    ],
    dates: monthly100,
    datesNote: "Runs alongside the 200 Hour cohort: you share the first 15 days.",
    outcomeImg: "yin-legs",
    curriculumImg: "yin-butterfly",
  },
  {
    slug: "300-hour-yoga-teacher-training-bali",
    short: "300 Hour",
    menu: "300 Hour Advanced Yoga Teacher Training",
    title: "300 Hour Advanced",
    titleSecond: "Yoga Teacher Training in Bali",
    tagline: "For teachers who sense there is more.",
    intro:
      "A 30-day advanced residential course for certified teachers, built on Sadhana, advanced sequencing, adjusting and mentoring on a live 200 Hour cohort.",
    hero: "adv-hero",
    heroPos: "50% 50%",
    gallery: ["adv-laugh", "adv-assist"],
    facts: [
      { k: "Certification", v: "300 Hour, register as RYT 500" },
      { k: "Duration", v: "30 days" },
      { k: "Runs", v: "Once a year" },
      { k: "Next start", v: "1 November 2027" },
    ],
    from: "$3,950",
    days: "30 days",
    level: "Experienced teachers",
    cardImg: "adv-adjust",
    cardText: "For teachers with a 200 Hour who want more depth in what they teach and who they are becoming.",
    suits: [
      { title: "Active teachers", text: "Certified and teaching, ready to go deeper technically and personally." },
      { title: "A year or more of teaching", text: "The mentoring role assumes real classroom experience." },
      { title: "Any 200 Hour school", text: "Open to every Yoga Alliance 200 Hour graduate, any style." },
    ],
    phases: [
      { label: "Week 1", title: "Developing your own Sadhana", text: "Meditation, self-inquiry, sacred texts, life coaching with Georgina, karma yoga and a temple visit." },
      { label: "Weeks 2 – 4", title: "Teaching and mentoring", text: "Advanced study alongside structured feedback and a peer-reviewed class for the incoming 200 Hour group." },
      { label: "Graduation", title: "Path to RYT 500", text: "With your 200 Hour, register with Yoga Alliance as RYT 500, with a business plan in hand." },
    ],
    modules: [
      { title: "Sequencing & theming", text: "Classes with a clear arc and a purpose students feel." },
      { title: "The art of adjusting", text: "Read bodies in real time, and know when not to intervene." },
      { title: "Fascia & anatomy", text: "Connective tissue and the biomechanics of complex postures." },
      { title: "Chinese medicine", text: "Meridians and Five Elements, led by a TCM doctor." },
      { title: "Somatic Yin", text: "Trauma-informed Yin through Grilley and TCM lenses." },
      { title: "Philosophy & Ayurveda", text: "The Gita and Upanishads, read through your own Sadhana." },
      { title: "Life coaching", text: "Work through the doubts that hold your teaching back." },
      { title: "Business module", text: "Pricing, positioning, workshops and retreats." },
    ],
    team: [georgina, ravinjay, jose],
    day: [
      ["06:30", "Meditation and pranayama"],
      ["07:00", "Advanced asana practice"],
      ["08:30", "Breakfast"],
      ["09:30", "Philosophy or functional anatomy"],
      ["11:30", "Sequencing and methodology workshop"],
      ["13:00", "Lunch and rest"],
      ["14:30", "Mindfulness, coaching and self-inquiry"],
      ["16:30", "Yin, restorative or specialised workshop"],
      ["18:00", "Evening practice, sound healing or kirtan"],
    ],
    outcomes: [
      "A personal Sadhana that is genuinely yours",
      "Advanced sequencing, adjusting and fascia anatomy",
      "Trauma-informed, somatic Yin teaching",
      "Real mentoring experience on a live training",
      "Clarity on your niche and a business plan",
      "Eligibility to register as RYT 500",
    ],
    quote: { text: "Imposter syndrome is common even among experienced teachers. Working through it is part of what makes you a better one.", by: "Georgina Watson, founder" },
    rooms: [
      { name: "Triple share", price: "$3,950", note: "3 people sharing" },
      { name: "Double share", price: "$4,250", note: "2 people sharing", popular: true },
      { name: "Private room", price: "$4,550", note: "Solo occupancy" },
    ],
    dates: [["1 Nov", "30 Nov"]],
    datesNote: "Runs once a year, by design. Inner Yoga 200 Hour graduates receive 10% off.",
    outcomeImg: "adv-backbend",
    curriculumImg: "teaching-circle",
  },
];

export const getTraining = (slug: string) => TRAININGS.find((t) => t.slug === slug);

export const FAQ = [
  {
    q: "Do I need to be an experienced yogi to join?",
    a: "No. The 200 Hour and 100 Hour Yin accept all levels. A few months of consistent practice is enough.",
  },
  {
    q: "Is it right for people who don’t want to teach?",
    a: "Yes. About a third of our students join for personal transformation, not to teach.",
  },
  {
    q: "What makes Inner Yoga different from other schools in Bali?",
    a: "Specialist teachers per subject, groups capped at 18, and a curriculum that brings Traditional Chinese Medicine and Ayurveda alongside Vinyasa and Yin.",
  },
  {
    q: "What does the fee include?",
    a: "Accommodation at Azadi Retreat, three plant-based meals a day, airport pickup, props, study materials and one to two pre-training nights.",
  },
  {
    q: "How do I choose between the three trainings?",
    a: "New to teacher training: the 200 Hour. Already certified and drawn to Yin: the 100 Hour Yin. Teaching for a year or more: the 300 Hour.",
  },
  {
    q: "Can I secure a place with a deposit?",
    a: "Yes. A $500 deposit reserves your place and room type and comes off your total. The balance is due 30 days before you start.",
  },
  {
    q: "Is there support after graduation?",
    a: "Every graduate joins a private alumni community with ongoing access to the teaching team.",
  },
];

export const INCLUDED = [
  { icon: "home", title: "Accommodation", text: "For the full training" },
  { icon: "leaf", title: "Three meals daily", text: "Plant-based, fresh" },
  { icon: "book", title: "Props & materials", text: "All provided" },
  { icon: "award", title: "Certification", text: "Yoga Alliance fees" },
  { icon: "plane", title: "Airport pickup", text: "On arrival day" },
  { icon: "moon", title: "Pre-training nights", text: "One to two nights" },
  { icon: "waves", title: "Pool & spa access", text: "Year-round" },
  { icon: "sparkles", title: "Housekeeping", text: "Daily" },
] as const;
