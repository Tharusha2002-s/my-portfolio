const services = [
  {
    title: "Web and full-stack apps",
    description: "Turning complex requirements into interactive Next.js, React and Express web applications.",
  },
  {
    title: "Databases and APIs",
    description: "Designing clean relational schemas with PostgreSQL and Prisma ORM, served through RESTful APIs.",
  },
  {
    title: "Cloud and DevOps",
    description: "Packaging apps in multi-stage Docker containers and shipping them through automated CI/CD pipelines.",
  },
  {
    title: "AI and machine learning",
    description: "Developing predictive models, data pipelines and computer vision algorithms with Python.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section border-t border-line">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="section-title lg:sticky lg:top-28 lg:self-start">What I can help you build</h2>
        <ul>
          {services.map((service) => (
            <li
              key={service.title}
              className="reveal group grid gap-x-8 gap-y-2 border-t border-line py-7 transition-colors first:border-t-0 first:pt-1 sm:grid-cols-2"
            >
              <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                {service.title}
              </h3>
              <p className="leading-relaxed">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
