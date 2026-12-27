// All site content lives here. Edit freely.
// Job and project facts follow the December 2026 resume: keep the two in step.
const ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

export const profile = {
  name: "Gayathri",
  fullName: "Gayathri Gnanaprakash",
  roles: ["Frontend Developer", "React & Next.js Engineer", "Full-Stack Software Engineer"],
  intro:
    "Software engineer with 4+ years of experience building responsive, production-ready web apps with React, Next.js and TypeScript, from multi-tenant cybersecurity SaaS to insurance platforms.",
  email: "gayathri.tn.1994@gmail.com",
  github: "https://github.com/Gayugai3",
  linkedin: "https://linkedin.com/in/gayathri-fsd",
  contact:
    "I'm looking for Frontend Engineer, React Developer, Next.js Developer and Full-Stack Software Engineer roles. Based in Trichy, Tamil Nadu, and willing to work abroad, mainly in the United Arab Emirates, with employer-sponsored relocation. Available to join in 90 days.",
  location: "Trichy, Tamil Nadu, India",
  abroad: "Willing to work abroad, mainly UAE",
  notice: "Available to join in 90 days", // also in `contact` above
  cv: "/Gayathri-Gnanaprakash-CV.pdf", // file in /public; replace it to update the CV
};

export const about = {
  heading: "Turning Ideas Into Production Reality",
  text: "I'm a software engineer with 4+ years of experience across cybersecurity, insurance and education.",
  // three points, in the same order as the scenes in Illustrations.tsx
  points: [
    { title: "I build", text: "Enterprise interfaces in React, Next.js, TypeScript and Redux, working with GraphQL, Node.js and AWS." },
    { title: "I improve", text: "API integrations, access controls and performance, like taking VAPT findings from approximately 400 database queries to 2." },
    { title: "I explain", text: "I taught computer science before engineering, and I still love making hard things simple." },
  ],
};

export type Job = { role: string; company: string; period: string; place: string; groups: { title?: string; url?: string; points: string[] }[] };
export const experience: Job[] = [
  {
    role: "Software Engineer, Frontend / Full-Stack", company: "vCyberiz", period: "Nov 2025 – Present", place: "Remote, India",
    groups: [
      { title: "CYONIX.ai: Multi-Tenant Cybersecurity SaaS", url: "https://cyonix.ai", points: [
        "Designed and developed production-ready governance and cybersecurity modules in Next.js, React and TypeScript.",
        "Implemented Asset Management, Risk Register, bulk Excel imports, Cyber Risk Quantification dashboards, cross-module audit logs and subscription-based feature access.",
        "Developed the VAPT console from prototype to production, integrating GraphQL APIs for assessments, asset inventory, findings and dashboards.",
        "Reduced VAPT findings retrieval from approximately 400 database queries to 2 batched queries; implemented tenant-scoped RBAC and secure evidence uploads.",
        "Integrated AI Copilot functionality, SSO and tenant-aware workflows.",
        "Contributed to the CYONIX.ai marketing website: AWS-backed contact forms, transactional emails, technical SEO and GA4 analytics.",
      ] },
      { title: "vCyberiz.com: Corporate Website & Admin Portal", url: "https://vcyberiz.com", points: [
        "Maintained the production website and upgraded it to Next.js 16, using React, TypeScript, Tailwind CSS and Supabase.",
        "Integrated the Zoho Recruit ATS and enhanced the admin CMS with draft previews, publishing improvements and automatic content refresh.",
        "Delivered an Invicti webinar campaign: landing page, homepage promotion, Resources navigation entry and a reusable registration popup.",
      ] },
    ],
  },
  {
    role: "React Developer", company: "KGiSL", period: "May 2024 – Oct 2025", place: "Coimbatore, India",
    groups: [{ points: [
      "Developed responsive insurance application interfaces with React.js, Redux and Material UI.",
      "Worked on the Tesla Car Insurance, Kurnia, AmAssurance, Liberty and MediGuard projects: feature development, reusable UI components and enhancements.",
      "Integrated frontend components with backend APIs and supported Malaysia-based user acceptance testing (UAT).",
      "Resolved UI defects and supported responsive design and production issue resolution.",
    ] }],
  },
  {
    role: "Software Developer", company: "Grids and Guides", period: "Mar 2023 – Mar 2024", place: "Remote, India",
    groups: [{ points: [
      "Contributed to Vathiyar.AI education platform features, including learning content and multiple-choice question workflows.",
      "Supported frontend and application integration activities.",
      "Performed Angular unit testing with Jasmine and Karma, alongside debugging and feature enhancements.",
    ] }],
  },
  {
    role: "Freelance Web Developer", company: "Independent", period: "Feb 2021 – Mar 2023", place: "Remote",
    groups: [{ points: [
      "Developed and customised responsive web interfaces based on project requirements.",
      "Built reusable React components and translated design mockups into responsive interfaces.",
      "Built a real-time chat application with Socket.IO.",
    ] }],
  },
];

// Proficiency numbers are self-assessed: adjust to taste.
export type Skill = { name: string; icon: string; level: number; group: "Frontend" | "Backend" | "Cloud & Data" };
export const skills: Skill[] = [
  { name: "React", icon: `${ICON}/react/react-original.svg`, level: 92, group: "Frontend" },
  { name: "Next.js", icon: `${ICON}/nextjs/nextjs-original.svg`, level: 90, group: "Frontend" },
  { name: "TypeScript", icon: `${ICON}/typescript/typescript-original.svg`, level: 88, group: "Frontend" },
  { name: "JavaScript", icon: `${ICON}/javascript/javascript-original.svg`, level: 92, group: "Frontend" },
  { name: "Tailwind CSS", icon: `${ICON}/tailwindcss/tailwindcss-original.svg`, level: 90, group: "Frontend" },
  { name: "Redux", icon: `${ICON}/redux/redux-original.svg`, level: 85, group: "Frontend" },
  { name: "Material UI", icon: `${ICON}/materialui/materialui-original.svg`, level: 85, group: "Frontend" },
  { name: "Angular", icon: `${ICON}/angular/angular-original.svg`, level: 65, group: "Frontend" },
  { name: "Node.js", icon: `${ICON}/nodejs/nodejs-original.svg`, level: 78, group: "Backend" },
  { name: "NestJS", icon: `${ICON}/nestjs/nestjs-original.svg`, level: 70, group: "Backend" },
  { name: "GraphQL", icon: `${ICON}/graphql/graphql-plain.svg`, level: 82, group: "Backend" },
  { name: "Supabase", icon: `${ICON}/supabase/supabase-original.svg`, level: 75, group: "Backend" },
  { name: "Socket.IO", icon: `${ICON}/socketio/socketio-original.svg`, level: 68, group: "Backend" },
  { name: "AWS", icon: `${ICON}/amazonwebservices/amazonwebservices-original-wordmark.svg`, level: 72, group: "Cloud & Data" },
  { name: "PostgreSQL", icon: `${ICON}/postgresql/postgresql-original.svg`, level: 72, group: "Cloud & Data" },
  { name: "MongoDB", icon: `${ICON}/mongodb/mongodb-original.svg`, level: 70, group: "Cloud & Data" },
  { name: "MySQL", icon: `${ICON}/mysql/mysql-original.svg`, level: 68, group: "Cloud & Data" },
  { name: "Git", icon: `${ICON}/git/git-original.svg`, level: 88, group: "Cloud & Data" },
];

export type Project = { title: string; tagline: string; desc: string; tags: string[]; url?: string; points: string[]; metric: string };
export const projects: Project[] = [
  { title: "CYONIX.ai", tagline: "vCyberiz · Multi-tenant cybersecurity SaaS", metric: "~400 → 2 queries for VAPT findings",
    desc: "Governance and cybersecurity modules, risk dashboards, and a VAPT console developed from prototype to production.",
    tags: ["Next.js", "React", "TypeScript", "GraphQL", "AWS", "RBAC", "SSO"], url: "https://cyonix.ai",
    points: experience[0].groups[0].points },
  { title: "vCyberiz.com", tagline: "vCyberiz · Corporate website & admin portal", metric: "Upgraded to Next.js 16",
    desc: "Website maintenance and upgrade, Zoho Recruit ATS integration and admin CMS improvements.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"], url: "https://vcyberiz.com",
    points: experience[0].groups[1].points },
  { title: "Insurance Platforms", tagline: "KGiSL · Insurance applications", metric: "5 insurance projects",
    desc: "Responsive interfaces for Tesla Car Insurance, Kurnia, AmAssurance, Liberty and MediGuard.",
    tags: ["React", "Redux", "Material UI"], points: experience[1].groups[0].points },
  { title: "Vathiyar.AI", tagline: "Grids and Guides · Education platform", metric: "Learning content & MCQs",
    desc: "Learning content and multiple-choice question workflows, plus Angular unit testing.",
    tags: ["Angular", "Jasmine", "Karma"], points: experience[2].groups[0].points },
  { title: "Invicti Webinar Campaign", tagline: "vCyberiz · Campaign on vCyberiz.com", metric: "Landing page to registration",
    desc: "A webinar campaign delivered on the vCyberiz corporate website.",
    tags: ["Next.js", "React", "TypeScript"],
    points: ["Webinar landing page.", "Homepage promotion.", "Resources navigation entry.", "Reusable registration popup."] },
  { title: "Freelance Projects", tagline: "Independent · Feb 2021 – Mar 2023", metric: "2 years freelancing",
    desc: "Responsive web interfaces built around each project's requirements.",
    tags: ["React", "JavaScript", "HTML", "CSS", "Socket.IO"], points: experience[3].groups[0].points },
];

// Oldest first: shown as a left-to-right path.
export const credentials = [
  { title: "B.Sc. Information Technology", org: "Subbalakshmi Lakshmipathy College", date: "2012 – 2015", kind: "Degree" },
  { title: "M.Sc. Information Technology", org: "Lady Doak College", date: "2015 – 2017", kind: "Degree" },
  { title: "B.Ed. Computer Science", org: "Annai Fathima College of Education", date: "Jul 2018 – Apr 2020", kind: "Degree" },
  { title: "Computer Science Teacher", org: "Yadava School", date: "2018 – 2019", kind: "Teaching" },
  { title: "AWS and Node.js", org: "GUVI", date: "Jul 2023", kind: "Certificate" },
  { title: "MERN Full Stack Development", org: "GUVI", date: "", kind: "Certificate" },
  { title: "Coding & IoT Tutor", org: "WizKlub", date: "Aug – Dec 2023", kind: "Teaching" },
  { title: "Full Stack Development (FSD 101)", org: "HCL GUVI", date: "Nov 2023", kind: "Certificate" },
  { title: "AI Tools Workshop", org: "Be10x", date: "Apr 2025", kind: "Certificate" },
  { title: "Foundation of AI", org: "House of Edtech", date: "Oct 2025", kind: "Certificate" },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
