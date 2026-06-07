import Navbar from "@/components/Navbar";
import { Figma, Github } from "lucide-react";

import MentalHealthDashboard from "@/assets/Mental_Health_Dashboard.png";
import MentalHealthInput from "@/assets/Mental_Health_Input.png";
import MentalHealthResult1 from "@/assets/Mental_Health_Result1.png";
import MentalHealthHistory from "@/assets/Mental_Health_History.png";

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

export default function MentalHealthCaseStudy() {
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
              Mental-Health-Lens: AI-Driven Journaling
            </h1>
            <p className="text-lg sm:text-xl opacity-90 leading-relaxed font-medium">
              Mental-Health-Lens is a patient-centric web platform designed to analyze digital journal entries. By bridging empathetic UI design with advanced Natural Language Processing, the system empowers users to gain deep, private insights into their own emotional well-being and behavioral trends.
            </p>

          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame src={MentalHealthDashboard} alt="Mental Health Dashboard" className="lg:!ml-auto lg:!mr-0 max-w-[800px]" />
          </div>
        </div>
      </section>

      {/* Slide 2: Input Experience (Mockup Left, Text Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame src={MentalHealthInput} alt="Mental Health Input Interface" className="lg:!ml-0 lg:!mr-auto max-w-[800px]" />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Frictionless Expressive Journaling
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              The interface prioritizes psychological safety, offering a clean, distraction-free environment for patients to log their daily thoughts. I deliberately merged all analytical readouts into the patient portal, ensuring users have full autonomy and visibility over their own data without relying on a separate clinician interface.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 3: Hybrid NLP Architecture (Text Left, Mockup Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex flex-col space-y-4 lg:pr-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Domain-Specific AI Analysis
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              Behind the UI is a robust machine learning backend. Raw text inputs are tokenized and processed through a hybrid architecture: a MentalRoBERTa Encoder extracts highly accurate, domain-specific mental health context, while parallel 1D-CNN layers capture n-gram features, culminating in a multi-label symptom output.
            </p>
          </div>
          <div className="flex justify-center items-center w-full">
            <MacBookFrame src={MentalHealthResult1} alt="Hybrid NLP Analysis Results" className="lg:!ml-auto lg:!mr-0 max-w-[800px]" />
          </div>
        </div>
      </section>

      {/* Slide 4: Longitudinal Tracking (Mockup Left, Text Right) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          <div className="flex justify-center items-center w-full order-2 lg:order-1">
            <MacBookFrame src={MentalHealthHistory} alt="Longitudinal History Dashboard" className="lg:!ml-0 lg:!mr-auto max-w-[800px]" />
          </div>
          <div className="flex flex-col space-y-4 lg:pl-4 order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2">
              Visualizing Emotional Trends
            </h2>
            <p className="text-base sm:text-lg leading-relaxed opacity-90">
              To make the AI outputs actionable, the dashboard maps symptom detection across longitudinal calendar views. Patients can visually track their emotional fluctuations over time, identifying personal triggers and celebrating periods of stability.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 5: Conclusion & Architecture (Centered block) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center justify-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-10 w-full">
          
          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
              Inspect the Architecture
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed opacity-90 font-medium">
              Mental-Health-Lens proves that complex machine learning can be packaged into an accessible, empathetic user experience.
            </p>
          </div>
          
          {/* Tech Stack Row */}
          <div className="w-full bg-white rounded-2xl p-6 sm:p-8 border border-[#5C4033]/10 shadow-sm flex flex-wrap justify-center gap-3">
            {['MentalRoBERTa', '1D-CNN', 'NLP', 'React', 'Python'].map(tech => (
              <span key={tech} className="px-4 py-2 bg-[#5C4033] text-white rounded-lg text-sm sm:text-base font-semibold shadow-md">
                {tech}
              </span>
            ))}
          </div>

          <a
            href="https://github.com/DTtheGOd/mental-health-lens"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#5C4033] text-white font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#5C4033]/30 mt-4 hover:bg-black"
          >
            <Github size={24} />
            <span>Explore GitHub Repository</span>
          </a>
          
        </div>
      </section>

    </div>
  );
}
