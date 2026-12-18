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
  email: "ictwm3@iitr.ac.in",
  phone: "+91 00000 00000",
  registerUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfAhR0sIF8WyUWGv8MS_WvZERtDkLtyiQwIAnvh9F3mYxW_Mg/viewform",
  submitUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfAhR0sIF8WyUWGv8MS_WvZERtDkLtyiQwIAnvh9F3mYxW_Mg/viewform",
  brochureUrl: "#",
};

export type NavLink = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };

/** Main menu. "/#id" links scroll to a home-page section; "/path" links open a separate page. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Themes", href: "/#themes" },
  { label: "Dates", href: "/#important-dates" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Committee", href: "/#committee" },
  {
    label: "Events",
    href: "/#events",
    children: [
      { label: "Startup Expo", href: "/events/startup-expo", note: "Innovators in waste & clean-tech" },
      { label: "Cars Expo", href: "/events/cars-expo", note: "EVs & sustainable mobility" },
      { label: "Past Conferences", href: "/#past-conferences", note: "ICTWM 1.0, 2.0 & our journey" },
    ],
  },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Registration", href: "/#registration" },
  { label: "Venue", href: "/#venue" },
  { label: "Contact", href: "/#contact" },
];

/** Hero slider — IIT Roorkee main building + photos matching the conference themes.
 *  All images from Wikimedia Commons; credits are shown in the footer (photoCredits). */
export const heroSlides = [
  { src: "/images/slider/admin-block.jpg", caption: "Main Building, IIT Roorkee" },
  { src: "/images/slider/waste-sorting.jpg", caption: "Waste Segregation & Material Recovery" },
  { src: "/images/slider/plastic-recycling.jpg", caption: "Plastics Recycling — Closing the Loop" },
  { src: "/images/slider/waste-to-energy.jpg", caption: "Waste-to-Energy" },
  { src: "/images/slider/biogas-plant.jpg", caption: "Biogas from Organic Waste" },
  { src: "/images/slider/ev-charging.jpg", caption: "Electric Mobility" },
  { src: "/images/slider/solar-park.jpg", caption: "Bhadla Solar Park, Rajasthan — Clean Energy" },
  { src: "/images/slider/wind-farm.jpg", caption: "Wind Energy for a Net-Zero Future" },
];

/** Attribution for the non-campus hero photos (required by their CC licences). */
export const photoCredits = [
  { title: "AMP Energy Bhadla Solar Power Plant", author: "Sarvajanik Puralekh", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:AMP_Energy_Bhadla_Solar_Power_Plant.jpg" },
  { title: "Afsluitdijk – wind turbines", author: "Denkrahm", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Afsluitdijk_-_wind_turbines.jpg" },
  { title: "Reppie Waste-to-Energy Facility", author: "Stuartkribki", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Reppie_Waste-to-Energy_Facility.jpg" },
  { title: "Electric car charging", author: "Ivan Radic", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Close-up_of_an_electric_car_charging._Traffic_lights_in_a_blurry_background.jpg" },
  { title: "Bales of PET bottles stacked", author: "Grendelkhan", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bales_of_PET_bottles_stacked.jpg" },
  { title: "Biogas plant Niederböhmersdorf", author: "Aschroet", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Biogas_plant_Niederb%C3%B6hmersdorf.jpg" },
  { title: "Waste sorting, Tehran", author: "Mostafa Meraji", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Aradkoh-2016_Tehran_city-Waste_sorting-Photo_by_Mostafa_Meraji-Social_documentary_01.jpg" },
];

export const announcements = [
  "Call for Abstracts opens 1 January 2027",
  "Early-bird registration closes 25 February 2027",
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
  { date: "01 Jan 2027", event: "Call for Abstracts Opens" },
  { date: "31 Jan 2027", event: "Last Date for Abstract Submission" },
  { date: "15 Feb 2027", event: "Notification of Acceptance" },
  { date: "20 Feb 2027", event: "Full Paper Submission" },
  { date: "25 Feb 2027", event: "Early-Bird Registration Closes" },
  { date: "05 Mar 2027", event: "Final Registration Deadline" },
  { date: "08–10 Mar 2027", event: "Conference Days at IIT Roorkee", highlight: true },
];

/** Speakers not confirmed yet — while this list is empty the section shows "Updating Soon".
 *  Add entries like { name: "Prof. A B", role: "Professor, ...", org: "University, Country" } when announced. */
export const speakers: { name: string; role?: string; org?: string }[] = [];

/** Committee not finalised yet — while all three lists are empty the section shows "Updating Soon".
 *  Fill patrons/chairs with { name, role, org } and advisory with "Name — Affiliation" strings when confirmed. */
type CommitteeMember = { name: string; role: string; org: string };
export const committee: { patrons: CommitteeMember[]; chairs: CommitteeMember[]; advisory: string[] } = {
  patrons: [],
  chairs: [],
  advisory: [],
};

export const fees = {
  note: "Fees include conference kit, access to all sessions, lunch, tea and conference dinner. 18% GST applicable for Indian participants.",
  columns: ["Category", "Early Bird (till 25 Feb 2027)", "Regular (after 25 Feb 2027)"],
  rows: [
    ["Students / Research Scholars (India)", "₹ 2,500", "₹ 2,800"],
    ["Academicians / Faculty (India)", "₹ 4,000", "₹ 4,300"],
    ["Industry Professionals (India)", "₹ 5,000", "₹ 5,300"],
    ["Foreign Students", "US$ 25", "US$ 25"],
    ["Foreign Delegates", "US$ 25", "US$ 25"],
  ],
  steps: [
    "Submit your abstract and receive acceptance",
    "Fill the online registration form",
    "Pay the fee via the secure payment gateway",
    "Email the payment receipt to the secretariat",
  ],
};

/** Events running alongside the conference. Each one has its own landing page at /events/<slug>. */
export type ExpoEvent = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  whoShouldParticipate: string[];
  howToParticipate: string[];
  /** Pre-filled email subject for enquiries / applications */
  enquirySubject: string;
  applyLabel: string;
};

export const events: ExpoEvent[] = [
  {
    slug: "startup-expo",
    title: "Startup Expo",
    tagline: "Where waste-tech and clean-energy innovators meet academia, industry and investors.",
    description:
      "A showcase of startups working on waste management, recycling, circular-economy and clean-energy solutions — meet founders, see live demos and explore collaborations.",
    heroImage: "/images/slider/plastic-recycling.jpg",
    overview: [
      "The ICTWM 3.0 Startup Expo brings together early-stage ventures that are turning waste into worth — from smart collection and material recovery to bio-energy, recycled products and climate-tech platforms.",
      "Held alongside the conference at IIT Roorkee, the Expo gives startups a stage to demonstrate their solutions to researchers, policymakers, industry leaders, municipal bodies and investors, and to find partners who can help them scale.",
    ],
    highlights: [
      { title: "Exhibition Booths", text: "Showcase your product, prototype or pilot to conference delegates across all three days." },
      { title: "Pitch Sessions", text: "Present your venture to a panel of experts, industry leaders and investors." },
      { title: "Mentorship & Networking", text: "Connect with IIT Roorkee faculty, incubators, industry and fellow founders." },
      { title: "Collaboration Opportunities", text: "Explore pilots with municipalities, industry partners and research labs." },
    ],
    whoShouldParticipate: [
      "Waste management & recycling startups",
      "Circular-economy and upcycling ventures",
      "Waste-to-energy, biogas and green-hydrogen startups",
      "Clean-tech, climate-tech and sustainability platforms",
      "Student innovators and incubated teams",
      "Investors, incubators and accelerators",
    ],
    howToParticipate: [
      "Email the secretariat with your startup name, a short description and your stage of development",
      "Our team reviews applications and shortlists startups for booths and pitch slots",
      "Shortlisted startups receive confirmation and exhibition details",
      "Set up your booth and showcase at IIT Roorkee during the conference",
    ],
    enquirySubject: "Startup Expo – ICTWM 3.0",
    applyLabel: "Apply to Exhibit",
  },
  {
    slug: "cars-expo",
    title: "Cars Expo",
    tagline: "Driving towards net-zero — a showcase of cleaner, smarter mobility.",
    description:
      "An exhibition of electric and alternative-fuel vehicles, highlighting cleaner mobility and the role of sustainable transport in a net-zero future.",
    heroImage: "/images/slider/ev-charging.jpg",
    overview: [
      "Transport is one of the largest sources of emissions — and one of the biggest opportunities for change. The ICTWM 3.0 Cars Expo showcases vehicles and technologies that are moving mobility towards a cleaner, circular future.",
      "Visitors can explore electric and alternative-fuel vehicles, charging and battery technologies, and solutions for end-of-life vehicle and battery recycling — closing the loop on the materials that power tomorrow's transport.",
    ],
    highlights: [
      { title: "Vehicle Showcase", text: "Electric, hybrid-electric, CNG, biofuel and hydrogen vehicles on display." },
      { title: "Charging & Battery Tech", text: "EV charging infrastructure, battery innovation and energy storage." },
      { title: "Battery & Vehicle Recycling", text: "Circular solutions for end-of-life batteries and vehicles." },
      { title: "Industry Interaction", text: "Meet manufacturers, technology providers, researchers and policymakers." },
    ],
    whoShouldParticipate: [
      "Automobile & EV manufacturers",
      "Charging-infrastructure and battery companies",
      "Battery and vehicle recycling firms",
      "Mobility and clean-transport startups",
      "Student teams building electric or solar vehicles",
      "Researchers and policymakers in sustainable transport",
    ],
    howToParticipate: [
      "Email the secretariat with your organisation name and the vehicles or technology you would like to display",
      "Our team confirms space and display requirements",
      "Receive confirmation and exhibition details",
      "Showcase your vehicles at IIT Roorkee during the conference",
    ],
    enquirySubject: "Cars Expo – ICTWM 3.0",
    applyLabel: "Book a Display",
  },
];

/** Sponsors not confirmed yet — while this list is empty the sponsors section/page show "Updating Soon".
 *  Add entries like { name: "Company", tier: "Gold", logo: "/images/sponsors/company.png", url: "https://..." } when confirmed. */
export const sponsors: { name: string; tier?: string; logo?: string; url?: string }[] = [];

/** Sponsorship packages shown on /sponsors. Amounts are shared on request — add a `price` when finalised. */
export const sponsorTiers: { name: string; price?: string; accent: "platinum" | "gold" | "silver" | "eco"; benefits: string[] }[] = [
  {
    name: "Platinum",
    accent: "platinum",
    benefits: [
      "Recognition as Platinum Sponsor in all conference communication",
      "Premium logo placement on website, banners, backdrop and conference kit",
      "Speaking slot in a plenary / industry session",
      "Prime exhibition booth",
      "Complimentary delegate registrations",
      "Full-page advertisement in the souvenir",
    ],
  },
  {
    name: "Gold",
    accent: "gold",
    benefits: [
      "Recognition as Gold Sponsor",
      "Logo on website, banners and conference kit",
      "Exhibition booth",
      "Complimentary delegate registrations",
      "Half-page advertisement in the souvenir",
    ],
  },
  {
    name: "Silver",
    accent: "silver",
    benefits: [
      "Recognition as Silver Sponsor",
      "Logo on website and banners",
      "Complimentary delegate registration",
      "Quarter-page advertisement in the souvenir",
    ],
  },
  {
    name: "Exhibitor",
    accent: "eco",
    benefits: [
      "Exhibition booth at the Startup Expo / Cars Expo",
      "Listing on the website",
      "Access to conference delegates and networking",
    ],
  },
];

export const whySponsor = [
  { title: "Reach the Right Audience", text: "Engage researchers, industry leaders, policymakers, municipal bodies and students working on waste and energy." },
  { title: "Showcase Leadership", text: "Position your brand at the forefront of circular economy and net-zero solutions in India." },
  { title: "Connect with IIT Roorkee", text: "Build partnerships with one of India's oldest and most respected technical institutions." },
  { title: "Support Sustainability", text: "Help drive research and innovation that turns waste into worth." },
];

/** Previous editions of the conference series. Fill in year / venue / highlights when available —
 *  until then each card shows "Details updating soon". */
export const pastConferences: { edition: string; year?: string; venue?: string; theme?: string; highlights?: string[]; url?: string }[] = [
  { edition: "ICTWM 1.0" },
  { edition: "ICTWM 2.0" },
];

export const seriesVision =
  "The ICTWM series was started to bring researchers, industry, policymakers and society onto one platform to rethink waste — not as a burden, but as a resource. Each edition builds on the last, moving the conversation from waste disposal to waste valorisation, circular economy and energy sustainability.";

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
