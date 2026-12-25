const services = [
  {
    title: "Web & full-stack apps",
    description: "Turning complex requirements into interactive Next.js, React and Express web applications.",
  },
  {
    title: "Databases & APIs",
    description: "Designing clean relational schemas with PostgreSQL and Prisma ORM, served through RESTful APIs.",
  },
  {
    title: "Cloud & DevOps",
    description: "Packaging apps in multi-stage Docker containers and shipping them through automated CI/CD pipelines.",
  },
  {
    title: "AI & machine learning",
    description: "Developing predictive models, data pipelines and computer vision algorithms with Python.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <h2 className="title">Services</h2>
        <ul className="mt-10 border-b border-line lg:mt-16">
          {services.map(({ title, description }) => (
            <li key={title} className="service grid items-center gap-x-12 gap-y-2 border-t border-line py-8 lg:grid-cols-[1.3fr_1fr] lg:py-10">
              <h3 className="text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl">{title}</h3>
              <p className="leading-relaxed">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
