/** Original wording. Anything saved on the admin "Site Content" page replaces it. */
export const DEFAULT_CONTENT = {
  email: "tharushasangeeth034@gmail.com",
  linkedin: "https://www.linkedin.com/in/tharusha-sangeeth-3b2665306/",
  github: "https://github.com/Tharusha2002-s",

  heroTitle: "Building full-stack web products, from database to browser.",
  heroText: "Full-stack developer and Software Engineering undergraduate in Sri Lanka.",
  heroButton: "Connect on LinkedIn",

  servicesTitle: "I turn ideas into working software, from first sketch to deployment.",
  service1Title: "Web & full-stack apps",
  service1Text: "Turning complex requirements into interactive Next.js, React and Express web applications.",
  service2Title: "Databases & APIs",
  service2Text: "Designing clean relational schemas with PostgreSQL and Prisma ORM, served through RESTful APIs.",
  service3Title: "Cloud & DevOps",
  service3Text: "Packaging apps in multi-stage Docker containers and shipping them through automated CI/CD pipelines.",
  service4Title: "AI & machine learning",
  service4Text: "Developing predictive models, data pipelines and computer vision algorithms with Python.",

  projectsTitle: "Selected work, designed and built end to end.",

  aboutTitle: "About me",
  aboutText:
    "I'm a Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka. I build scalable web applications with Next.js, TypeScript and Docker, while diving deep into AI and machine learning with Python.\n\nMy engineering journey is driven by practical problem-solving, from TitanCore, a platform for a construction company, to RoadAware, which helps citizens report road hazards.",
  factEducation: "BSc (Hons) in Software Engineering, expected 2027",
  factFocus: "Full-stack architecture and AI/ML",
  factLocation: "Sri Lanka (GMT+5:30)",
  factStatus: "Available for internships and projects",

  skillsTitle: "Skills",

  contactTitle: "Tell me about your next project",
  contactText:
    "Have an open software engineering role, a collaboration inquiry, or a question? Send a message or reach out directly.",

  resumeHeadline: "Software Engineering undergraduate, full-stack developer and aspiring AI/ML engineer",
  resumeLocation: "Sri Lanka",
  resumeSummary:
    "Passionate and detail-oriented Software Engineering undergraduate with hands-on experience in developing full-stack web applications using Next.js, React, Node.js, and TypeScript. Adept at building performant architectures, intuitive user interfaces, and robust backend APIs. Actively expanding into AI & Machine Learning engineering with Python, deep learning algorithms, and cloud-native DevOps architectures.",
  resumeDegree: "BSc (Hons) in Software Engineering",
  resumeSchool: "Sabaragamuwa University of Sri Lanka, Faculty of Computing. Expected 2027.",
  resumeCoursework:
    "Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Software Architecture, Web Application Development, Operating Systems.",

  seoDescription:
    "Tharusha Sangeeth is a Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka who builds full-stack web applications with Next.js, Node.js and PostgreSQL.",
};

export type ContentKey = keyof typeof DEFAULT_CONTENT;
export type SiteContent = Record<ContentKey, string>;

/** Fills every text that has not been edited with its original wording. */
export function withDefaults(saved: Partial<SiteContent> = {}): SiteContent {
  const content = { ...DEFAULT_CONTENT };
  for (const key of Object.keys(content) as ContentKey[]) content[key] = saved[key]?.trim() || content[key];
  return content;
}
