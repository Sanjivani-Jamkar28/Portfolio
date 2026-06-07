import Navbar from "@/components/Navbar";
import HomePage from "@/assets/HomePage.png";
import { Figma } from "lucide-react";
import BoardingPage from "@/assets/BoardingPage.png";
import LoginPage4 from "@/assets/LoginPage4.png";
import WelcomePage2 from "@/assets/WelcomePage2.png";
import VibeMode from "@/assets/VibeMode.png";
import PaymentBills from "@/assets/PaymentBills.png";
import ElectricPayment from "@/assets/ElectricPayment.png";
import Transactions from "@/assets/Transactions.png";
import Notifications from "@/assets/Notifications.png";

const DeviceFrame = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`relative h-[55vh] aspect-[9/19.5] border-[12px] border-[#1C1C1E] rounded-[42px] bg-[#1C1C1E] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex-shrink-0 ${className}`}>
    {/* Micro Top Notch - Perfectly balanced position */}
    <div className="absolute top-[-2px] left-1/2 -translate-x-1/2 w-[35%] h-[6px] bg-[#1C1C1E] rounded-b-[4px] z-20" />
    <div className="w-full h-full overflow-hidden rounded-[30px]">
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover block" 
      />
    </div>
  </div>
);

const BankingCaseStudy = () => {
  return (
    <div className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth bg-background font-body">
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>
      
      {/* Section 1: Hero & Overview */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-white text-[#1A3673] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
          <div className="flex flex-col space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Indian Bank App Revamp
            </h1>
            <h2 className="text-xl sm:text-2xl text-[#334155] font-semibold">
              Redesigning trust for a digital-first generation.
            </h2>
            <div className="text-xs opacity-70 uppercase tracking-wider space-y-1 mt-2">
              <p><strong>Role:</strong> Lead UI/UX Designer</p>
              <p><strong>Timeline:</strong> 6 Weeks</p>
              <p><strong>Tools:</strong> Figma</p>
            </div>

            <div className="mt-6 pt-6 border-t border-[#1A3673]/10">
              <h3 className="text-xl font-bold mb-3 text-[#1A3673]">The Problem</h3>
              <p className="text-base leading-relaxed text-[#1A3673]/80">
                Indian Bank is a legacy institution serving millions. However, their digital experience felt outdated, with cluttered navigation, confusing payment flows, and high friction during onboarding. The goal was not to build a new app from scratch, but to thoughtfully modify and modernize the existing architecture to reduce user friction while respecting the brand's heritage.
              </p>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <DeviceFrame src={HomePage} alt="Indian Bank Home Page Mockup" />
          </div>
        </div>
      </section>

      {/* Section 2: Solution 1 - Frictionless Onboarding */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-[#F8F9FA] py-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full">
          <div className="max-w-3xl text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A3673] mb-4">
              Seamless Onboarding & Security
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              Security shouldn't mean frustration. I designed a transparent 4-step registration process that sets clear expectations. For returning customers, I integrated biometric authentication directly into the welcome screen, eliminating password fatigue and reducing login time to seconds.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-12 w-full">
            <DeviceFrame src={BoardingPage} alt="Boarding Page" />
            <DeviceFrame src={LoginPage4} alt="Login Page" />
            <DeviceFrame src={WelcomePage2} alt="Welcome Page" />
          </div>
        </div>
      </section>

      {/* Section 3: Solution 2 - Information Architecture & Accessibility */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-white py-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full">
          <div className="max-w-3xl text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A3673] mb-4">
              The Unified Dashboard & Vibe Mode
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              To reduce cognitive load, I categorized dozens of banking services into a clean, logical grid system, prioritizing high-frequency actions. I also introduced 'Vibe Mode' (Dark Theme), an accessibility-first feature that reduces eye strain for nighttime use while delivering a premium aesthetic.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16 w-full max-w-5xl">
            <DeviceFrame src={HomePage} alt="Home Page Dashboard" />
            <DeviceFrame src={VibeMode} alt="Vibe Mode Dark Theme" />
          </div>
        </div>
      </section>

      {/* Section 4: Solution 3 - Transparent Transactions */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-[#F8F9FA] py-12 px-6 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <div className="relative h-[55vh] flex items-center justify-center scale-90 lg:scale-100">
             {/* Standardized Device Frames to keep stack consistent */}
             <DeviceFrame src={PaymentBills} alt="Payment Bills" className="absolute left-0 top-0 transform -rotate-6 h-[45vh]" />
             <DeviceFrame src={ElectricPayment} alt="Electric Payment" className="absolute right-0 bottom-0 transform rotate-6 h-[45vh]" />
             <DeviceFrame src={Transactions} alt="Transactions" className="absolute z-30 h-[45vh] shadow-[0_30px_60px_rgba(0,0,0,0.3)]" />
          </div>
          <div className="flex flex-col space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A3673] mb-2">
              Optimizing the Payment Flow
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              Users primarily open banking apps to move money. I redesigned the bill payment flow with clear visual semantics and illustrative icons to prevent errors. The transaction history was revamped to highlight successful (green) and canceled (red) payments instantly, giving users immediate clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Solution 4 - Support & Notifications */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-white py-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full">
          <div className="max-w-3xl text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A3673] mb-4">
              Contextual Support
            </h2>
            <p className="text-base leading-relaxed text-gray-700">
              Great UX anticipates user confusion. I integrated an easy-to-access notification panel paired with contextual FAQs directly within the action screens, reducing the need for users to call customer support.
            </p>
          </div>
          <DeviceFrame src={Notifications} alt="Notifications Panel" />
        </div>
      </section>

      {/* Section 6: Visual Semantics (Style Guide) */}
      <section className="snap-start scroll-mt-20 min-h-screen flex items-center bg-[#F8F9FA] text-[#1A3673] py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-12 w-full">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 w-full min-h-[40vh]">
            
            <div className="flex flex-col gap-6">
              <h3 className="text-xl font-semibold opacity-60 uppercase tracking-widest mb-2">Color Palette</h3>
            <div className="flex flex-wrap gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#1A3673] border border-[#1A3673]/10 shadow-lg"></div>
                <span className="text-xs font-mono">#1A3673</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#F7A31C] shadow-lg"></div>
                <span className="text-xs font-mono">#F7A31C</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#F8F9FA] shadow-md border border-gray-400"></div>
                <span className="text-xs font-mono text-gray-500">#F8F9FA</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#4CAF50] shadow-lg"></div>
                <span className="text-xs font-mono">#4CAF50</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#F44336] shadow-lg"></div>
                <span className="text-xs font-mono">#F44336</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
             <h3 className="text-xl font-semibold opacity-60 uppercase tracking-widest mb-2">Typography</h3>
             <div className="flex flex-col gap-2 font-body">
                <div className="flex items-end gap-4 border-b border-[#1A3673]/10 pb-2">
                  <span className="text-4xl font-bold">Aa</span>
                  <span className="text-sm opacity-60 pb-1">Plus Jakarta Sans / Bold</span>
                </div>
                <div className="flex items-end gap-4 border-b border-[#1A3673]/10 pb-2">
                  <span className="text-3xl font-semibold">Aa</span>
                  <span className="text-sm opacity-60 pb-1">Plus Jakarta Sans / Semibold</span>
                </div>
                <div className="flex items-end gap-4 pb-2">
                  <span className="text-2xl font-normal">Aa</span>
                  <span className="text-sm opacity-60 pb-1">Plus Jakarta Sans / Regular</span>
                </div>
             </div>
          </div>

        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://www.figma.com/design/UzIJOjzvxizKSqeOZIKAsX/Indian-Banking-App?node-id=1-968&t=YRU3SaomFdeW0xin-1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[#1A3673] text-white font-semibold text-base transition-all hover:bg-black hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <Figma size={20} />
            <span>Explore Figma Design File</span>
          </a>
        </div>
      </div>
    </section>

    </div>
  );
};

export default BankingCaseStudy;
