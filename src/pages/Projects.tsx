import Navbar from "@/components/Navbar";

const projectCards = [
  {
    title: "Mental-Health Lens",
    description: "Depression Detection and Sentiment Score Dashboard",
    features: [
      "Risk severity indicators",
      "Predictive ML status readout",
      "Full-stack data integration",
    ],
    tech: ["React", "Node.js", "Python (ML)"],
  },
  {
    title: "Nirmaan UI",
    description: "React Component Library with Code Export",
    features: [
      "Exportable code snippets",
      "Middleware & Auth integration",
      "Cloudinary image uploads",
    ],
    tech: ["React", "Express.js", "MongoDB"],
  },
  {
    title: "Indian Banking Redesign",
    description: "UI/UX Case Study for Streamlined Flows",
    features: [
      "High-fidelity UI prototype",
      "User flow optimization",
      "Multi-screen design system",
    ],
    tech: ["Figma", "UX Design", "Prototyping"],
  },
  {
    title: "Anime Genre Classification",
    description: "ML Model for Content Categorization",
    features: [
      "Dataset cleaning & analysis",
      "Model training with Scikit-Learn",
      "Trend visualization",
    ],
    tech: ["Python", "NumPy", "Pandas"],
  },
] as const;

const Projects = () => {
  return (
    <div className="min-h-screen bg-[#F5EFE6]">
      <Navbar />

      <main className="px-6 pb-16 pt-4 sm:px-8 lg:px-0">
        <section
          className="mx-auto w-full max-w-[1120px]"
          aria-label="Projects grid"
        >
          <h1 className="font-body text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold tracking-[0.01em] text-[#3f2b1c]">
            Projects
          </h1>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projectCards.map((card) => (
              <article
                key={card.title}
                className="flex h-[320px] flex-col rounded-2xl border border-[#6f4d33] bg-gradient-to-b from-[#fbf7f1] to-[#eadfce] p-5 shadow-[0_8px_0_rgba(91,63,41,0.22),0_16px_20px_rgba(91,63,41,0.16)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_10px_0_rgba(91,63,41,0.24),0_18px_24px_rgba(91,63,41,0.2)] sm:h-[340px] md:p-6"
              >
                <div className="space-y-4">
                  <h2 className="font-body text-[clamp(1.3rem,2.1vw,1.68rem)] font-semibold leading-tight text-[#3f2b1c]">
                    {card.title}
                  </h2>
                  <p className="font-body text-[clamp(0.96rem,1.15vw,1.02rem)] font-normal leading-relaxed text-[#5b3f29]">
                    {card.description}
                  </p>

                  <div>
                    <p className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-[#5b3f29]/85">
                      Key Features
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 font-body text-sm leading-relaxed text-[#4b3322]">
                      {card.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {card.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#6f4d33] bg-[#6f4d33] px-2.5 py-1 font-body text-xs font-medium tracking-[0.03em] text-[#f7f0e5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Projects;
