"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useRef } from "react";

export function ProjectDetailClient({ project }: { project: any }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  // Parallax effects for the hero cover
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-screen bg-[#050505] font-sans selection:bg-white selection:text-black">
      {/* Nav */}
      <header className="fixed top-0 w-full z-50 p-6 md:p-12 flex justify-between items-center mix-blend-difference text-white">
        <Link href="/" className="group flex items-center gap-4 text-xs md:text-sm uppercase tracking-[0.15em] hover:text-white/70 transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
        </Link>
        <a 
          href={`/works/${project.pdfFile}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs md:text-sm uppercase tracking-[0.15em] border-b border-white/30 hover:border-white transition-colors pb-1 flex items-center gap-2"
        >
          View PDF <ExternalLink className="w-3 h-3 hidden md:block" />
        </a>
      </header>

      <main>
        {/* Hero Cover */}
        <div ref={ref} className="w-full h-[85vh] md:h-screen relative overflow-hidden bg-[#111]">
          <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
            <img 
              src={project.coverImage} 
              alt={project.title}
              className="w-full h-full object-cover opacity-50 filter grayscale-[0.2]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505]" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-24 z-10 max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs uppercase tracking-[0.2em] text-white/50 mb-6 block font-sans">
                {project.category}
              </span>
              <h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-serif leading-[0.85] tracking-tight mb-8">
                {project.title}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-[1600px] mx-auto px-6 md:px-24 py-24 md:py-40">
          <div className="flex flex-col md:flex-row gap-16 md:gap-32 border-t border-white/10 pt-16 md:pt-24">
            {/* Meta Sidebar */}
            <div className="w-full md:w-1/4 flex flex-row md:flex-col gap-12 md:gap-16">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-sans">Role</h3>
                <p className="text-lg md:text-xl font-serif">{project.role}</p>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-sans">Year</h3>
                <p className="text-lg md:text-xl font-serif">{project.timeline}</p>
              </div>
            </div>

            {/* Main Description */}
            <div className="w-full md:w-3/4 max-w-4xl">
              <h2 className="text-3xl md:text-5xl font-serif mb-10 md:mb-16 leading-tight tracking-tight">
                Project Overview
              </h2>
              <p className="text-xl md:text-3xl text-white/60 font-sans font-light leading-relaxed">
                {project.overview}
              </p>
              
              {/* Call to Action for PDF */}
              <div className="mt-32 p-12 md:p-20 border border-white/10 rounded-sm bg-white/[0.02] text-center flex flex-col items-center">
                <h3 className="text-3xl md:text-4xl font-serif mb-6">Discover the Process</h3>
                <p className="text-white/50 font-sans font-light mb-12 max-w-lg text-lg leading-relaxed">
                  To explore the in-depth research, wireframes, and final high-fidelity screens, please view the complete presentation.
                </p>
                <a 
                  href={`/works/${project.pdfFile}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-4 text-sm uppercase tracking-[0.15em] font-sans bg-white text-black px-10 py-5 hover:bg-white/90 transition-colors overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Open Case Study <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}