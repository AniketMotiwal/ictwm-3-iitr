/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES HERE.
 *  Edit text, dates, names, fees, links in this one file —
 *  the components pick everything up automatically.
 * ─────────────────────────────────────────────────────────────
 */

export const conference = {
  shortName: "ICTWM 3.0",
  edition: "3rd International Conference",
  titleLine1: "Transforming Waste Management",
  titleLine2: "Circular Economy & Energy Sustainability",
  fullTitle:
    "International Conference on Transforming Waste Management: Circular Economy & Energy Sustainability – 3.0",
  tagline: "From Waste to Worth — Engineering a Circular, Net-Zero Future",
  dates: "8 – 10 March 2027",
  // Countdown target (IST). Format: YYYY-MM-DDTHH:mm:ss+05:30
  startDateISO: "2027-03-08T09:00:00+05:30",
  venue: "Indian Institute of Technology Roorkee",
  venueShort: "IIT Roorkee, Uttarakhand, India",
  mode: "Hybrid (In-person + Online)",
  email: "ictwm3@iitr.ac.in",
  phone: "+91 00000 00000",
  registerUrl: "#registration",
  submitUrl: "#important-dates",
  brochureUrl: "#",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Themes", href: "#themes" },
  { label: "Dates", href: "#important-dates" },
  { label: "Speakers", href: "#speakers" },
  { label: "Committee", href: "#committee" },
  { label: "Registration", href: "#registration" },
  { label: "Venue", href: "#venue" },
  { label: "Contact", href: "#contact" },
];

/** Hero slider — IIT Roorkee campus photos (Wikimedia Commons, CC licensed). */
export const heroSlides = [
  { src: "/images/slider/admin-block.jpg", caption: "Main Building, IIT Roorkee" },
  { src: "/images/slider/main-lawn.jpg", caption: "James Thomason Building & Lawns" },
  { src: "/images/slider/main-building.jpg", caption: "The Iconic Dome — Est. 1847" },
  { src: "/images/slider/sunrise.jpg", caption: "Sunrise over the Main Building" },
  { src: "/images/slider/central-library.jpg", caption: "Mahatma Gandhi Central Library" },
];

export const announcements = [
  "Call for Abstracts opens 1 December 2026",
  "Early-bird registration closes 10 February 2027",
  "Selected papers to be published in Scopus-indexed proceedings (to be confirmed)",
  "Best Paper & Best Poster awards in every track",
  "Industry Expo on Waste-to-Energy & Recycling Technologies",
];

export const aboutConference = {
  heading: "About the Conference",
  paragraphs: [
    "Building on the success of its first two editions, the 3rd International Conference on Transforming Waste Management: Circular Economy & Energy Sustainability brings together researchers, policymakers, industry leaders, urban local bodies and start-ups to reimagine waste as a resource.",
    "Over three days at IIT Roorkee, participants will explore technologies and policies that close material loops, recover energy from waste streams and accelerate the transition to a low-carbon, resource-efficient economy — in line with India's Swachh Bharat Mission, Mission LiFE and Net-Zero 2070 commitments.",
    "The programme features keynote addresses, plenary panels, technical sessions, poster presentations, an industry exhibition and hands-on workshops.",
  ],
  highlights: [
    "Keynotes by global experts",
    "Technical & poster sessions",
    "Industry–academia conclave",
    "Start-up & innovation showcase",
    "Pre-conference workshops",
    "Campus & site visits",
  ],
};

export const aboutIITR = {
  heading: "About IIT Roorkee",
  image: "/images/campus/thomason.jpg",
  paragraphs: [
    "The Indian Institute of Technology Roorkee is among the oldest technical institutions in Asia. Founded in 1847 as the Roorkee College to train engineers for the Ganga Canal project, it was renamed Thomason College of Civil Engineering in 1854, became the University of Roorkee in 1949 and was converted into India's seventh IIT in 2001.",
    "Spread over a green 365-acre campus on the banks of the Upper Ganga Canal, the Institute has over 20 academic departments and several centres of excellence, and is consistently ranked among India's top engineering institutions in NIRF.",
    "IIT Roorkee has a long legacy of research in environmental engineering, water resources, hydrology and renewable energy — making it a natural home for a conference on sustainable waste management.",
  ],
  stats: [
    { value: "1847", label: "Year of Establishment" },
    { value: "175+", label: "Years of Legacy" },
    { value: "20+", label: "Academic Departments" },
    { value: "Top 10", label: "NIRF Engineering" },
  ],
};

export const themesIntro =
  "The conference will be organised around the following themes. Contributions are invited under, but not limited to, these areas.";

export type Theme = {
  icon: string;
  title: string;
  description: string;
  subThemes?: { title: string; text: string }[];
};

export const themes: Theme[] = [
  {
    icon: "Scale",
    title: "Social Equity in Sustainable Practices",
    description:
      "Promoting inclusive waste management strategies to reduce environmental disparities and empower marginalised communities.",
  },
  {
    icon: "Recycle",
    title: "Circular Economy and Social Resilience",
    description:
      "Exploring how circular economy principles can foster local economic opportunities and strengthen community resilience.",
  },
  {
    icon: "Smartphone",
    title: "Community Engagement in Technological Innovations",
    description:
      "Showcasing how technology can engage communities in sustainable waste management practices and empower citizen participation.",
  },
  {
    icon: "MessagesSquare",
    title: "Knowledge Exchange for Social Impact",
    description:
      "Facilitating interdisciplinary dialogue on the social implications of waste management innovations and policies.",
  },
  {
    icon: "Landmark",
    title: "Policy Development for Social Responsibility",
    description:
      "Developing policies that prioritise community health, equity and well-being in waste management strategies.",
  },
  {
    icon: "Handshake",
    title: "Enhancing Collaborative Partnerships",
    description:
      "Promoting partnerships that empower communities to participate in, and benefit from, sustainable waste management initiatives.",
  },
  {
    icon: "BrainCircuit",
    title: "Industry 4.0 & Beyond – Industrial AI and Intelligent Decision-Making for Circular Manufacturing",
    description:
      "The next big transformation in manufacturing may lie not in visible machinery but in the intelligence behind every decision. This theme examines how artificial intelligence and data-driven tools can reduce waste at its source and make industrial operations more circular.",
    subThemes: [
      {
        title: "AI-driven production planning",
        text: "Planning and scheduling production to minimise scrap, rework, overproduction and energy use.",
      },
      {
        title: "Intelligent resource and energy use",
        text: "Optimising the use of raw materials, water and energy, and recovering by-products and waste heat across industrial processes.",
      },
      {
        title: "Anticipating disruptions",
        text: "Predictive maintenance, supply-chain risk forecasting and early warning systems that prevent losses and material wastage.",
      },
      {
        title: "Smart waste systems",
        text: "AI and computer vision for waste sorting and segregation, digital tracking of material flows, and optimisation of collection and waste-to-energy plants.",
      },
      {
        title: "From adopter to developer",
        text: "Building indigenous, India-developed industrial AI solutions with global relevance, and the skills, data infrastructure and policy support they require.",
      },
      {
        title: "Industry–academia partnerships",
        text: "Deeper collaboration between technology developers, start-ups and industry, focused on solving real-world operational problems.",
      },
      {
        title: "Responsible and inclusive AI",
        text: "The social side of industrial AI – workforce reskilling, impact on informal waste workers, data governance and equitable access for MSMEs.",
      },
      {
        title: "Precision manufacturing",
        text: "Advanced and precision manufacturing processes, sustainable machining and additive manufacturing, and resource-efficient production systems that cut material waste.",
      },
    ],
  },
  {
    icon: "RefreshCw",
    title: "Advancing Circular Economy Models",
    description:
      "Community-based and enterprise-level circular models – repair, reuse, sharing and resource recovery – that create local livelihoods and keep value within communities.",
  },
  {
    icon: "Coins",
    title: "Socio-economic Aspects of Energy",
    description:
      "Energy access, affordability and energy poverty; how clean and waste-derived energy affects household incomes, health and the quality of life of different social groups.",
  },
  {
    icon: "Wind",
    title: "Sustainable Energy & Just Green Transitions",
    description:
      "Ensuring that the shift to clean energy and green industries is fair – protecting workers, informal sector livelihoods and communities dependent on traditional sectors.",
  },
  {
    icon: "Users",
    title: "Women in STEM, Inclusion & Diversity for Sustainability and Economy",
    description:
      "The role of women as scientists, engineers, entrepreneurs and community leaders in waste management and clean energy; removing barriers to their participation; and the economic value of diverse and inclusive teams.",
  },
  {
    icon: "CloudLightning",
    title: "Climate Resilience & Disaster Risk Reduction",
    description:
      "Waste and debris management in disasters, resilient urban and rural infrastructure, and community preparedness for climate-related risks.",
  },
  {
    icon: "Lightbulb",
    title: "Innovations for Social and Environmental Responsibility",
    description:
      "Corporate social responsibility, social enterprises and grassroots innovations that deliver both environmental and social benefits.",
  },
  {
    icon: "Tractor",
    title: "Emerging Technologies for Rural and Regional Development",
    description:
      "Low-cost, decentralised solutions such as biogas, compost and small-scale waste-to-energy for villages, small towns and regional economies.",
  },
  {
    icon: "GraduationCap",
    title: "Education, Skilling & Future Workforce Development",
    description:
      "Green skills, vocational training and curriculum development to prepare students, workers and waste pickers for jobs in the circular and clean-energy economy.",
  },
  {
    icon: "PiggyBank",
    title: "Policy, Finance & Sustainable Innovation Ecosystems",
    description:
      "Funding models, green finance, incentives and incubation support that help sustainable innovations reach and benefit society at scale.",
  },
  {
    icon: "Microscope",
    title: "Waste Characterisation, Segregation, Management Technologies & Policy",
    description:
      "Characterisation of municipal, industrial, agricultural, biomedical and electronic waste streams; source segregation, collection and processing technologies; and the regulatory and policy frameworks that govern them.",
  },
  {
    icon: "FlaskConical",
    title: "Biochemical & Thermochemical Conversion and Green Hydrogen",
    description:
      "Anaerobic digestion, fermentation, composting, gasification, pyrolysis and related routes for converting waste and biomass into energy, fuels and chemicals, including the generation of green hydrogen.",
  },
  {
    icon: "Zap",
    title: "Clean Energy Technologies, Energy Auditing & Waste Heat Recovery",
    description:
      "Renewable and clean energy technologies, energy audits and efficiency improvement, and the recovery and reuse of waste heat in industrial and municipal systems.",
  },
  {
    icon: "Factory",
    title: "Carbon Capture & Environmental Protection",
    description:
      "Carbon capture, utilisation and storage, emission control, pollution mitigation and remediation, and life-cycle approaches to protecting air, water and soil.",
  },
  {
    icon: "Rocket",
    title: "Technology Deployment",
    description:
      "Moving waste management and clean energy technologies from laboratory to field through pilots, demonstration and scale-up. Covers commercialisation, industry and municipal partnerships, financing, and long-term operation and maintenance.",
  },
];

export const objectives = [
  "Provide a global platform to share cutting-edge research in waste management and resource recovery.",
  "Promote circular-economy business models and policy frameworks for developing economies.",
  "Showcase scalable waste-to-energy and clean-energy technologies.",
  "Strengthen industry–academia–government collaboration for sustainable cities.",
  "Encourage young researchers and start-ups working on green innovation.",
];

export const whoShouldAttend = [
  "Researchers & Academicians",
  "PhD / PG / UG Students",
  "Industry Professionals",
  "Urban Local Bodies & Municipal Officers",
  "Policymakers & Regulators",
  "Start-ups & Entrepreneurs",
  "NGOs & Civil Society",
  "Environmental Consultants",
];

export const importantDates = [
  { date: "01 Dec 2026", event: "Call for Abstracts Opens" },
  { date: "31 Dec 2026", event: "Last Date for Abstract Submission" },
  { date: "15 Jan 2027", event: "Notification of Acceptance" },
  { date: "31 Jan 2027", event: "Full Paper Submission" },
  { date: "10 Feb 2027", event: "Early-Bird Registration Closes" },
  { date: "28 Feb 2027", event: "Final Registration Deadline" },
  { date: "08–10 Mar 2027", event: "Conference Days at IIT Roorkee", highlight: true },
];

export const speakers = [
  { name: "Prof. Speaker Name", role: "Professor, Environmental Engg.", org: "University, Country" },
  { name: "Dr. Speaker Name", role: "Director, Waste Research Centre", org: "Institute, Country" },
  { name: "Prof. Speaker Name", role: "Chair, Circular Economy Lab", org: "University, Country" },
  { name: "Mr. Speaker Name", role: "CEO, Green Energy Pvt. Ltd.", org: "Industry, India" },
  { name: "Dr. Speaker Name", role: "Scientist, Ministry / Agency", org: "Government of India" },
  { name: "Prof. Speaker Name", role: "Dean, Sustainability", org: "University, Country" },
  { name: "Dr. Speaker Name", role: "Senior Advisor, UNEP", org: "International Org." },
  { name: "Prof. Speaker Name", role: "Professor, Chemical Engg.", org: "IIT Roorkee, India" },
];

export const committee = {
  patrons: [
    { name: "Prof. Name Surname", role: "Chief Patron", org: "Director, IIT Roorkee" },
    { name: "Prof. Name Surname", role: "Patron", org: "Deputy Director, IIT Roorkee" },
  ],
  chairs: [
    { name: "Prof. Name Surname", role: "Conference Chair", org: "Department, IIT Roorkee" },
    { name: "Prof. Name Surname", role: "Co-Chair", org: "Department, IIT Roorkee" },
    { name: "Dr. Name Surname", role: "Organising Secretary", org: "Department, IIT Roorkee" },
    { name: "Dr. Name Surname", role: "Joint Secretary", org: "Department, IIT Roorkee" },
  ],
  advisory: [
    "Prof. Name Surname — University, Country",
    "Prof. Name Surname — University, Country",
    "Dr. Name Surname — Organisation, India",
    "Prof. Name Surname — IIT, India",
    "Dr. Name Surname — Research Institute, Country",
    "Prof. Name Surname — University, Country",
    "Mr. Name Surname — Industry, India",
    "Prof. Name Surname — NIT, India",
  ],
};

export const fees = {
  note: "Fees include conference kit, access to all sessions, lunch, tea and conference dinner. 18% GST applicable for Indian participants.",
  columns: ["Category", "Early Bird (till 10 Feb 2027)", "Regular (after 10 Feb 2027)"],
  rows: [
    ["Students / Research Scholars (India)", "₹ 4,000", "₹ 5,000"],
    ["Academicians / Faculty (India)", "₹ 7,000", "₹ 8,500"],
    ["Industry Professionals (India)", "₹ 10,000", "₹ 12,000"],
    ["Foreign Students", "US$ 150", "US$ 200"],
    ["Foreign Delegates", "US$ 300", "US$ 350"],
    ["Accompanying Person / Attendee", "₹ 3,000", "₹ 3,500"],
  ],
  steps: [
    "Submit your abstract and receive acceptance",
    "Fill the online registration form",
    "Pay the fee via the secure payment gateway",
    "Email the payment receipt to the secretariat",
  ],
};

export const venue = {
  heading: "Venue & How to Reach",
  address: "Indian Institute of Technology Roorkee, Roorkee – 247667, Uttarakhand, India",
  mapEmbed: "https://www.google.com/maps?q=IIT+Roorkee&output=embed",
  howToReach: [
    { mode: "By Air", text: "Jolly Grant Airport, Dehradun (~70 km) — about 1.5 hrs by road." },
    { mode: "By Rail", text: "Roorkee Railway Station (~2 km) on the Delhi–Haridwar–Dehradun line." },
    { mode: "By Road", text: "~180 km from New Delhi via NH-334; regular buses from ISBT Kashmere Gate." },
  ],
};

export const contacts = [
  { name: "Dr. Name Surname", role: "Organising Secretary", phone: "+91 00000 00000", email: "ictwm3@iitr.ac.in" },
  { name: "Dr. Name Surname", role: "Joint Secretary", phone: "+91 00000 00000", email: "ictwm3@iitr.ac.in" },
];

export const footerLinks = [
  { label: "IIT Roorkee", href: "https://www.iitr.ac.in" },
  { label: "Swachh Bharat Mission", href: "https://swachhbharatmission.ddws.gov.in" },
  { label: "MoEFCC", href: "https://moef.gov.in" },
  { label: "CPCB", href: "https://cpcb.nic.in" },
];
