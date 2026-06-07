import Navbar from "@/components/Navbar";
import { Link2, Database } from "lucide-react";

import AnimeHero from "@/assets/Anime_Hero_Section.jpg";
import AnimeGenre from "@/assets/Anime_Genre.png";
import AnimeFlowchart from "@/assets/Anime_Flowchart.png";
import AnimeResults from "@/assets/Anime_Results.png";

const DesktopBrowserFrame = ({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) => (
  <div className={`relative flex flex-col rounded-xl overflow-hidden flex-shrink-0 mx-auto ${className}`} style={{ maxHeight: '70vh', width: '100%', maxWidth: '1200px', ...style }}>
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-contain block bg-transparent drop-shadow-2xl" 
    />
  </div>
);

export default function AnimeCaseStudy() {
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
              Anime Genre Classification
            </h1>
            <p className="text-lg sm:text-xl opacity-90 leading-relaxed font-medium">
              Manual media categorization is highly subjective and inconsistent. This data science project automates the process using a multi-label machine learning pipeline. By analyzing Kaggle anime metadata and textual descriptions, the system systematically predicts media genres with high accuracy.
            </p>
            <div className="mt-4 pt-6 border-t border-[#5C4033]/10">
              <a
                href="https://drive.google.com/file/d/1rSOKxlwt4dLjxhrLetcAAMoa50GU0WDT/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5C4033] text-white font-semibold text-sm transition-all hover:bg-black hover:shadow-lg active:scale-95"
              >
                <Link2 size={18} />
                <span>View Source Code</span>
              </a>
            </div>
          </div>
          <div className="flex justify-center items-center w-full">
            <DesktopBrowserFrame src={AnimeHero} alt="Predictive Media Dashboard" className="lg:!ml-auto lg:!mr-0" />
          </div>
        </div>
      </section>

      {/* Slide 2: EDA & Encoding (Centered Text Top, Mockup Bottom) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex flex-col justify-center items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full space-y-10">
          <div className="max-w-4xl text-center flex flex-col items-center">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Exploratory Data Analysis & Encoding
            </h2>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed opacity-90">
              Raw dataset features require rigorous preparation before modeling. I conducted deep Exploratory Data Analysis (EDA) and data cleaning to handle anomalies. To process complex variables, I applied Log Transformations for skewed data, and utilized a combination of Label Encoding, One-Hot Encoding, and MultiLabelBinarizer to translate overlapping text tags into a clean, machine-readable feature space.
            </p>
          </div>
          <div className="w-full flex justify-center items-center">
            <DesktopBrowserFrame src={AnimeGenre} alt="Data Analysis Visualization" style={{ maxHeight: '50vh', maxWidth: '800px' }} />
          </div>
        </div>
      </section>

      {/* Slide 3: Pipeline Architecture (Centered Text Top, Mockup Bottom) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex flex-col justify-center items-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full space-y-10">
          <div className="max-w-4xl text-center flex flex-col items-center">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Dimensionality Reduction & Architecture
            </h2>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed opacity-90">
              To optimize the models for such a high-dimensional and sparse dataset, the pipeline integrates strict Standardization and Normalization protocols. I then applied Principal Component Analysis (PCA) to reduce dimensionality, ensuring the classifiers could process the extracted features efficiently without losing critical variance.
            </p>
          </div>
          <div className="w-full flex justify-center items-center">
            <DesktopBrowserFrame src={AnimeFlowchart} alt="Pipeline Flowchart" style={{ maxHeight: '45vh' }} />
          </div>
        </div>
      </section>

      {/* Slide 4: Performance Evaluation (Centered Text Top, Mockup Bottom) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex flex-col justify-center items-center bg-[#FFFFFF] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full space-y-10">
          <div className="max-w-4xl text-center flex flex-col items-center">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Evaluating Algorithmic Performance
            </h2>
            <p className="text-base sm:text-lg lg:text-xl leading-relaxed opacity-90">
              I trained and tested the optimized dataset against Logistic Regression and Random Forest models. While ensemble methods like Random Forest struggled with the sparse feature space, Logistic Regression proved highly effective for this multi-label problem, achieving a standout 92.61% accuracy rate with stable macro averages.
            </p>
          </div>
          <div className="w-full flex justify-center items-center">
            <DesktopBrowserFrame src={AnimeResults} alt="Performance Results" style={{ maxHeight: '45vh', maxWidth: '800px' }} />
          </div>
        </div>
      </section>

      {/* Slide 5: Conclusion & Archive (Centered block) */}
      <section className="snap-start h-screen w-screen overflow-hidden flex items-center justify-center bg-[#FBF9F6] pt-24 pb-12 px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-10 w-full">
          
          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
              Comprehensive Project Archive
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed opacity-90 font-medium">
              This project successfully demonstrated that rigorous preprocessing, PCA, and textual metadata extraction can reliably automate complex media tagging.
            </p>
          </div>
          
          {/* Tech Stack Row */}
          <div className="w-full bg-white rounded-2xl p-6 sm:p-8 border border-[#5C4033]/10 shadow-sm flex flex-wrap justify-center gap-3">
            {['Python', 'Scikit-Learn', 'Pandas', 'EDA', 'PCA', 'MultiLabelBinarizer', 'Logistic Regression'].map(tech => (
              <span key={tech} className="px-4 py-2 bg-[#5C4033] text-white rounded-lg text-sm sm:text-base font-semibold shadow-md">
                {tech}
              </span>
            ))}
          </div>

          <a
            href="https://drive.google.com/drive/folders/16GvEQ1bFdX5kwBVovnFSTZK7TVdAkRO5?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#5C4033] text-white font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#5C4033]/30 mt-4 hover:bg-black"
          >
            <Database size={24} />
            <span>Access Full Project Drive</span>
          </a>
          
        </div>
      </section>

    </div>
  );
}
