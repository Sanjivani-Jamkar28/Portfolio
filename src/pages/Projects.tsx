import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import bankingApp from "@/assets/banking-app.png";
import animeMl from "@/assets/anime-ml.png";
import mentalHealthLens from "@/assets/mental-health-lens.png";
import nirmaanUi from "@/assets/nirmaan-ui.png";
import schedulyCover from "@/assets/Scheduly_Home_Page.png";

type Project = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  detail: string;
  highlights: string[];
  tags: string[];
  layout: "horizontal" | "vertical";
  route: string;
};

const projects: Project[] = [
  {
    id: "nirmaan-ui",
    title: "Nirmaan UI",
    subtitle: "React Component Library & UI System",
    image: nirmaanUi,
    alt: "Nirmaan UI desktop screenshot",
    detail:
      "A collaborative, export-ready React component library that empowers administrators and users to create, save, and manage reusable UI elements. The platform features a personalized dashboard where developers can easily toggle component visibility. This allows users to keep specific designs private for internal use or share them publicly to accelerate community-driven development during fast-paced hackathons.",
    highlights: [
      "React Component Library",
      "Role-Based Access (Admin/User)",
      "Public & Private Visibility",
      "Centralized User Dashboard",
    ],
    tags: ["React", "TypeScript", "Tailwind"],
    layout: "horizontal",
    route: "/projects/nirmaan",
  },
  {
    id: "mental-health-lens",
    title: "Mental-Health Lens",
    subtitle: "Depression Detection & Sentiment Dashboard",
    image: mentalHealthLens,
    alt: "Mental-Health Lens dashboard screenshot",
    detail:
      "An automated, patient-focused self-screening platform designed to analyze user journal entries and track mental well-being over time. Powered by the MentalRoBERTa architecture, the system performs multi-class classification across the nine core DSM-5 symptoms to generate accurate severity scores. It provides users with a comprehensive, transparent dashboard to securely review their screening history and mental health progression.",
    highlights: [
      "MentalRoBERTa Architecture",
      "DSM-5 Multi-Class Classification",
      "Journal Analysis Engine",
      "Patient-Centric Dashboard",
    ],
    tags: ["React", "Node.js", "Python (ML)"],
    layout: "horizontal",
    route: "/projects/mental-health",
  },
  {
    id: "anime-ml",
    title: "Anime ML",
    subtitle: "Content Grouping & Classification Interface",
    image: animeMl,
    alt: "Anime ML classification dashboard screenshot",
    detail:
      "A sophisticated machine learning pipeline developed to automate multi-label genre classification for anime titles using a dataset of 2,851 entries. The project addresses high-dimensional feature spaces by integrating structural metadata with natural language tags. Utilizing PCA for dimensionality reduction and SMOTE for class imbalance, the optimized Logistic Regression model achieved a robust 92.61% accuracy.",
    highlights: [
      "Multi-Label Classification",
      "Logistic Regression & Random Forest",
      "PCA Dimensionality Reduction",
      "SMOTE Resampling",
    ],
    tags: ["React", "PyTorch", "Flask"],
    layout: "horizontal",
    route: "/projects/anime",
  },
  {
    id: "banking-app",
    title: "Banking Redesign",
    subtitle: "Mobile-First Financial Experience",
    image: bankingApp,
    alt: "Indian Banking Redesign mobile screen prototype",
    detail:
      "A streamlined user flow for modern banking with a high-contrast data hierarchy. Focused on flow simplification and a clinical-organic UI for enhanced financial clarity.",
    highlights: [
      "Flow simplification",
      "Data-dense hierarchy",
      "Clinical-organic UI",
    ],
    tags: ["React Native", "Figma", "FinTech"],
    layout: "vertical",
    route: "/projects/banking",
  },
  {
    id: "scheduly",
    title: "Scheduly",
    subtitle: "User-Centered Timetable Management System",
    image: schedulyCover,
    alt: "Scheduly timetable management system landing page",
    detail:
      "A user-centered timetable management platform built around extensive on-ground user research with students, faculty, and college coordinators. It replaces fragmented WhatsApp updates and outdated PDFs with personalized schedules, automated clash detection, real-time notifications, verified change history, and trackable faculty swap requests.",
    highlights: [
      "Research-Driven Problem Solving",
      "Centralized & Personalized Timetables",
      "Automated Clash Detection",
      "Real-Time Verified Notifications",
      "Trackable Faculty Swap Requests",
    ],
    tags: ["UI/UX Research", "Figma", "React"],
    layout: "horizontal",
    route: "/projects/scheduly",
  },
];

const summaryPositions = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-2 lg:row-start-1 lg:row-span-3",
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-[#F5EFE6]">
      <Navbar />

      <main className="px-6 pb-24 pt-12 sm:px-8 lg:px-0">
        <section
          className="mx-auto w-full max-w-[1240px]"
          aria-label="Projects grid"
        >
          <div className="mb-16 flex flex-col gap-4">
            <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-[-0.02em] leading-tight text-[#3f2b1c]">
              Projects
            </h1>
            <div className="h-0.5 w-16 bg-[#3f2b1c]/10" />
          </div>

          <LayoutGroup id="projects-layout">
            <div className="mt-8 pb-12">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:h-[1450px]">
                {/* Left Stack: 3 Projects */}
                <div className="grid grid-rows-3 gap-10 lg:h-full">
                  {projects.slice(0, 3).map((project) => (
                    <motion.button
                      key={project.id}
                      type="button"
                      layoutId={`card-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="project-slab group relative flex flex-col overflow-hidden text-left"
                      style={{
                        padding: "24px 24px 32px 24px",
                        gap: "20px"
                      }}
                    >
                      <motion.div
                        layoutId={`image-${project.id}`}
                        className="relative aspect-video overflow-hidden rounded-[20px] bg-white border border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.6)]"
                      >
                        <img
                          src={project.image}
                          alt={project.alt}
                          className="h-full w-full object-contain transition-transform duration-1000 group-hover:scale-105"
                        />
                      </motion.div>

                      <div className="flex flex-col px-1">
                        <motion.h2
                          layoutId={`title-${project.id}`}
                          className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold tracking-tight text-[#3f2b1c]"
                        >
                          {project.title}
                        </motion.h2>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Right: Featured Project */}
                <motion.button
                  type="button"
                  layoutId="card-banking-app"
                  onClick={() => setSelectedProject(projects[3])}
                  className="project-slab group relative flex flex-col overflow-hidden text-left lg:h-full"
                  style={{
                    padding: "24px 24px 32px 24px",
                    gap: "20px"
                  }}
                >
                  <motion.div
                    layoutId="image-banking-app"
                    className="relative flex-1 overflow-hidden rounded-[20px] bg-white border border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.6)]"
                  >
                    <img
                      src={projects[3].image}
                      alt={projects[3].alt}
                      className="h-full w-full object-contain transition-transform duration-1000 group-hover:scale-105"
                    />
                  </motion.div>

                  <div className="flex flex-col px-1">
                    <motion.h2
                      layoutId="title-banking-app"
                      className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold tracking-tight text-[#3f2b1c]"
                    >
                      {projects[3].title}
                    </motion.h2>
                  </div>
                </motion.button>
              </div>

              {/* Bottom: Full-Width Bento Project */}
              <motion.button
                type="button"
                layoutId={`card-${projects[4].id}`}
                onClick={() => setSelectedProject(projects[4])}
                className="project-slab group relative mt-12 flex w-full flex-col overflow-hidden text-left"
                style={{
                  padding: "24px 24px 32px 24px",
                  gap: "20px",
                }}
              >
                <motion.div
                  layoutId={`image-${projects[4].id}`}
                  className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden rounded-[20px] bg-white border border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.6)]"
                >
                  <img
                    src={projects[4].image}
                    alt={projects[4].alt}
                    className="h-full w-full object-contain transition-transform duration-1000 group-hover:scale-105"
                  />
                </motion.div>

                <div className="flex flex-col px-1">
                  <motion.h2
                    layoutId={`title-${projects[4].id}`}
                    className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold tracking-tight text-[#3f2b1c]"
                  >
                    {projects[4].title}
                  </motion.h2>
                </div>
              </motion.button>
            </div>
          </LayoutGroup>
        </section>
      </main>

      <AnimatePresence mode="wait">
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              layoutId={`card-${selectedProject.id}`}
              className="relative grid h-[90vh] w-[92%] max-w-7xl grid-cols-1 grid-rows-2 lg:grid-rows-1 overflow-hidden rounded-[48px] bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] lg:grid-cols-[1fr_1.1fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedProject(null)}
                className="absolute right-8 top-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-background text-primary transition-all hover:scale-110 hover:bg-white hover:shadow-xl"
              >
                <X size={24} />
              </button>

              {selectedProject.id === "banking-app" ? (
                <>
                  <div className="flex flex-col bg-white min-h-0 lg:h-full border-b lg:border-b-0 lg:border-r border-[#3f2b1c]/10 items-center justify-center p-8 lg:p-12 overflow-hidden">
                    <motion.div
                      layoutId={`image-${selectedProject.id}`}
                      className="relative flex items-center justify-center w-full h-full"
                    >
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.alt}
                        className="max-h-[75%] max-w-[85%] object-contain shadow-2xl rounded-2xl"
                      />
                    </motion.div>
                  </div>

                  <div className="flex flex-col min-h-0 overflow-y-auto p-12 sm:p-16 lg:p-20 bg-[#F5EFE6]/30">
                    <motion.div
                      className="my-auto"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <motion.h2
                        layoutId={`title-${selectedProject.id}`}
                        className="mb-6 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-[#3f2b1c]"
                      >
                        {selectedProject.title}
                      </motion.h2>

                      <p className="mb-8 font-body text-base leading-relaxed text-[#3f2b1c]/80">
                        {selectedProject.detail}
                      </p>

                      <div className="mb-8">
                        <h3 className="mb-5 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#3f2b1c]/50">Technical Highlights</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                          {selectedProject.highlights.map((item, idx) => (
                            <motion.li
                              key={item}
                              className="flex items-start gap-3 text-[#3f2b1c]/70"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.4 + idx * 0.1 }}
                            >
                              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f2b1c]" />
                              <span className="font-body text-sm font-medium leading-snug">{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4">
                        <Link
                          to="/projects/banking"
                          className="tactile-element inline-flex h-12 items-center rounded-2xl bg-[#3f2b1c] px-8 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-xl shadow-[#3f2b1c]/10 transition-colors hover:bg-black"
                        >
                          Explore Project
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col bg-white min-h-0 lg:h-full border-b lg:border-b-0 lg:border-r border-[#3f2b1c]/10 overflow-y-auto">
                    <motion.div
                      layoutId={`image-${selectedProject.id}`}
                      className="relative flex items-center justify-center p-12 bg-white"
                    >
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.alt}
                        className="max-h-full max-w-full object-contain shadow-2xl rounded-2xl"
                      />
                    </motion.div>

                    <div className="px-12 pb-12">
                      <h3 className="mb-6 font-display text-xl font-bold text-[#3f2b1c]">Technical Highlights</h3>
                      <ul className="flex flex-col gap-4">
                        {selectedProject.highlights.map((item, idx) => (
                          <motion.li
                            key={item}
                            className="flex items-start gap-3 text-[#3f2b1c]/70"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + idx * 0.1 }}
                          >
                            <div className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f2b1c]" />
                            <span className="font-body text-base font-medium leading-snug">{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col min-h-0 overflow-y-auto p-12 sm:p-20 lg:p-24 bg-[#F5EFE6]/30">
                    <motion.div
                      className="my-auto py-8"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <motion.h2
                        layoutId={`title-${selectedProject.id}`}
                        className="mb-10 font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-tight tracking-tight text-[#3f2b1c]"
                      >
                        {selectedProject.title}
                      </motion.h2>

                      <p className="mb-4 font-body text-lg leading-relaxed text-[#3f2b1c]/80">
                        {selectedProject.detail}
                      </p>

                      <div className="mt-8">
                        <Link
                          to={selectedProject.route}
                          className="tactile-element inline-flex h-12 items-center rounded-2xl bg-[#3f2b1c] px-8 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-xl shadow-[#3f2b1c]/10 transition-colors hover:bg-black"
                        >
                          Explore Project
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
