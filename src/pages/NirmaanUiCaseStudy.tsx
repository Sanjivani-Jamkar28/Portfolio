import Navbar from "@/components/Navbar";
import { Github, ExternalLink } from "lucide-react";

import LandingPage from "@/assets/Nirmaan_UI_Landing_Page.png";
import GuestExplorePage from "@/assets/Nirmaan_UI_Guest_Explore_Page.png";
import CollectionsPage from "@/assets/Nirmaan_UI_Collections_Page.png";
import AdminDashboard from "@/assets/Nirmaan_UI_Admin_DashBoard.png";
import CRUDComponentPage from "@/assets/Nirmaan_UI_CRUD_Component_Page.png";

const MacBookFrame = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`relative flex flex-col items-center flex-shrink-0 mx-auto w-full ${className}`} style={{ maxWidth: '100%', aspectRatio: '16/9' }}>
    {/* Screen Bezel */}
    <div className="relative w-full h-full border-[8px] sm:border-[12px] lg:border-[16px] border-[#1A1B1E] rounded-t-[16px] lg:rounded-t-[20px] rounded-b-sm bg-[#1A1B1E] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] z-10 flex flex-col overflow-hidden">
      
      {/* Camera */}
      <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0a0a0b] shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)] z-30"></div>

      {/* Screen Content */}
      <div className="w-full h-full relative overflow-hidden bg-[#0D0E12]">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-contain object-center block" 
        />
        {/* Gloss/Glare Effect */}
        <div className="absolute top-0 left-0 w-[150%] h-[150%] bg-gradient-to-br from-white/10 to-transparent -rotate-12 -translate-y-[50%] -translate-x-[20%] pointer-events-none"></div>
      </div>
      
      {/* MacBook Pro Text Area (bottom bezel) */}
      <div className="w-full h-[14px] sm:h-[20px] bg-[#1A1B1E] flex items-center justify-center flex-shrink-0">
        <span className="text-[#6B7280] text-[6px] sm:text-[8px] font-semibold tracking-widest uppercase opacity-60">MacBook Pro</span>
      </div>
    </div>
    
    {/* Keyboard Base Lip */}
    <div className="relative w-[114%] h-[12px] sm:h-[18px] bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] rounded-b-[16px] sm:rounded-b-[24px] rounded-t-[2px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] z-20 flex justify-center -mt-[2px] sm:-mt-[4px] border border-t-[#FFFFFF] border-b-[#9CA3AF] border-x-[#D1D5DB]">
       {/* Trackpad notch */}
       <div className="w-[15%] h-[4px] sm:h-[6px] bg-gradient-to-b from-[#D1D5DB] to-[#9CA3AF] rounded-b-[4px] sm:rounded-b-[6px] shadow-inner border-t border-[#A3A3A3]/20"></div>
    </div>
  </div>
);

export default function NirmaanUiCaseStudy() {
  return (
    <div className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth font-body text-[#5C4033] bg-[#FBF9F6]">
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Slide 1: Hero Section (Text Left, Mockup Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-6 lg:pr-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Nirmaan UI: The React Component Vault
            </h1>
            <p className="text-lg sm:text-xl opacity-90 leading-relaxed font-medium">
              Nirmaan UI is a React-based component library project designed to eliminate boilerplate coding during high-stakes hackathons. It provides a centralized vault of production-ready "building blocks" with minimal setup, allowing users to instantly copy, customize, and assemble web applications.
            </p>

          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame src={LandingPage} alt="Nirmaan UI Landing Page" className="lg:!ml-auto lg:!mr-0" />
          </div>
        </div>
      </section>

      {/* Slide 2: Discovery (Mockup Left, Text Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame src={GuestExplorePage} alt="Guest Explore Page" className="lg:!ml-0 lg:!mr-auto" />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Interactive Component Showcase
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              To maximize developer adoption, the platform features an interactive showcase with live previews and built-in Framed Motion animations. Guests can explore the responsive behaviors of every component without the friction of a login process.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 3: Workspaces (Text Left, Mockup Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-4 lg:pr-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Learning & Community Hub
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Authenticated users unlock a comprehensive learning roadmap for React + UI/UX. The workspace allows developers to curate personal collections and contribute their own code snippets to an ever-growing community-driven repository.
            </p>
          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame src={CollectionsPage} alt="Collections Page" className="lg:!ml-auto lg:!mr-0" />
          </div>
        </div>
      </section>

      {/* Slide 4: Admin (Mockup Left, Text Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame src={AdminDashboard} alt="Admin Dashboard" className="lg:!ml-0 lg:!mr-auto" />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              System-Wide Analytical Monitoring
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Managing a full-stack ecosystem requires deep data visibility. I designed a maintainer dashboard that tracks upload trends, component usage metrics, and user engagement levels to ensure the platform remains healthy and active.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 5: CRUD (Text Left, Mockup Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-4 lg:pr-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              MERN-Stack Data Operations
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              The administrative layer is built on the MERN stack (MongoDB, Express, React, Node). I implemented a high-speed CRUD interface to moderate community uploads, manage Cloudinary media assets, and maintain repository integrity.
            </p>
          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame src={CRUDComponentPage} alt="CRUD Component Page" className="lg:!ml-auto lg:!mr-0" />
          </div>
        </div>
      </section>

      {/* Slide 6: Outro / CTA / Tech Stack */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center justify-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-8 w-full">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
            Inspect the Architecture
          </h2>
          
          {/* Tech Stack Section */}
          <div className="w-full max-w-2xl bg-[#FBF9F6] rounded-2xl p-6 sm:p-8 border border-[#5C4033]/10 shadow-sm">
            <div className="space-y-4 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="font-bold min-w-[100px] text-[#5C4033]">Frontend:</span>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Vite', 'TailwindCSS', 'Framer Motion', 'Axios'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white rounded-md text-sm border border-[#5C4033]/10 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="font-bold min-w-[100px] text-[#5C4033]">Backend:</span>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express.js', 'MongoDB (Atlas)', 'JWT', 'Cloudinary'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-[#5C4033] text-white rounded-md text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-sm sm:text-base leading-relaxed opacity-90 text-center">
              Nirmaan UI is a full-stack project utilizing a monorepo structure for seamless API and Frontend integration.
            </p>
          </div>

          <a
            href="https://github.com/DTtheGOd/NirmaanUI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#5C4033] text-white font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#5C4033]/20 mt-4 hover:bg-black"
          >
            <Github size={24} />
            <span>Explore GitHub Repository</span>
          </a>
        </div>
      </section>

    </div>
  );
}
