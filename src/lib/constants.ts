export const SITE_CONFIG = {
  name: "NexOre Global Trading",
  logo: "/nexore-logo.png",
  logoWidth: 4543,
  logoHeight: 2073,
  tagline: "Powering Global Industries Through Strategic Mineral Solutions",
  description:
    "NexOre Global Trading is a premier international mineral trading company headquartered in London, specializing in rare earth minerals, industrial materials, and strategic procurement for global industries.",
  url: "https://nexore.co.uk",
  email: "contact@nexore.co.uk",
  address: {
    line1: "42 Kingsway",
    line2: "Holborn",
    city: "London WC2B 6EX",
    country: "United Kingdom",
    full: "42 Kingsway, Holborn, London WC2B 6EX, United Kingdom",
  },
  registrationNo: "08473192",
  cin: "U4765KL1943ANP1070",
  social: {
    linkedin: "https://linkedin.com/company/nexore-global",
    twitter: "https://twitter.com/nexoreglobal",
    facebook: "https://facebook.com/nexoreglobal",
    instagram: "https://instagram.com/nexoreglobal",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Indian Team", href: "/indian-team" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Log In", href: "/login" },
];

/** Home page three-block section content (Services / Projects / Clients). */
export const HOME_INFO_BLOCKS = [
  {
    title: "SERVICES",
    description:
      "We provide a comprehensive range of services related to rare earth minerals and associated products — including extraction support, processing coordination, refining partnerships, and the supply of strategic materials for medical, industrial, and research applications worldwide.",
    href: "/services",
  },
  {
    title: "PROJECTS",
    description:
      "We have worked on projects focused on value addition and the production of high-purity rare earth oxides and compounds for diverse industrial applications — from monazite processing facilities to international trade partnerships and global logistics networks.",
    href: "/projects",
  },
  {
    title: "CLIENTS",
    description:
      "We work with a wide range of clients globally — industries involved in electronics, renewable energy, defense, and manufacturing sectors who require rare earth minerals and associated products, alongside research institutions and government agencies worldwide.",
    href: "#our-clients",
  },
];

export const CEO_QUOTE = {
  quote:
    "The greatest asset of any organization is its people. Nurture their potential, empower them to excel, and watch your company soar.",
  name: "Sebastian Blackwood",
  role: "Founder & CEO",
};

export const ABOUT_INTRO =
  "NexOre Global Trading is a privately owned company working with multiple international companies, research institutions and government agencies worldwide for various projects related to rare earth minerals, isotopes, and value-added products. We specialize in the extraction, processing, and refining of rare earth minerals, providing a crucial supply of these strategic resources for domestic and international markets. NexOre plays a vital role in supporting industries such as electronics, renewable energy, defense, and more — with expertise and a commitment to sustainable practices.";

export const STATS = [
  { label: "Countries Served", value: 45, suffix: "+" },
  { label: "Projects Completed", value: 120, suffix: "+" },
  { label: "Industry Partners", value: 85, suffix: "+" },
  { label: "Years Experience", value: 18, suffix: "+" },
];

export interface Service {
  id: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  accent: "blue" | "gold";
}

export const SERVICES: Service[] = [
  {
    id: "operational-consulting",
    title: "OPERATIONAL CONSULTING",
    duration: "1 hr",
    description:
      "Driving efficiency, optimizing processes, and delivering measurable operational excellence.",
    image: "/OPERATIONAL CONSULTING.jpeg",
    accent: "blue",
  },
  {
    id: "scanning",
    title: "SCANNING",
    duration: "1 hr",
    description:
      "Advanced scanning and analysis for accurate mineral identification and quality assurance.",
    image: "/scanning.jpg?v=3",
    accent: "blue",
  },
  {
    id: "site-visit-testing-kit",
    title: "SITE VISIT WITH COMPLETE TESTING KIT",
    duration: "2 hr",
    description:
      "On-site assessment and analysis using advanced equipment for accurate results.",
    image: "/SITE VISIT WITH COMPLETE TESTING KIT.jpeg",
    accent: "gold",
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  year: string;
  missionCode?: string;
  missionCodeLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "deep-space-exploration",
    title: "DEEP SPACE EXPLORATION MISSION",
    missionCode: "DSX-1108",
    missionCodeLabel: "Mission Code",
    category: "aerospace",
    location: "Deep Space",
    description:
      "The DSX-1108 mission is focused on expanding deep-space exploration through advanced satellite technology. Engineered for long-duration operations, the spacecraft supports scientific research, navigation, and communication beyond Earth's orbit. The mission demonstrates innovation in autonomous spacecraft systems while contributing to future lunar and interplanetary exploration initiatives.",
    image: "/DEEP SPACE EXPLORATION MISSION.jpeg",
    year: "2025",
  },
  {
    id: "advanced-nuclear-battery",
    title: "ADVANCED NUCLEAR BATTERY",
    missionCode: "ANB-9001",
    missionCodeLabel: "P-C",
    category: "energy",
    location: "Global",
    description:
      "The ANB-9001 project is focused on developing compact nuclear battery technology designed to deliver reliable, long-lasting power for mission-critical applications. Engineered for extreme environments, the system provides continuous energy with minimal maintenance, making it ideal for space missions, remote monitoring stations, defense systems, and industrial infrastructure. Its advanced design emphasizes safety, efficiency, and operational reliability while supporting the next generation of aerospace and clean energy technologies.",
    image: "/ADVANCED NUCLEAR BATTERY.jpeg",
    year: "2025",
  },
  {
    id: "rare-earth-refinery",
    title: "Rare Earth Refinery",
    category: "refinery",
    location: "Mumbai, India",
    description:
      "Advanced refinery for separation and purification of rare earth elements with 99.9% purity standards.",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200&q=80",
    year: "2022",
  },
  {
    id: "global-logistics",
    title: "Global Logistics Network",
    category: "logistics",
    location: "Multi-Regional",
    description:
      "Integrated logistics hub connecting mining operations to international ports and distribution centers.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
    year: "2024",
  },
  {
    id: "lithium-extraction",
    title: "Lithium Extraction Project",
    category: "mining",
    location: "Western Australia",
    description:
      "Sustainable lithium extraction and processing for battery manufacturing supply chains.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
    year: "2024",
  },
];

export const INDUSTRIES = [
  {
    title: "Energy",
    description: "Powering the energy transition with critical minerals for solar, wind, and nuclear sectors.",
    icon: "Zap",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
  },
  {
    title: "Defense",
    description: "Strategic mineral supply for defense applications and national security programs.",
    icon: "Shield",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
  },
  {
    title: "Electronics",
    description: "Essential rare earth elements for semiconductors, displays, and consumer electronics.",
    icon: "Cpu",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  },
  {
    title: "Renewables",
    description: "Supporting clean energy with minerals for batteries, magnets, and green technology.",
    icon: "Leaf",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80",
  },
  {
    title: "Manufacturing",
    description: "Industrial minerals and alloys for advanced manufacturing and production lines.",
    icon: "Cog",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5a15815?w=600&q=80",
  },
  {
    title: "Healthcare",
    description: "Medical isotopes and specialized minerals for diagnostic and therapeutic applications.",
    icon: "HeartPulse",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
];

export const WHY_CHOOSE_US = [
  {
    year: "2006",
    title: "Global Network",
    description: "Established presence across 45+ countries with strategic partnerships worldwide.",
  },
  {
    year: "2010",
    title: "Reliable Supply",
    description: "Consistent, quality-assured mineral supply with full chain-of-custody documentation.",
  },
  {
    year: "2015",
    title: "Innovation",
    description: "Pioneering processing technologies and sustainable extraction methodologies.",
  },
  {
    year: "2018",
    title: "Quality",
    description: "ISO-certified operations with rigorous testing and quality control at every stage.",
  },
  {
    year: "2024",
    title: "Sustainability",
    description: "Commitment to ethical sourcing, environmental stewardship, and community development.",
  },
];

export const INDIAN_TEAM_MEMBERS = [
  {
    id: "sharath-sv",
    name: "SHARATH S V",
    role: "Financial Head",
    responsibilities: [
      "Lead financial planning, budgeting and forecasting.",
      "Manage accounting, taxation, payroll and compliance.",
      "Monitor cash flow and profitability.",
      "Prepare MIS and financial reports.",
      "Develop financial strategies.",
      "Coordinate with auditors and banks.",
      "Ensure statutory compliance.",
      "Manage financial risks.",
      "Support strategic decisions.",
    ],
  },
  {
    id: "binoy",
    name: "BINOY",
    role: "Operations Head",
    responsibilities: [
      "Oversee day-to-day operations.",
      "Improve productivity.",
      "Execute projects.",
      "Monitor operational performance.",
      "Coordinate teams.",
      "Develop SOPs.",
      "Optimize resources.",
      "Ensure regulatory compliance.",
      "Report KPIs.",
    ],
  },
  {
    id: "vinay",
    name: "VINAY",
    role: "Metallurgist",
    responsibilities: [
      "Analyze metals and alloys.",
      "Optimize processing.",
      "Material testing.",
      "Quality inspections.",
      "Failure analysis.",
      "Technical support.",
      "Research and development.",
      "Documentation.",
      "Safety compliance.",
    ],
  },
  {
    id: "naveen",
    name: "NAVEEN",
    role: "Company Coordinator",
    responsibilities: [
      "Coordinate departments.",
      "Client communication.",
      "Administrative support.",
      "Schedule meetings.",
      "Maintain documentation.",
      "Track project timelines.",
      "Business development support.",
      "Assist management.",
      "Maintain confidentiality.",
    ],
  },
];

export const EXECUTIVE_LEADERSHIP = [
  {
    id: "sebastian-blackwood",
    name: "Sebastian Blackwood",
    role: "Founder & CEO",
    bio: "The Founder & CEO is a visionary leader who drives the company's strategic direction, innovation, and long-term growth. With strong leadership and business expertise, they oversee operations, inspire high-performing teams, and build lasting partnerships while ensuring the organization achieves its goals and delivers exceptional value to clients.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: "alistair-pembroke",
    name: "Alistair Pembroke",
    role: "Project Manager",
    bio: "The Project Manager is responsible for planning, coordinating, and delivering projects on time and within scope. Through effective communication, organization, and leadership, they manage cross-functional teams, monitor project progress, mitigate risks, and ensure successful execution that meets client expectations.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: "dominic-ravenscroft",
    name: "Dominic Ravenscroft",
    role: "VP Marketing",
    bio: "The VP of Marketing leads the company's marketing strategy, brand development, and customer engagement initiatives. By leveraging market insights and creative campaigns, they strengthen brand presence, generate business opportunities, and drive sustainable growth across domestic and international markets.",
    image: "https://images.unsplash.com/photo-1519081908953-1123e5779b8e?w=400&q=80",
  },
  {
    id: "genevieve-ashcombe",
    name: "Genevieve Ashcombe",
    role: "VP Accounts",
    bio: "The VP of Accounts is a skilled relationship-builder, fostering strong connections with clients and ensuring their satisfaction and loyalty. Through strategic insight and a proactive approach, they oversee account management, identify growth opportunities, and deliver exceptional client experiences while supporting long-term business success.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
];

/** @deprecated Use INDIAN_TEAM_MEMBERS for Indian team, EXECUTIVE_LEADERSHIP for global leadership. */
export const TEAM_MEMBERS = INDIAN_TEAM_MEMBERS.map((m) => ({
  ...m,
  bio: m.responsibilities.slice(0, 2).join(" "),
  image: "",
  linkedin: "",
}));

export const CLIENTS = [
  "Tata Steel",
  "Reliance Industries",
  "BHEL",
  "L&T",
  "Hindalco",
  "Vedanta",
  "JSW Steel",
  "Adani Group",
  "Siemens",
  "Bosch",
  "Samsung",
  "LG Electronics",
];

/** Featured client logos shown on the homepage Our Clients section. */
export const OUR_CLIENTS_LOGOS = [
  { id: "keno", name: "KENO" },
  { id: "blackrock", name: "BlackRock" },
  { id: "dmc", name: "DMC" },
  { id: "athos", name: "Athos" },
] as const;

export const CORE_VALUES = [
  {
    title: "Integrity",
    description: "Transparent business practices and ethical sourcing at every level of our operations.",
    icon: "Scale",
  },
  {
    title: "Excellence",
    description: "Uncompromising quality standards in every product, service, and partnership.",
    icon: "Award",
  },
  {
    title: "Innovation",
    description: "Continuous advancement in processing technologies and sustainable methodologies.",
    icon: "Rocket",
  },
  {
    title: "Partnership",
    description: "Building lasting relationships based on trust, reliability, and mutual growth.",
    icon: "Handshake",
  },
];

export const TIMELINE = [
  { year: "2006", title: "Foundation", description: "NexOre Global Trading established in London, United Kingdom." },
  { year: "2009", title: "First International Deal", description: "Signed first major export agreement with European partners." },
  { year: "2012", title: "Rare Earth Focus", description: "Expanded operations into rare earth mineral processing." },
  { year: "2015", title: "Global Expansion", description: "Opened offices in Singapore, Dubai, and Rotterdam." },
  { year: "2018", title: "Processing Plant", description: "Commissioned state-of-the-art monazite processing facility." },
  { year: "2021", title: "Sustainability Initiative", description: "Launched comprehensive ESG and sustainability program." },
  { year: "2024", title: "Industry Leader", description: "Recognized as a leading global mineral trading company." },
];

export const FAQ_ITEMS = [
  {
    question: "What types of minerals does NexOre Global Trading supply?",
    answer:
      "We supply a comprehensive range of minerals including rare earth elements, industrial minerals, precious metals, and strategic materials essential for electronics, defense, energy, and manufacturing industries.",
  },
  {
    question: "Which regions do you operate in?",
    answer:
      "We operate globally with established presence in India, Southeast Asia, Middle East, Europe, and Africa. Our network spans 45+ countries with strategic partnerships worldwide.",
  },
  {
    question: "How do you ensure quality and compliance?",
    answer:
      "All our operations are ISO-certified with rigorous testing protocols, full chain-of-custody documentation, and compliance with international trade regulations and environmental standards.",
  },
  {
    question: "Do you offer custom procurement solutions?",
    answer:
      "Yes, we provide tailored procurement solutions including long-term supply agreements, spot trading, project-specific sourcing, and integrated logistics management.",
  },
  {
    question: "What is your approach to sustainability?",
    answer:
      "We are committed to ethical sourcing, environmental stewardship, and community development. Our ESG program covers responsible mining practices, carbon reduction, and social impact initiatives.",
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "aerospace", label: "Aerospace" },
  { id: "energy", label: "Energy" },
  { id: "mining", label: "Mining" },
  { id: "refinery", label: "Refinery" },
  { id: "logistics", label: "Logistics" },
  { id: "trade", label: "International Trade" },
];
