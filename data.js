/**
 * data.js
 * -------
 * Single source of truth for all portfolio content.
 * Edit this file to update skills, experience, projects, etc.
 * The renderer.js module reads from here and builds the DOM.
 */

const DATA = {

  /** Ticker strip — tech stack scroll */
  ticker: [
    'Python', 'PyTorch', 'Reinforcement Learning', 'C# / .NET',
    'React', 'Docker', 'ROS', 'MuJoCo', 'TypeScript', 'Three.js',
    'SQL', 'Golang', 'Azure DevOps', 'REST APIs', 'GraphQL', 'Blazor',
  ],

  /** Hero typed-text phrases */
  typedPhrases: [
    'Software Engineer',
    'ML Researcher',
    'Sim-to-real Builder',
    'Full-Stack Developer',
  ],

  /** Skills grid in the About section */
  skills: [
    {
      category: 'Languages',
      tags: ['Python', 'C#', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Go', 'C++', 'R', 'VBA'],
    },
    {
      category: 'Frameworks',
      tags: ['React', 'ASP.NET', 'Blazor', 'Django', 'Express.js', 'PyTorch', 'Gymnasium', 'Flask'],
    },
    {
      category: 'Robotics / ML',
      tags: ['ROS', 'MuJoCo', 'PPO', 'RL', 'Sim-to-real', 'NumPy', 'Pandas', 'Selenium'],
    },
    {
      category: 'Tools',
      tags: ['Docker', 'Azure DevOps', 'Git', 'Firebase', 'MongoDB', 'GraphQL', 'Cypress', 'Fortify'],
    },
  ],

  /** Work experience — newest first */
  experience: [
    {
      role: 'Software Engineer Co-op',
      company: 'Environment & Climate Change Canada',
      period: 'Jan 2025 – Apr 2025',
      bullets: [
        'Led migration of an internal Java tool (100+ users) to C#/.NET, reducing licensing costs',
        'Optimized REST APIs with EF Core & LINQ — cut response times from 2 s → 0.5 s',
        'Containerized services with Docker; deployed to cloud with Azure DevOps CI/CD pipelines',
      ],
      tags: ['C#', '.NET', 'Docker', 'Azure DevOps', 'EF Core', 'LINQ'],
    },
    {
      role: 'Security & Frontend Dev Co-op',
      company: 'Environment & Climate Change Canada',
      period: 'Sep 2024 – Dec 2024',
      bullets: [
        'Resolved 100+ mission-critical Fortify vulnerabilities & 30+ UI bugs; boosted code coverage 20%',
        'Built Security Audit Logging tool; integrated ICAP antivirus into the file upload pipeline',
        'Converted legacy Java apps to Blazor web modules — 15% retention lift for 500+ annual users',
      ],
      tags: ['Blazor', 'MSTest', 'xUnit', 'JUnit', 'Fortify', 'ICAP'],
    },
    {
      role: 'Backend Developer Co-op',
      company: 'Environment & Climate Change Canada',
      period: 'Jan 2024 – Apr 2024',
      bullets: [
        'Refined NPRI DB schema & queries with SQL/VBA — 25% query performance improvement',
        'Designed REST APIs for automated extraction of emissions & facility data',
        'Automated historical dataset insertion into NoSQL databases, reducing manual effort',
      ],
      tags: ['SQL', 'VBA', 'Access', 'REST API', 'NoSQL'],
    },
    {
      role: 'Freelance Full-Stack Developer',
      company: 'GalilArt — Shopify E-Commerce',
      period: 'Jan 2025 – Present',
      bullets: [
        'Built immersive 3D castle art showroom with first-person WebGL nav & 72+ paintings across 3 wings',
        'Engineered 7,500+ SKU catalog with GraphQL bulk import pipelines & custom Shopify Function for frame pricing',
        'Implemented room visualizer — drag a to-scale painting onto an uploaded room photo',
      ],
      tags: ['React', 'Three.js', 'WebGL', 'GraphQL', 'Shopify', 'Liquid'],
    },
  ],

  /** Projects */
  projects: [
    {
      badge: 'Backend · Algorithms',
      badgeClass: 'badge--backend',
      title: 'NavCan Analyzer',
      description: 'Nav Canada flight schedule analyser — extracts flight paths, detects conflicts and hotspots, displays statistical insights, and applies a greedy algorithm to compute efficient alternative routes devoid of conflicts.',
      stack: ['Python', 'Greedy Algorithm', 'Data Visualization', 'Pandas'],
      image: null,             // Set to 'assets/navcan.png' once you have a screenshot
      imagePlaceholder: true,
      links: [
        { label: 'GitHub ↗', href: 'https://github.com/Vishal-Bhat-1/NavCanAnalyser', primary: true },
      ],
    },
    {
      badge: 'Game · Web',
      badgeClass: 'badge--game',
      title: 'Wordle Clone',
      description: 'Full-featured Wordle clone built with a partner. Includes animated flip tiles, keyboard tracking, win/loss detection, and a congratulations dialog. Solved in 4 guesses.',
      stack: ['JavaScript', 'HTML/CSS', 'Node.js'],
      image: null,
      wordle: true,            // Renders the CSS wordle board
      links: [
        { label: 'GitHub ↗', href: 'https://github.com/Vishal-Bhat-1/Wordle', primary: true },
      ],
    },
    {
      badge: 'Full-Stack · 3D',
      badgeClass: 'badge--fullstack',
      title: 'GalilArt — 3D Gallery',
      description: 'Immersive Shopify art platform with a real-time 3D castle showroom. First-person WebGL navigation, procedural stone textures, 72+ paintings across 3 gallery wings with dynamic chandeliers, and a to-scale room visualizer.',
      stack: ['React', 'Three.js', 'WebGL', 'GraphQL', 'Shopify Storefront API'],
      image: null,
      imagePlaceholder: true,
      links: [
        { label: 'Live ↗', href: '#', primary: true },
      ],
    },
    {
      badge: 'Add your project',
      badgeClass: 'badge--research',
      title: null,             // null = renders the placeholder card
      placeholder: true,
    },
  ],

  /** Research paper */
  research: {
    conference: 'Canadian AI 2026 · PMLR 318',
    title: 'Beyond Information Sufficiency: Observation-Action Space Alignment in Robotic Reinforcement Learning',
    authors: 'Vishal Bhat · Zahra Suleymanova · Colin Bellinger\nUniversity of Ottawa & Vector Institute for AI',
    abstract: 'Classical theory says observations should be informationally sufficient — but sufficiency alone doesn\'t guarantee learnability or sim-to-real transfer. Two 9D observation spaces with theoretically equivalent information content differ by over 60 percentage points in success under Cartesian velocity control. Aligned Cartesian observations learn faster, achieve higher success, and transfer zero-shot to the physical robot.',
    metrics: [
      { num: '60+', label: '% pts gap' },
      { num: '10/10', label: 'Robot transfer' },
      { num: '2.2cm', label: 'Final error' },
    ],
    links: [
      { label: 'Paper ↗', href: 'https://github.com/Vishal-Bhat-1', primary: true },
      { label: 'Robot demo ↗', href: 'https://www.youtube.com/@infiniteloop9602/videos', primary: false },
    ],
  },

  /** Contact links */
  contact: [
    { label: 'Email',    value: 'vbhat033@uottawa.ca',          href: 'mailto:vbhat033@uottawa.ca' },
    { label: 'Phone',    value: '437-799-4847',                  href: 'tel:+14377994847' },
    { label: 'LinkedIn', value: 'linkedin.com/in/-vishal-bhat-cs', href: 'https://linkedin.com/in/-vishal-bhat-cs' },
    { label: 'GitHub',   value: 'github.com/Vishal-Bhat-1',      href: 'https://github.com/Vishal-Bhat-1' },
  ],

  /** Status items in the contact right column */
  status: [
    { text: 'First author, published at Canadian AI 2026', dot: 'green' },
    { text: 'Freelancing on GalilArt 3D Shopify platform', dot: 'green' },
    { text: 'Seeking full-time SWE roles · graduating Apr 2026', dot: 'accent' },
  ],
};