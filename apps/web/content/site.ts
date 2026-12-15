import { serviceNames } from "@sage/shared";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Framework", href: "/framework" },
  { label: "Industry", href: "/industry" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const proposition = "We discover leaders who align with your business ambitions, resonate with your organizational culture and translate strategy into sustainable\u00A0performance.";

export const challenges = [
  "Organizations do not seek leaders merely to fill positions. They seek individuals who can solve complex challenges, unlock opportunities and shape the future of their businesses.",
  "Whether an organization is pursuing growth, navigating transformation or addressing performance challenges, the right leadership can make a defining difference.",
  "At Sage Partners, we begin every search by understanding the business objective behind the mandate. Because finding the right leader begins with understanding what the business needs to achieve.",
];

export const philosophy = [
  "Exceptional leadership is not defined by competence alone. It emerges from the alignment of professional capabilities, personal values and organizational aspirations.",
  "The Mind determines what a leader can accomplish. The Heart influences how deeply they connect with the organization and its purpose.",
  "We search for the alignment of both.",
];

export const aboutCopy = [
  "Sage Partners is a boutique executive search firm focused on identifying leadership talent that creates meaningful and sustainable business impact.",
  "We believe that a successful leadership appointment requires more than matching experience with a job description. It requires an understanding of the relationship between an individual's capabilities, aspirations and the organization's purpose.",
  "This belief forms the foundation of our philosophy: the alignment of Heart and Mind.",
];

export const alignments = [
  {
    title: "The Mind", question: "Can the leader deliver?",
    description: "The Mind represents the intellectual, strategic and professional capabilities required to succeed.",
    items: [
      ["Strategic Alignment", "Alignment between the leader's business perspective and the organization's strategic direction."],
      ["Capability Alignment", "Relevance of professional experience, competencies, industry knowledge and leadership responsibilities."],
    ],
  },
  {
    title: "The Heart", question: "Will the leader belong?",
    description: "The Heart represents the human attributes that influence commitment, relationships and organizational integration.",
    items: [
      ["Cultural Alignment", "Alignment of values, leadership style, ownership and organizational culture."],
      ["Emotional Alignment", "Motivation, work ethic, resilience, integrity and willingness to contribute over the long term."],
    ],
  },
] as const;

export const philosophyClosing = "The Mind enables a leader to deliver. The Heart enables a leader to connect. Together, they create the foundation for enduring leadership performance.";

export const photos = {
  hero: { src: "/images/hero.webp", mobileSrc: "/images/hero-mobile.webp", alt: "Business leaders in discussion around a conference table" },
  discussion: { src: "/images/discussion.webp", alt: "Professionals working through a business discussion in a modern office" },
  executive: { src: "/images/executive.webp", alt: "A senior professional beside the windows of a modern office" },
  board: { src: "/images/board.webp", alt: "Executives reviewing documents together at a meeting table" },
  research: { src: "/images/research.webp", alt: "A professional reviewing notes at a workstation" },
  manufacturing: { src: "/images/manufacturing.webp", alt: "Production equipment on the floor of a manufacturing facility" },
  financial: { src: "/images/financial.webp", alt: "The glass architecture of a financial district" },
  technology: { src: "/images/technology.webp", alt: "A technology workspace with monitors and development equipment" },
  consulting: { src: "/images/consulting.webp", alt: "Consulting professionals examining documents together" },
} as const;

export const services = [
  {
    name: serviceNames[0], id: "executive-search", photo: photos.executive,
    headline: "Leadership that translates strategy into performance.",
    copy: [
      "We identify senior executives who can drive business growth, strengthen organizational capabilities and deliver measurable outcomes.",
      "Our search approach evaluates strategic alignment, domain expertise, leadership capabilities, execution track record and cultural compatibility.",
    ],
    label: "Mandates covered",
    scope: ["CFOs", "COOs", "CHROs", "CTOs", "CIOs", "Business Heads", "Country Heads", "Senior functional executives"],
  },
  {
    name: serviceNames[1], id: "executive-board-searches", photo: photos.board,
    headline: "Leadership at the highest level.",
    copy: [
      "CEO and board appointments are among the most consequential decisions an organization makes.",
      "We partner with promoters, boards and organizations to identify individuals who bring strategic perspective, governance capabilities, business acumen and the leadership maturity required to shape organizational direction.",
    ],
    label: "Mandates covered",
    scope: ["CEO appointments", "Board appointments", "Strategic and governance leadership"],
  },
  {
    name: serviceNames[2], id: "strategic-leadership-hiring", photo: photos.discussion,
    headline: "Building capabilities across the organization.",
    copy: [
      "Organizational performance depends on leadership depth across functions, geographies and business units.",
      "We support critical mid-to-senior leadership appointments where specialized expertise, commercial understanding and execution capabilities are essential to business success.",
    ],
    label: "Mandates covered",
    scope: ["Functional Heads", "Vice Presidents", "Directors", "Practice Heads", "Regional Heads", "Plant Heads", "Specialized leadership roles"],
  },
  {
    name: serviceNames[3], id: "talent-mapping", photo: photos.research,
    headline: "Informed leadership decisions begin with market understanding.",
    copy: [
      "We help organizations understand the leadership talent landscape beyond immediate hiring requirements.",
      "Our research-led approach identifies relevant talent pools, emerging leadership capabilities, comparable organizational structures and potential succession opportunities.",
    ],
    label: "Areas of support",
    scope: ["Competitive talent mapping", "Leadership market intelligence", "Talent availability assessment", "Compensation benchmarking", "Succession talent discovery"],
  },
] as const;

export const expertiseIntro = "From boardrooms to business units, we discover talent that helps organizations realize their strategic ambitions.";
export const methodologyIntro = "Our search methodology combines business understanding, creative talent discovery and structured leadership assessment to move beyond conventional approach.";
export const assessmentIntro = "We believe that career credentials alone cannot fully explain leadership potential. Our SAGE assessment framework evaluates candidates across four interconnected dimensions to understand what they bring, how they lead and what they can accomplish.";
export const assessmentClosing = "The SAGE framework translates our Heart and Mind philosophy into a practical leadership assessment, enabling clients to evaluate candidates beyond conventional experience and qualifications.";

export const dimensions = [
  ["S", "Synergy", "Mind", "How relevant is the leader to the mandate?", "Strategic alignment, role relevance, domain expertise, functional capabilities, organizational scale and leadership responsibilities."],
  ["A", "Attitude", "Heart", "What kind of leader is the individual?", "Values, ownership, integrity, adaptability, problem-solving, emotional maturity, cultural alignment and work ethic."],
  ["G", "Growth", "Heart + Mind", "How has the leader evolved?", "Career progression, learning orientation, expansion of responsibilities, business contributions and future leadership potential."],
  ["E", "Execution", "Mind", "What has the leader delivered?", "Business outcomes, revenue and profitability impact, operational performance, transformation achievements and execution discipline."],
] as const;

export const strategy = [
  ["Core", "Direct industry competitors, similar roles and relevant leadership experience."],
  ["Comparable", "Adjacent industries with transferable capabilities that expand the search beyond direct competitors."],
  ["Creative", "Unconventional backgrounds offering fresh perspectives and transformational leadership."],
] as const;

export const methodology = [
  ["Mapping & Research", "Map competitors and adjacent industries to identify relevant leaders, including passive talent."],
  ["Outreach & Candidate Engagement", "Build candidate interest through discreet calls, virtual conversations and in-person meetings."],
  ["Assessment & Shortlisting", "Evaluate candidates using the SAGE framework, supported by career validation and motivation checks."],
  ["Interviews & Closure Support", "Coordinate interviews, manage feedback and support offer negotiations."],
  ["Post-Joining Follow-Up", "Check in at 30 and 60 days to support onboarding and confirm mutual alignment."],
] as const;

export const indicativeTimeline = ["Research", "Outreach", "Candidate Development", "Presentation"] as const;

export const industryIntro = "Our sector-focused research enables us to understand industry dynamics, evolving business models and the leadership capabilities required to drive performance.";

export const industries = [
  { id: "manufacturing", name: "Manufacturing & Industrial", copy: "Engineering, metals, energy, infrastructure and industrial businesses.", photo: photos.manufacturing },
  { id: "financial-services", name: "Banking & Financial Services", copy: "Banking, NBFCs, asset management, wealth and investment services.", photo: photos.financial },
  { id: "technology", name: "Technology & Digital", copy: "Enterprise technology, IT services, digital transformation and emerging technologies.", photo: photos.technology },
  { id: "consulting", name: "Consulting & Professional Services", copy: "Management consulting, advisory, professional services and specialized practices.", photo: photos.consulting },
] as const;

export const capabilities = [
  "PAN India execution",
  "CXO stakeholder handling",
  "Strong reference validation",
  "High confidentiality mandates",
  "Research-led search execution",
] as const;

export const articles = [
  {
    publication: "People Matters", kind: "Author archive",
    title: "Kunal Gaurab",
    summary: "Writing on leadership behaviour, succession planning and organizational transformation.",
    href: "https://www.peoplematters.in/author/kunal-gaurab",
  },
  {
    publication: "ETCFO", kind: "Quoted perspective",
    title: "Beyond AI: How TCS layoffs are signalling a structural reset in Indian IT; experts see more pain ahead",
    byline: "Alekh Shah and Tejaswini Singhal", date: "2025-07-29", dateLabel: "Updated 29 July 2025",
    summary: "Coverage of structural changes in Indian IT, featuring commentary from Kunal Gaurab.",
    href: "https://cfo.economictimes.indiatimes.com/news/strategy-operations/tcs-layoffs-structural-reset-in-indian-it-amid-ai-integration-and-job-cuts/122964650",
  },
  {
    publication: "ETHRWorld", kind: "Quoted perspective",
    title: "Is PSB workforce stagnant despite hiring 1.48 lakh people in 5 years?",
    byline: "Tejaswini Singhal", date: "2025-08-13", dateLabel: "13 August 2025",
    summary: "Reporting on public-sector banking and digitization, with commentary from Kunal Gaurab.",
    href: "https://hr.economictimes.indiatimes.com/news/is-psb-workforce-stagnant-despite-hiring-1-48-lakh-people-in-5-years/123269554",
  },
] as const;

export const externalPublications = [
  {
    publication: "People Matters",
    title: "Striking the right balance in leadership behaviour",
    href: "https://www.peoplematters.in/article/leadership/striking-the-right-balance-in-leadership-behaviour-39610",
  },
  {
    publication: articles[1].publication,
    title: articles[1].title,
    href: articles[1].href,
  },
  {
    publication: "People Matters",
    title: "Overcoming leadership biases",
    href: "https://www.peoplematters.in/article/leadership/overcoming-leadership-biases-39348",
  },
  {
    publication: articles[2].publication,
    title: articles[2].title,
    href: articles[2].href,
  },
  {
    publication: "People Matters",
    title: "Leading the way: A roadmap for effective succession planning",
    href: "https://www.peoplematters.in/article/leadership-solutions/leading-the-way-a-roadmap-for-effective-succession-planning-39192",
  },
] as const;
