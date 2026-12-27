const services = [
  {
    title: "Web & full-stack apps",
    description: "Turning complex requirements into interactive Next.js, React and Express web applications.",
    icon: <><rect x="2.5" y="4" width="19" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  },
  {
    title: "Databases & APIs",
    description: "Designing clean relational schemas with PostgreSQL and Prisma ORM, served through RESTful APIs.",
    icon: <><ellipse cx="12" cy="5.5" rx="8.5" ry="3" /><path d="M3.5 5.5v13c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3v-13M3.5 12c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3" /></>,
  },
  {
    title: "Cloud & DevOps",
    description: "Packaging apps in multi-stage Docker containers and shipping them through automated CI/CD pipelines.",
    icon: <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />,
  },
  {
    title: "AI & machine learning",
    description: "Developing predictive models, data pipelines and computer vision algorithms with Python.",
    icon: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v3.4M12 18.1v3.4M2.5 12h3.4M18.1 12h3.4M5.3 5.3l2.4 2.4M16.3 16.3l2.4 2.4M5.3 18.7l2.4-2.4M16.3 7.7l2.4-2.4" /></>,
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <div className="reveal flex flex-col items-center text-center">
          <h2 className="title max-w-[17em]">I turn ideas into working software, from first sketch to deployment.</h2>
          <p className="tag mt-7">Services</p>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon }) => (
            <li key={title} className="service reveal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-9 text-ink">
                {icon}
              </svg>
              <h3 className="mt-5 text-xl font-bold leading-tight text-ink">{title}</h3>
              <p className="mt-2.5 max-w-xs leading-relaxed">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
