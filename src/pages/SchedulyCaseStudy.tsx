import Navbar from "@/components/Navbar";
import { ExternalLink, Figma } from "lucide-react";

import SchedulyHomePage from "@/assets/Scheduly_Home_Page.png";
import SchedulyStudentDashboard from "@/assets/Scheduly_Student_Dashboard.png";
import SchedulyTeacherDashboard from "@/assets/Scheduly_Teacher_Dashboard.png";
import SchedulyAdminDashboard from "@/assets/Scheduly_Administrator_Dashboard.png";

const LIVE_URL = "https://timetablegroup2ese.vercel.app/";
const FIGMA_URL =
  "https://www.figma.com/design/orAlix8c8JkqhNmOhMP5oj/Scheduly-%E2%80%93-Neobrutalist-Design-System---Screens?node-id=1-4&p=f&t=9X8UAlRSWKQilz4t-0";

const MacBookFrame = ({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) => (
  <div
    className={`relative flex flex-col items-center flex-shrink-0 mx-auto w-full ${className}`}
    style={{ maxWidth: "100%", aspectRatio: "16/9" }}
  >
    {/* Screen Bezel */}
    <div className="relative w-full h-full border-[8px] sm:border-[12px] lg:border-[16px] border-[#1A1B1E] rounded-t-[16px] lg:rounded-t-[20px] rounded-b-sm bg-[#1A1B1E] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] z-10 flex flex-col overflow-hidden">
      {/* Camera */}
      <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0a0a0b] shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] z-30" />

      {/* Screen Content */}
      <div className="w-full h-full relative overflow-hidden bg-[#0D0E12]">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain object-center block"
        />
        {/* Gloss/Glare Effect */}
        <div className="absolute top-0 left-0 w-[150%] h-[150%] bg-gradient-to-br from-white/10 to-transparent -rotate-12 -translate-y-[50%] -translate-x-[20%] pointer-events-none" />
      </div>

      {/* MacBook Pro Text Area (bottom bezel) */}
      <div className="w-full h-[14px] sm:h-[20px] bg-[#1A1B1E] flex items-center justify-center flex-shrink-0">
        <span className="text-[#6B7280] text-[6px] sm:text-[8px] font-semibold tracking-widest uppercase opacity-60">
          MacBook Pro
        </span>
      </div>
    </div>

    {/* Keyboard Base Lip */}
    <div className="relative w-[114%] h-[12px] sm:h-[18px] bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] rounded-b-[16px] sm:rounded-b-[24px] rounded-t-[2px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] z-20 flex justify-center -mt-[2px] sm:-mt-[4px] border border-t-[#FFFFFF] border-b-[#9CA3AF] border-x-[#D1D5DB]">
      {/* Trackpad notch */}
      <div className="w-[15%] h-[4px] sm:h-[6px] bg-gradient-to-b from-[#D1D5DB] to-[#9CA3AF] rounded-b-[4px] sm:rounded-b-[6px] shadow-inner border-t border-[#A3A3A3]/20" />
    </div>
  </div>
);

const researchFindings = [
  {
    stat: "93%",
    title: "No Single Source of Truth",
    detail:
      "66% of students rely on WhatsApp for updates, yet 93% have still missed or arrived late to class due to uninformed changes.",
  },
  {
    stat: "73%",
    title: "Constraints Missed in Advance",
    detail:
      "73% of teachers have been double-booked, rating the existing scheduling process 2.23/5 for accounting for commitments.",
  },
  {
    stat: "77%",
    title: "Slow Change Confirmation",
    detail:
      "77% of teachers wait 2+ days or never receive confirmation after submitting a lecture swap request.",
  },
  {
    stat: "3.3/5",
    title: "Low Trust Across Users",
    detail:
      "Student confidence in schedule accuracy sits at 3.3/5, while 86% of teachers want live visibility into their requests.",
  },
];

const howMightWePrompts = [
  "Ensure critical schedule changes reach students even when informal channels are noisy",
  "Capture faculty constraints before scheduling instead of after conflicts arise",
  "Give every user confidence that what they're viewing is the current, verified version",
];

const keyFeatures = [
  {
    title: "Centralized Timetable",
    description:
      "A single, always-current source of truth for students, teachers, and coordinators.",
  },
  {
    title: "Personalized Scheduling",
    description:
      "Tailored weekly views across student batches, divisions, labs, and elective allocations.",
  },
  {
    title: "Real-Time Notifications",
    description:
      "Instant alerts for lecture changes, cancellations, substitutions, and room updates.",
  },
  {
    title: "Verified Updates",
    description:
      "Official update indicators, timestamps, and change history confirm the latest schedule.",
  },
  {
    title: "Faculty Management",
    description:
      "Structured intake of faculty availability and leave constraints before publishing.",
  },
  {
    title: "Clash Detection",
    description:
      "Automated conflict checks across faculty, classrooms, labs, and student batches.",
  },
  {
    title: "Swap Request Tracking",
    description:
      "Transparent status tracking for faculty lecture swap requests and confirmations.",
  },
  {
    title: "Room Finder",
    description:
      "Helps students quickly locate classrooms and laboratories when rooms shift.",
  },
  {
    title: "Emergency Announcements",
    description:
      "Centralized broadcast channel for urgent cancellations and campus-wide alerts.",
  },
];

export default function SchedulyCaseStudy() {
  return (
    <div className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth font-body text-[#5C4033] bg-[#FBF9F6]">
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Slide 1: Hero Section (Text Left, Mockup Right) */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-6 lg:pr-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Scheduly: Timetable Management System
            </h1>
            <p className="text-lg sm:text-xl opacity-90 leading-relaxed font-medium">
              A user-centered academic scheduling platform built from on-ground
              field research with students, teachers, and coordinators. Scheduly
              replaces scattered WhatsApp messages, emails, and outdated PDFs
              with one centralized, reliable source of truth.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "UI/UX Research",
                "User-Centered Design",
                "Information Architecture",
                "Prototyping",
                "Responsive Web Design",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white rounded-md text-xs sm:text-sm border border-[#5C4033]/15 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5C4033] text-white font-semibold text-sm transition-all hover:bg-black hover:shadow-lg active:scale-95"
              >
                <ExternalLink size={18} />
                <span>Launch Live Application</span>
              </a>
            </div>
          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame
              src={SchedulyHomePage}
              alt="Scheduly Role Selection Home Page"
              className="lg:!ml-auto lg:!mr-0"
            />
          </div>
        </div>
      </section>

      {/* Slide 2: User Research & Insights */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col justify-center w-full space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              On-Ground Research &amp; Key Findings
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Through field interviews, user personas, empathy maps, and user
              journeys across students, faculty, and management staff, we
              uncovered why email and WhatsApp PDF sharing consistently breaks
              down.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {researchFindings.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FBF9F6] border border-[#5C4033]/15 p-5 flex flex-col space-y-2 shadow-sm"
              >
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#5C4033]">
                  {item.stat}
                </span>
                <h3 className="font-display text-lg font-bold text-[#5C4033]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#FBF9F6] border border-[#5C4033]/15 p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C4033]/60 mb-3">
              How Might We
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {howMightWePrompts.map((prompt) => (
                <p
                  key={prompt}
                  className="text-sm leading-relaxed font-medium text-[#5C4033]/90 border-l-2 border-[#5C4033]/30 pl-3"
                >
                  {prompt}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: Student Portal (Mockup Left, Text Right) */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame
              src={SchedulyStudentDashboard}
              alt="Scheduly Student Dashboard"
              className="lg:!ml-0 lg:!mr-auto"
            />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Personalized Student Experience
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Students see an always-current weekly timetable tailored to their
              exact batch, division, lab group, and elective choices. Next-class
              spotlights, attendance summaries, elective deadlines, and instant
              room-change updates remove guesswork before every lecture.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 4: Faculty Portal (Text Left, Mockup Right) */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-4 lg:pr-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Faculty Day View &amp; Swap Tracking
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Teachers get a focused view of their teaching day with live
              session statuses, room changes, and one-click attendance.
              Structured availability intake prevents double-booking upfront,
              while trackable swap requests give faculty clear confirmation
              visibility instead of waiting days in the dark.
            </p>
          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame
              src={SchedulyTeacherDashboard}
              alt="Scheduly Teacher Dashboard"
              className="lg:!ml-auto lg:!mr-0"
            />
          </div>
        </div>
      </section>

      {/* Slide 5: Administrator Portal (Mockup Left, Text Right) */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame
              src={SchedulyAdminDashboard}
              alt="Scheduly Administrator Dashboard"
              className="lg:!ml-0 lg:!mr-auto"
            />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Clash Detection &amp; Verified Publishing
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Coordinators oversee campus-wide schedules from one control
              center—flagging open faculty, room, lab, and batch conflicts
              before changes go live. Every edit logs previous and updated
              timestamps, paired with an emergency announcement tool to alert
              affected students immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 6: Key Features & External Links */}
      <section className="snap-start min-h-screen lg:h-screen w-screen overflow-hidden flex items-center justify-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto flex flex-col items-center justify-center text-center space-y-7 w-full">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              Key Platform Capabilities
            </h2>
            <p className="text-base sm:text-lg opacity-85 max-w-2xl mx-auto">
              Every module in Scheduly bridges user research insights into a
              dependable scheduling workflow.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
            {keyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-[#FBF9F6] border border-[#5C4033]/10 p-4 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#5C4033] mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[#5C4033] text-white font-bold text-base transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#5C4033]/20 hover:bg-black"
            >
              <ExternalLink size={20} />
              <span>Visit Live Website</span>
            </a>

            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl border-2 border-[#5C4033] bg-white text-[#5C4033] font-bold text-base transition-transform hover:scale-105 active:scale-95 hover:bg-[#FBF9F6]"
            >
              <Figma size={20} />
              <span>View Figma Design</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
