// ============================================================
// MASTER RESUME DATA — Rupak Ghosh
// This is the single source of truth for all site content.
// Update this file to update every section of the website.
// ============================================================

export const profile = {
  name: "Rupak Ghosh",
  title: "Cell & Molecular Biology | Data Science | Research",
  location: "Seattle, WA 98122",
  phone: "(206) 939-2766",
  email: "rghosh@seattleu.edu",
  emailAlt: "ruppakriki@gmail.com",
  linkedin: "https://www.linkedin.com/in/rupak-ghosh-339847239",
  linkedinHandle: "rupak-ghosh-339847239",
  github: "https://github.com/rghosh12",
  summary:
    "Undergraduate researcher working across computational neuroscience, medical imaging, biomaterials, and data science, with research at Seattle University, The University of Texas at Austin, and the Indian Institute of Science, and industry roles at RevealDx, Arogya Biotechnologies, and Equilibrium Earth.",
} as const;

// ----------------------------------------------------------------

/** ISO 3166-1 alpha-2 codes — update this list to change the map and count. */
export const visitedCountryColor = "#AC6739";

export const countriesVisited = [
  { code: "AT", name: "Austria" },
  { code: "CA", name: "Canada" },
  { code: "DE", name: "Germany" },
  { code: "HK", name: "Hong Kong" },
  { code: "HU", name: "Hungary" },
  { code: "IN", name: "India" },
  { code: "JP", name: "Japan" },
  { code: "NP", name: "Nepal" },
  { code: "RU", name: "Russia" },
  { code: "TW", name: "Taiwan" },
  { code: "US", name: "United States" },
] as const;

export const heroStats = {
  literatureReadingCount: 3,
} as const;

// ----------------------------------------------------------------

export const education = [
  {
    institution: "Seattle University",
    website: "https://www.seattleu.edu/academics/all-programs/cell--molecular-biology-bs/",
    location: "Seattle, Washington, United States",
    degree: "Bachelor of Science in Cell and Molecular Biology",
    minors: ["Data Science", "Mathematics"],
    honors: ["University Honors"],
    gpa: "3.83 (Quarter)",
    graduation: "June 2027",
    current: true,
    courses: [
      "BIOL-2700: Genetics",
      "BIOL-2730: Bioinformatics",
      "BIOL-3770: Bioinformatics Project Lab",
      "CHEM-3600: Introductory Biochemistry",
      "BIOL-4150: Immunology",
      "BIOL-3820: Neurobiology",
      "PHYS-4960: Precision Current Sensor",
      "BIOL-2450: Data Science for Biology",
      "MEGR-2810: Engineering Methods",
      "CHEM-2501: Org Chem Lab: Techniques",
      "CHEM-2500: Org Chem: Structure/Reactivity",
      "CHEM-2511: Org Chem Lab: Applications",
      "CHEM-2510: Org Chem: Funct Grp Intercov",
      "BIOL-2750: Biotechnology",
      "BIOL-2751: Biotechnology Lab",
      "BIOL-4750: Cell Biology",
      "BIOL-4751: Cell Biology Lab",
    ],
    extracurriculars: [
      "AWS Builder Club @ Seattle University",
      "Seattle University Rowing Club",
      "Seattle University Chemistry Club",
      "Jones Business Idea Challenge",
      "Seattle University Badminton Club",
    ],
  },
  {
    institution: "Navkis Group of Institutions",
    website: "https://www.navkisedu.com/",
    location: "Bangalore, Karnataka, India",
    degree: "High School Diploma — CBSE",
    minors: [],
    honors: [],
    core: "Biology, Chemistry, Physics, Mathematics",
    gpa: "3.78 (Overall)",
    graduation: "2022",
    current: false,
    courses: [
      "Specialization in Mathematics, Physics, Chemistry, Biology",
    ],
    extracurriculars: [
      "Head of Student Council (Senior)",
      "House of Moeven School Captain (Junior)",
      "Track and Field Athlete (Freshman–Senior)",
      "Competitive Quiz Bowl Athlete (Freshman–Senior)",
    ],
  },
] as const;

// ----------------------------------------------------------------

export const experience = [
  {
    id: "su-computational-neuroscience",
    org: "Department of Mathematics, Seattle University",
    website: "https://www.seattleu.edu/science-engineering/academic-departments/department-of-mathematics/",
    role: "Research Intern — Computational Neuroscience",
    period: "November 2026 – Present",
    location: "Seattle, WA",
    type: "Research",
    current: true,
    bullets: [
      "Analyzing barn owl auditory-nerve responses to characterize how spectrotemporal features of sound are represented across neurons at an early stage of the auditory pathway",
      "Built Python workflows (NumPy, SciPy, pandas, joblib, HDF5, PyArrow) to compute neural-response statistics, tuning curves, and ITD × ILD heatmaps that quantify neural tuning, compare stimulus–response patterns, and visualize multidimensional encoding across experimental conditions",
      "Evaluating how response selectivity and filter interactions vary across auditory-nerve fibers, including differences between excitatory and suppressive stimulus features",
    ],
    pi: null,
    collaborators: null,
    reference: {
      label: "Multidimensional stimulus encoding in the auditory nerve of the barn owl",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6185867/",
    },
  },
  {
    id: "revealdx",
    org: "RevealDx",
    website: "https://www.reveal-dx.com/",
    role: "Computational Radiology Intern",
    period: "September 2026 – Present",
    location: "Seattle, WA",
    type: "Industry",
    current: true,
    bullets: [
      "Building, beta-testing, and deploying analysis tools in the ReViewer interface, which helps radiologists analyze CT scans for faster lung-nodule identification, sizing, and Malignancy Similarity Index (mSI) calculation",
      "Analyzed 500+ HIPAA- and QMS-governed lung carcinoma patient cases, benign and malignant, to build a dataset of nodule size and localization for FDA submission and software testing",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "arogya-biotechnologies",
    org: "Arogya Biotechnologies",
    website: "https://arogya-biotechnologies.vercel.app/company/",
    role: "GTM and Research Intern — Chemical Engineering",
    period: "August 2026 – Present",
    location: "Los Angeles County, CA",
    type: "Industry",
    current: true,
    bullets: [
      "Working directly with the founder to build domain specialization for HemoSeal, a tissue adhesive in development for GI endoscopic wound treatment",
      "Building go-to-market strategy, competitor analysis, and pitch decks, with an initial focus on bleeding control after endoscopic mucosal resection (EMR) and endoscopic submucosal dissection (ESD)",
      "Supporting translational biomaterials R&D through technical documentation, experimental troubleshooting, and data compilation toward an FDA Class II 510(k) hemostatic medical device submission",
    ],
    pi: null,
    collaborators: null,
    reference: {
      label: "Advanced Science (2025) — related hemostatic biomaterials research",
      href: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202506466",
    },
  },
  {
    id: "aws-cloud-captain",
    org: "AWS Student Builder Group, Seattle University",
    website: "https://www.seattleu.edu/",
    role: "Cloud Captain",
    period: "September 2026 – Present",
    location: "Seattle, WA",
    type: "Leadership",
    current: true,
    bullets: [
      "Lead the club team toward a year-long, club-wide build project",
      "Organize 10 events per quarter that give students access to AWS cloud services and the skills to use them",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "su-it",
    org: "Seattle University",
    website: "https://www.seattleu.edu/office-directory/information-technology-services/",
    role: "IT Service Desk Student Technician",
    period: "May 2026 – Present",
    location: "Seattle, WA",
    type: "Technical",
    current: true,
    bullets: [
      "Troubleshoot hardware, software, account, and connectivity issues across roughly 10,000 university devices for faculty, staff, and students",
      "Document, triage, and escalate tickets in Atlassian Jira and Atlassian Confluence across a 100+ person organization",
      "Manage devices and apps with Microsoft Intune, and user identities and access with Microsoft Entra ID (formerly Azure AD)",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "ut-austin-chemical-engineering",
    org: "Cockrell School of Engineering, The University of Texas at Austin",
    website: "https://www.kumarresearchgroup.com/",
    role: "Research Intern — Chemical Engineering",
    period: "June 2026 – September 2026",
    location: "Austin, TX",
    type: "Research",
    current: false,
    bullets: [
      "Optimized expression of four outer membrane proteins by testing bacterial cultures, IPTG induction levels, optical density, and temperature, improving expression by 80%",
      "Purified proteins using IMAC/Ni-NTA, FPLC, size-exclusion chromatography, and ion-exchange chromatography",
      "Ran SDS-PAGE, Bradford assays, plate-reader measurements, and centrifugation; prepared plates and buffers and handled autoclaving",
    ],
    pi: null,
    collaborators: null,
    reference: {
      label: "Jammed interconnected bilayer emulsions as 3D-printable biological tissue mimics — Nature Materials",
      href: "https://www.nature.com/articles/s41563-026-02679-3",
    },
  },
  {
    id: "aws-head-of-operations",
    org: "AWS Student Builder Group, Seattle University",
    website: "https://www.seattleu.edu/",
    role: "Head of Operations",
    period: "March 2026 – September 2026",
    location: "Seattle, WA",
    type: "Leadership",
    current: false,
    bullets: [
      "Led operations for an 80+ member technical student organization",
      "Co-organized a Seattle University × University of Washington × AWS hackathon with 250 applicants and 100 participants",
      "Coordinated technical workshops, speaker events, logistics, stakeholder communication, and cross-campus programming",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "su-front-desk",
    org: "Seattle University",
    website: "https://library.seattleu.edu/",
    role: "Front Desk Assistant — Circulation Desk",
    period: "September 2025 – June 2026",
    location: "Seattle, WA",
    type: "Operations",
    current: false,
    bullets: [
      "Organized inventory of 21MM book titles using the Library of Congress classification system",
      "Managed 400,000 physical books and technology using Ex Libris Primo and Ex Libris Alma",
      "Maintained, secured, and restored a $50MM collection of paintings, sculptures, and artifacts across the premises",
      "Excelled in circulation procedures, including customer service, in-person, and contactless checkout services",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "su-orientation",
    org: "Seattle University",
    website: "https://www.seattleu.edu/admitted-students/orientation/leadership-opportunities/",
    role: "Orientation Leader",
    period: "March 2026 – May 2026",
    location: "Seattle, WA",
    type: "Leadership",
    current: false,
    bullets: [
      "Led new undergraduate students and supporters as they began their Redhawk journey at Seattle University",
      "Supported new students' academic success by guiding resources, study strategies, and campus services",
      "Served as a representative of Seattle University and its leadership and professional development program",
      "Managed large-scale events including Redhawk Launch, Transfer Orientation, and Fall Welcome Kickoff",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "equilibrium-earth",
    org: "Equilibrium Earth",
    website: "https://www.equilibriumearth.com/",
    role: "Research & Development Intern",
    period: "July 2025 – September 2025",
    location: "Bangalore, India",
    type: "Research",
    current: false,
    bullets: [
      "Analyzed soil texture, pH, and porosity for a climate-infrastructure and finance startup building carbon-credit generation on Indian farms",
      "Built analysis models to deploy a basalt–biochar mixture across coffee plantations in the Deccan Plateau",
      "Created pitch decks and project overviews for Enhanced Rock Weathering deployments, supporting a $3M raise from VC firms Kalaari Capital and Peak XV Partners",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "iisc-materials-engineering",
    org: "Indian Institute of Science — IISc",
    website: "https://www.iisc.ac.in/locations/interdisciplinary-center-for-energy-research/",
    role: "Research Intern — Materials Engineering",
    period: "May 2025 – July 2025",
    location: "Bangalore, India",
    type: "Research",
    current: false,
    bullets: [
      "Developed a theoretical time-series technique for analyzing hydrophobic and hydrophilic cellulose nanotubule channel behavior across 50+ invasive plant species in India",
      "Used Dassault Systèmes Materials Studio for graph-based molecular modeling, simulating channel tracking to control the channel-formation process",
      "Built an invasive-plant feedstock database for cellulose nanoparticle extraction",
      "Studied the tailorable biodegradability of nanocellulose-based membranes for electronic-device packaging",
    ],
    pi: null,
    collaborators: null,
    reference: {
      label: "Related nanocellulose research (PubMed)",
      href: "https://pubmed.ncbi.nlm.nih.gov/36216109/",
    },
  },
  {
    id: "su-data-science",
    org: "Seattle University College of Science and Engineering",
    website: "https://www.seattleu.edu/science-engineering/academic-departments/department-of-biology/",
    role: "Research Intern — Data Science",
    period: "October 2024 – June 2025",
    location: "Seattle, WA",
    type: "Research",
    current: false,
    bullets: [
      "Built an analysis for Woodland Park Zoo's Seattle Urban Carnivore Project, which studies the wildlife that share the city to improve human–wildlife coexistence in the greater Seattle area",
      "Standardized four years of camera-trap data across Seattle with community observations from the Carnivore Spotter map for species including coyotes, bears, and raccoons",
      "Applied Poisson regression in R (dplyr, sf, terra) to investigate relationships between urban environmental variables and wildlife observations",
    ],
    pi: "Dr. Mark Jordan",
    collaborators: "Department of Biology at Seattle University and Woodland Park Zoo",
    reference: {
      label: "Seattle Urban Carnivore Project — Woodland Park Zoo",
      href: "https://zoo.org/seattlecarnivores/",
    },
  },
  {
    id: "su-peer-advocate",
    org: "Seattle University",
    website: "https://www.seattleu.edu/resource-network/",
    role: "Peer Advocate — Library Access & Research Support",
    period: "May 2024 – Present",
    location: "Seattle, WA",
    type: "Academic",
    current: true,
    bullets: [
      "Help students navigate research resources, campus services, and library access questions",
      "Provide service-oriented support to undergraduate and graduate students in the Lemieux Library and Learning Commons",
    ],
    pi: null,
    collaborators: null,
  },
  {
    id: "iisc-microbiology",
    org: "Indian Institute of Science — IISc",
    website: "https://mcb.iisc.ac.in/dclab/",
    role: "Summer Research Intern — Microbiology",
    period: "June 2024 – August 2024",
    location: "Bangalore, India",
    type: "Research",
    current: false,
    bullets: [
      "Conducted Salmonella Typhimurium research involving primer design, PCR, gel electrophoresis, and molecular cloning",
      "Maintained bacterial cultures and performed sterile laboratory procedures",
      "Assisted with sterile murine dissections and documented experimental conditions and results",
      "Contributed to work showing that LuxS/AI-2 quorum sensing coordinates chemotaxis, attachment, and antimicrobial-peptide resistance during Salmonella colonization, and that inhibiting it alongside antibiotics is a potential therapeutic approach",
    ],
    pi: "Dr. Dipshikha Chakravortty",
    collaborators: "Department of Microbiology and Cell Biology at Indian Institute of Science",
    reference: {
      label: "LuxS/AI-2 signaling in Salmonella pathogenesis (PubMed)",
      href: "https://pubmed.ncbi.nlm.nih.gov/42502414/",
    },
  },
  {
    id: "ut-austin-bioengineering",
    org: "Cockrell School of Engineering, The University of Texas at Austin",
    website: "https://www.kumarresearchgroup.com/",
    role: "Research Intern — Bioengineering",
    period: "July 2023 – September 2023",
    location: "Austin, TX",
    type: "Research",
    current: false,
    bullets: [
      "Cultured OmpF mutant bacterial strains and performed colony isolation",
      "Supported PCR and protein-extraction workflows",
      "Operated automated FPLC systems for protein purification",
      "Prepared buffers, stock solutions, and aliquots with controlled pH",
      "Lab focus: bioinspired and biomimetic membranes that pair selective protein channels with impermeable matrix molecules to approach ideal selectivity",
    ],
    pi: null,
    collaborators: null,
    reference: {
      label: "Approaching Ideal Selectivity with Bioinspired and Biomimetic Membranes — ACS Nano",
      href: "https://pubs.acs.org/ancac3/article-abstract/19/1/31/3746137/Approaching-Ideal-Selectivity-with-Bioinspired-and",
    },
  },
  {
    id: "iisc-biophysics",
    org: "Indian Institute of Science — IISc",
    website: "http://mbu.iisc.ac.in/~siddlab/index.html",
    role: "Research Trainee — Molecular Biophysics",
    period: "March 2022 – August 2022",
    location: "Bangalore, India",
    type: "Research",
    current: false,
    bullets: [
      "Supported HPLC/FPLC purification of conotoxin peptides",
      "Performed sterile culture work and prepared laboratory buffers and stock solutions",
      "Maintained experimental documentation, inventory, and routine laboratory equipment",
      "Supported research on conotoxin interactions with voltage-gated potassium channels, including the cis and trans conformers of the conopeptide Mo1853 resolved by solution NMR (PDB 8K3N, 8K3M)",
    ],
    pi: "Dr. Siddhartha Sarma",
    collaborators: "Molecular Biophysics Unit, Department of Physics at Indian Institute of Science",
    reference: {
      label: "Conopeptide Mo1853 cis/trans conformers — Indian Journal of Biochemistry & Biophysics",
      href: "https://or.niscpr.res.in/index.php/IJBB/article/view/4061",
    },
  },
] as const;

// ----------------------------------------------------------------

export const researchProjects = [
  {
    id: "cancer-sim",
    title: "Multi-hit Model of Cancer Simulation",
    context: "Bioinformatics Projects Lab · Seattle University · 2025",
    impact: "Numba-accelerated stochastic simulation with seeded, reproducible parameter sweeps",
    bullets: [
      "Built a seeded stochastic simulation of cancer progression incorporating proto-oncogene activation, tumor-suppressor loss, and environmental stressors.",
      "Accelerated parameter sweeps using Numba and joblib (Python, NumPy, pandas).",
      "Designed repeatable computational experiments and produced reproducible quantitative analyses across parameter conditions.",
    ],
    link: "https://github.com/rghosh12/CancerProjectBioinformatics",
  },
  {
    id: "barn-owl-neurons",
    title: "Crosslink of Data in ICcl Neurons of Barn Owls",
    context: "Computational Neuroscience Research · Seattle University · 2026",
    impact: "ITD×ILD analysis pipeline with Parquet/HDF5 outputs batched across neurons",
    bullets: [
      "Built a cross-linked analysis pipeline for ICcl neurone ITD×ILD responses by importing CSV data with pandas and converting MATLAB (.mat) files using SciPy and NumPy into standardised, analysis-ready matrices.",
      "Automated batch computations and dataset assembly across neurons using joblib, storing cross-referenced metadata and outputs in Parquet (PyArrow) and HDF5 for fast, structured access.",
      "Generated tuning-curve visualisations and ITD×ILD heatmaps with matplotlib and seaborn, while maintaining reproducible workflows in VS Code with version control via GitHub.",
    ],
    link: null,
  },
  {
    id: "urban-wildlife",
    title: "Urban Wildlife Camera Traps & Community Reports Analysis",
    context: "Ecology Research & Poster · Seattle University · 2024",
    impact: "Fused camera-trap and community datasets in R with reproducible spatial mapping",
    bullets: [
      "Integrated camera trap and Carnivore Spotter datasets in R using dplyr and tidyr for joins, cleaning, and feature engineering, with reproducible dependency management via renv.",
      "Automated spatial mapping and geodata analysis across large-scale geographic datasets using sf and terra, producing analysis-ready outputs for research use.",
      "Generated research visualisations with ggplot2 and tmap, packaging results into reproducible reports with Quarto/RMarkdown, version-controlled through Git/GitHub.",
    ],
    link: null,
  },
  {
    id: "dna-circuit",
    title: "DNA Circuit Board Perforation System",
    context: "Biophysics Research · Seattle University · 2026",
    impact: "Characterized electrical breakdown thresholds across DNA circuit geometries",
    bullets: [
      "Constructed DNA-based computational circuit boards using programmable DNA self-assembly, designed to mimic semiconductor routing layers through spatially constrained helix networks, crossovers, and strand-displacement logic motifs.",
      "Characterised electrical breakdown thresholds across different DNA geometries by varying applied field strength, ionic conditions, and scaffold packing density to determine stable operational regimes.",
      "Generated quantitative summaries and physical performance curves describing perforation thresholds, structural stability, and topology-dependent logic behaviour for candidate DNA circuit designs.",
    ],
    link: null,
  },
] as const;

export const personalProjects = [
  {
    id: "college-transfer",
    title: "College Transfer Application",
    context: "Full-Stack AI · Computer Science · 2026",
    impact: "768-dim embeddings · 2,944 institutions · 4-step matching pipeline",
    bullets: [
      "Built a full-stack AI web app in FastAPI and Next.js to automate college transfer workflows, course equivalency matching, admission letter parsing, and multilingual document translation.",
      "Powered a 4-step matching pipeline (pgvector similarity search → CIP code matching → Gemini LLM reranking → confidence scoring) on 768-dimensional embeddings across 2,944 seeded US institutions.",
      "Deployed to Render and Vercel with async task processing via Celery and Redis, JWT authentication, and per-user rate limiting on all AI endpoints.",
    ],
    link: "https://college-transfer-app.vercel.app",
    linkLabel: "College Transfer App",
  },
  {
    id: "neural-pathway",
    title: "Neural Pathway Simulation",
    context: "Python · FastAPI · SQLAlchemy · NetworkX · Three.js · 2026",
    impact: "EC50/Hill pharmacodynamic models with an interactive Three.js brain",
    bullets: [
      "Built a neuropharmacology simulation platform using EC50 and Hill pharmacodynamic models.",
      "Implemented graph-based pathway propagation to model receptor interactions, neurotransmitter effects, and dose-response behavior.",
      "Structured biological inputs, model outputs, and interactive visualization components for testing and analysis.",
    ],
    link: "https://neuro-sim-rghosh12s-projects.vercel.app/",
    linkLabel: "Live Demo",
  },
] as const;

export const miniProjects = [
  {
    id: "moba",
    title: "MoBa",
    context: "AWS PartyRock · AI App",
    year: 2026,
    description:
      "An AI-powered cafe drink recommendation app built on AWS PartyRock. Helps users quickly choose boba or cafe drinks based on mood, weather, flavor preferences, caffeine level, and add-ons. Generates personalised drink recommendations, cafe suggestions, customisation tips, and drink visuals before purchase.",
    link: "https://partyrock.aws/u/rghosh/ut6Ry2FYD/MoBa",
    linkLabel: "Try MoBa on AWS PartyRock",
  },
] as const;

export const hackathonProjects = [
  {
    id: "carta-clara",
    title: "Carta Clara",
    award: "🏆 2nd Place",
    event: "Seattle University × University of Washington AWS Hacks 2026",
    description:
      "A native iPhone app that turns frightening English mail — immigration notices, court letters, suspected scams — into a plain summary in Spanish or English, a deadline, a scam check, and a path to a free lawyer. The user picks the output language right after the splash screen, before the camera opens, so every subsequent screen renders in that language. It never gives legal advice; it refuses, visibly, whenever a question crosses that line.",
    tagline: null,
    link: "https://github.com/alexpicon/carta-clara-awshacks",
    linkLabel: "GitHub",
    tools: [
      { name: "Swift", icon: "swift", website: "https://www.swift.org/" },
      { name: "AWS S3", icon: "amazons3", website: "https://aws.amazon.com/s3/" },
      { name: "AWS Lambda", image: "/logos/aws-lambda.png", website: "https://aws.amazon.com/lambda/" },
      { name: "AWS DynamoDB", image: "/logos/aws-dynamodb.png", website: "https://aws.amazon.com/dynamodb/" },
    ],
  },
  {
    id: "seaside",
    title: "Seaside",
    award: "🏆 Special Mention · Top 10",
    event: "CascadiaJS Hackathon 2026",
    description:
      "A simulation environment that places 400+ AI agents in the city of Seattle. Each agent has a name, personality, job, home address, and daily routine. Every day, an LLM plans their entire schedule based on who they are and what's happening in the world around them. Used to test product placement across the city with agents built from scraped LinkedIn profiles.",
    tagline: null,
    link: "https://seaside-opal.vercel.app/",
    linkLabel: "Live Demo",
    tools: [
      { name: "Next.js", image: "/logos/nextjs.png", website: "https://nextjs.org/" },
      { name: "Amazon Kiro", image: "/logos/apify.png", website: "https://kiro.dev/enterprise/" },
      { name: "Box", image: "/logos/box.png", website: "https://account.box.com/login" },
      { name: "Apify", image: "/logos/amazon-kiro.png", website: "https://apify.com/" },
    ],
  },
] as const;

/** Research posters and abstracts. `file` is served from /public, so it is also the direct share link. */
export const posters = [
  {
    id: "biological-semiconductors",
    kind: "Poster",
    title: "Engineering Biological Semiconductors Across Molecular Scales",
    authors: "R. Ghosh",
    year: 2026,
    file: "/posters/engineering-biological-semiconductors.pdf",
  },
  {
    id: "microbes-to-minerals",
    kind: "Abstract",
    title: "From Microbes to Minerals: Tracking Carbon Capture with Stable Isotopes",
    authors: "Prosenjit Ghosh, Arya C.F., Rupak Ghosh",
    year: 2026,
    file: "/abstracts/microbes-to-minerals.pdf",
  },
  {
    id: "urban-wildlife-camera-traps",
    kind: "Poster",
    title: "Integrating Community Wildlife Reports with Camera Trap Data of Urban Wildlife in the Greater Seattle Area",
    authors: "R. Ghosh, M. J. Jordan",
    year: 2025,
    file: "/posters/urban-wildlife-camera-traps.pdf",
    image: "/posters/urban-wildlife-camera-traps.jpg",
  },
] as const;

// ----------------------------------------------------------------

export const awards = [
  {
    name: "University Honors Program — Innovations",
    detail: "2023–2026 · Seattle University",
    description:
      "Emphasizes intellectual, cultural, and artistic innovations, with courses in philosophy, history, and ethics on their historical contexts and implications for society and values.",
  },
  {
    name: "Redhawk Venture Lab — Cohort I (LabStrata)",
    detail: "$5,000 · 1 of 150 applicants",
    description:
      "Selected by the Seattle University Entrepreneurship and Innovation Center to build LabStrata, AI-powered wet-lab management and optimization software.",
  },
  {
    name: "Dean's List — College of Science and Engineering",
    detail: "4× · Winter 2024, Fall 2024, Winter 2026, Spring 2026",
    description: null,
  },
  {
    name: "Achievement Scholarship",
    detail: "$31,500 · 2023–2027",
    description: null,
  },
  {
    name: "Frank & Anne West Scholarship",
    detail: "$6,400 · 2023–2024",
    description: null,
  },
  {
    name: "Honors Program Scholarship",
    detail: "$1,800 · 2023–2027",
    description: null,
  },
] as const;

// ----------------------------------------------------------------

export const certifications = [
  {
    name: "INSIGHT REACH Program Scholar",
    issuer: null,
    date: null,
  },
  {
    name: "AWS AI & ML Scholar",
    issuer: "Amazon Web Services",
    date: null,
  },
  {
    name: "Thermo Fisher Scientific — Genetic Sciences Job Simulation",
    issuer: "Thermo Fisher Scientific",
    date: null,
  },
] as const;

// ----------------------------------------------------------------

export const volunteering = [
  {
    role: "Student Mentor",
    org: "University Honors",
    dept: "Seattle University College of Arts and Sciences",
  },
  {
    role: "Student Advisory Board",
    org: "Seattle University College of Science and Engineering",
    dept: null,
  },
] as const;

// ----------------------------------------------------------------
// Derived helpers used by the UI

export type Experience = (typeof experience)[number];
export type ProjectTool = {
  name: string;
  website: string;
  image?: string;
  icon?: string;
};
export type ResearchProject = (typeof researchProjects)[number];
export type PersonalProject = (typeof personalProjects)[number];
export type HackathonProject = (typeof hackathonProjects)[number];
export type Poster = (typeof posters)[number];
