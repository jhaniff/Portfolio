// Single source of truth for site content. Mirrors Joshua-Hanif-Resume.pdf.

export const PROFILE = {
  name: "Joshua Hanif",
  handle: "jhaniff",
  title: "Software Engineer",
  role: "Software QA Engineer",
  company: "IBM",
  email: "hanifjoshua1@gmail.com",
  location: "Bedford, Nova Scotia",
  github: "https://github.com/jhaniff",
  linkedin: "https://www.linkedin.com/in/joshua-hanif",
  siteUrl: "https://jhaniff.github.io/Portfolio",
};

const publicUrl = process.env.PUBLIC_URL || "";

export const resumeHref = `${publicUrl}/HanifResume.pdf`;
export const resumeLinkProps = {
  href: resumeHref,
  download: "Joshua-Hanif-Resume.pdf",
  type: "application/pdf",
};
export const profileImageSrc = `${publicUrl}/profile.jpg`;

export const education = {
  school: "York University",
  degree: "B.Eng., Honours Software Engineering",
  dates: "Sep 2020 – Dec 2025",
  location: "Toronto, Ontario",
  coursework: [
    "Data Structures & Algorithms",
    "Software Design",
    "Database Design",
    "Operating Systems",
    "User Interfaces",
    "Object-Oriented Programming",
  ],
};

export const credentials = [
  { label: "ISTQB Certified Tester", detail: "Earned through IBM's Quality Engineering track" },
  { label: "Government of Canada Reliability Status", detail: "Security clearance · 2026" },
];

export const experience = [
  {
    id: "ibm",
    hash: "4f1c9e2",
    company: "IBM",
    title: "Software QA Engineer",
    dates: "Jun 2026 – Present",
    location: "Bedford, Nova Scotia",
    current: true,
    highlight: { value: "GoC", label: "Phoenix pay replacement" },
    summary:
      "Testing the Government of Canada system that replaces the federal Phoenix pay platform.",
    bullets: [
      "Assigned to a Government of Canada pay modernization engagement, supporting the testing phase of the system that replaces the federal Phoenix pay platform.",
      "Automating functional and regression tests for payroll workflows with Selenium and Java ahead of production release.",
      "Logging, triaging, and verifying defects in Jira across test cycles as part of an Agile QA team.",
      "Selected for IBM's Quality Engineering track at its Client Innovation Center and earned the ISTQB Certified Tester certification.",
    ],
    tech: ["Selenium", "Java", "Jira", "ISTQB", "Agile"],
  },
  {
    id: "blaise",
    hash: "b7a20d5",
    company: "Blaise Transit",
    title: "Software QA Analyst Intern",
    dates: "Jan 2026 – May 2026",
    location: "Montreal, Quebec",
    highlight: { value: "−90%", label: "manual regression time" },
    summary:
      "Built the test automation framework and an AI-driven triage workflow for a transit dispatching platform.",
    bullets: [
      "Designed and built a TypeScript test automation framework with Playwright and Appium to validate critical dispatching algorithms and core user flows, cutting manual regression time by 90%.",
      "Built an AI-driven triage workflow triggered by regression pipeline failures: agents analyze failure logs, debug with Playwright MCP, then fix broken tests or file bug tickets for real defects.",
      "Wrote the iOS and Android testing roadmap with Appium, flagging blockers like iOS provisioning and React Native selector limits, and defining mitigations for the engineering team.",
      "Solved test-data isolation in a shared staging environment with dynamic user namespacing and automated API cleanup scripts.",
    ],
    tech: ["TypeScript", "Playwright", "Appium", "Playwright MCP", "AI agents"],
  },
  {
    id: "jci",
    hash: "0e93c71",
    company: "Johnson Controls",
    title: "Software Automation Developer (Co-op)",
    dates: "Jun 2022 – Sep 2023",
    location: "Toronto, Ontario",
    highlight: { value: "−30%", label: "flaky test failures" },
    summary:
      "Owned end-to-end automation for security devices, web portals, and mobile apps.",
    bullets: [
      "Designed and implemented an end-to-end test automation framework in Java with Selenium, Appium, and TestNG, reducing flaky test failures by 30%.",
      "Built and maintained Jenkins CI pipelines for integration, test execution, and reporting, then debugged and optimized existing ones.",
      "Built an Appium automation framework for the Flutter-based iOS Installer App, cutting manual testing time.",
      "Led feature testing across security system devices, web portals, and Android apps, and championed new automated cases to broaden regression coverage.",
    ],
    tech: ["Java", "Selenium", "Appium", "TestNG", "Jenkins"],
  },
];

export const projects = [
  {
    id: "yumeet",
    name: "yuMeet",
    tagline: "Realtime social app for university students",
    year: "2025",
    featured: true,
    problem:
      "York University students were splitting campus life across Discord, group chats, and email, with no single place for events, messaging, and discovery.",
    solution:
      "Full-stack delivery: React Native clients, Express microservices, JWT-authenticated REST APIs, WebSocket chat with BullMQ, and Redis caching, deployed with Docker on DigitalOcean Kubernetes via CI/CD.",
    metric: { value: "40%", label: "faster responses with Redis caching" },
    badges: ["App Store", "Google Play"],
    tech: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "WebSockets",
      "Docker",
      "Kubernetes",
    ],
    deepDivePath: "/portfolio/yumeet",
  },
  {
    id: "salonai",
    name: "SalonAI",
    tagline: "LLaMA-powered recommendations for salons",
    year: "2025",
    problem:
      "Stylists kept client history in spreadsheets and email, so recommendations felt generic and booking follow-up was manual.",
    solution:
      "A Next.js + Flask platform around a fine-tuned LLaMA model, with Redis caching, PostgreSQL, and automated scheduling APIs in Docker.",
    metric: { value: "60%", label: "less booking follow-up" },
    tech: ["Next.js", "Flask", "Python", "LLaMA", "Redis", "PostgreSQL", "Docker"],
    deepDivePath: "/portfolio/salonai",
  },
  {
    id: "automation",
    name: "Enterprise QA Automation",
    tagline: "Unified regression for security platforms",
    year: "2022–23",
    problem:
      "Johnson Controls security releases stalled on fragmented scripts and multi-day manual regression across firmware, web, and mobile.",
    solution:
      "Unified Selenium, Appium, TestNG, and Cypress into shared page-object libraries, parallelized in Jenkins across browsers and devices.",
    metric: { value: "120+", label: "scenarios running in CI" },
    tech: ["Java", "Selenium", "Appium", "Cypress", "TestNG", "Jenkins"],
    deepDivePath: "/portfolio/automation",
  },
];

export const skillGroups = [
  {
    id: "qa",
    title: "Testing & QA",
    items: ["Playwright", "Selenium", "Appium", "Cypress", "JUnit", "TestNG", "Jira", "qTest", "Zephyr", "TestRail"],
  },
  {
    id: "languages",
    title: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "Python", "C/C++", "SQL", "Bash", "Swift", "HTML/CSS"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Data",
    items: ["React", "React Native", "Next.js", "Node.js", "Express", "Flask", "SwiftUI", "PostgreSQL", "Redis"],
  },
  {
    id: "devops",
    title: "DevOps & Platforms",
    items: ["Docker", "Kubernetes", "Jenkins", "Git", "Linux", "DigitalOcean"],
  },
];

/** Where a given skill shows up across experience and projects. */
export const usedIn = (skill) => {
  const key = skill.toLowerCase();
  const jobs = experience
    .filter((job) => job.tech.some((t) => t.toLowerCase() === key))
    .map((job) => ({ label: job.company, kind: "work" }));
  const builds = projects
    .filter((p) => p.tech.some((t) => t.toLowerCase() === key))
    .map((p) => ({ label: p.name, kind: "project", path: p.deepDivePath }));
  return [...jobs, ...builds];
};

export const navSections = [
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
  { label: "Skills", hash: "skills" },
  { label: "Contact", hash: "contact" },
];

/** Lines shown by the animated test-runner in the hero. */
export const heroSpecs = [
  { suite: "education", title: "graduates B.Eng. Software Engineering @ York University", ms: 412 },
  { suite: "ibm", title: "automates payroll regression for the Phoenix pay replacement", ms: 1290 },
  { suite: "ibm", title: "holds ISTQB Certified Tester + GoC Reliability Status", ms: 233 },
  { suite: "blaise", title: "cuts manual regression time by 90%", ms: 874 },
  { suite: "blaise", title: "triages CI failures with AI agents + Playwright MCP", ms: 1532 },
  { suite: "jci", title: "reduces flaky test failures by 30%", ms: 668 },
  { suite: "yumeet", title: "ships to the App Store and Google Play", ms: 951 },
  { suite: "yumeet", title: "serves responses 40% faster with Redis", ms: 307 },
];
