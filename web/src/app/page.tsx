"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

const works = [
  { 
    id: "explore-campus", 
    title: "Explore Campus", 
    category: "UX/UI Design", 
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop",
    desc: "A comprehensive digital solution for university navigation and student engagement, meticulously crafted for modern usability."
  },
  { 
    id: "futurefit", 
    title: "FutureFit", 
    category: "Product Design", 
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop",
    desc: "Next-generation fitness tracking and personalized workout ecosystems designed for the modern athlete."
  },
  { 
    id: "petkeeper", 
    title: "PetKeeper", 
    category: "App Design", 
    image: "https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2000&auto=format&fit=crop",
    desc: "Smart pet management application helping owners track health, diet, and activities with an elegant, intuitive interface."
  },
  { 
    id: "museum", 
    title: "Museum", 
    category: "Web Design", 
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=2000&auto=format&fit=crop",
    desc: "Virtual exhibition platform bringing history and art to modern web browsers through immersive spatial design."
  }
];

function ParallaxImg({ src, alt, className = "" }: { src: string, alt: string, className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative rounded-sm ${className}`}>
      <motion.div style={{ y }} className="w-full h-[124%] -mt-[12%] origin-center">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" 
        />
      </motion.div>
    </div>
  );
}

function ProjectInfo({ work, index, className = "" }: { work: any, index: number, className?: string }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/40 mb-4 md:mb-6 block font-sans">
        0{index + 1} — {work.category}
      </span>
      <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-4 md:mb-6 leading-[1.1] tracking-tight">
        {work.title}
      </h3>
      <p className="text-white/60 font-sans font-light leading-relaxed text-sm md:text-base lg:text-lg mb-8 md:mb-10 max-w-md">
        {work.desc}
      </p>
      <Link href={`/project/${work.id}`} className="group inline-flex items-center gap-4 md:gap-6 text-xs md:text-sm uppercase tracking-[0.15em] font-sans hover:text-white/70 transition-colors w-fit">
        <span className="border-b border-white/30 pb-1 group-hover:border-white/70 transition-colors">
          Explore
        </span>
        <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
        </span>
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 p-6 md:p-12 flex justify-between items-center mix-blend-difference text-white">
        <div className="font-serif text-2xl font-bold tracking-tighter"></div>
        <nav className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-sans">
          <a href="#works" className="hover:text-white/60 transition-colors">Selected Works</a>
          <a href="#contact" className="hover:text-white/60 transition-colors">Contact</a>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/60 mb-8 font-sans"
          >
            Independent Digital Designer
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-serif tracking-tight"
          >
            Crafting <span className="italic text-white/50">Elevated</span> <br className="hidden md:block" />
            Digital Realities.
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-white/40">Scroll</span>
            <div className="w-[1px] h-16 bg-white/20 overflow-hidden relative">
              <motion.div 
                animate={{ y: ["-100%", "100%"] }} 
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="w-full h-full bg-white absolute top-0 left-0"
              />
            </div>
          </motion.div>
        </section>

        {/* Works Section - Bespoke Masonry/Editorial Layout */}
        <section id="works" className="px-6 md:px-12 py-20 max-w-[1800px] mx-auto overflow-hidden">
          
          {/* Project 1: Offset Overlapping Editorial */}
          <div className="relative flex flex-col md:flex-row items-end py-24 md:py-40">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/3 z-10 bg-[#050505] p-8 md:p-16 border border-white/10 md:absolute md:left-12 md:bottom-32 shadow-2xl"
            >
              <ProjectInfo work={works[0]} index={0} />
            </motion.div>
            <div className="w-full md:w-3/4 md:ml-auto mt-8 md:mt-0">
              <Link href={`/project/${works[0].id}`} className="block">
                <ParallaxImg src={works[0].image} alt={works[0].title} className="aspect-[4/3] md:aspect-[16/10]" />
              </Link>
            </div>
          </div>

          {/* Project 2 & 3: Asymmetric Staggered Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 py-24 md:py-32">
            {/* Left Column: Portrait, Pushed Down */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5 md:mt-48 flex flex-col"
            >
              <Link href={`/project/${works[1].id}`} className="block mb-8 md:mb-12">
                <ParallaxImg src={works[1].image} alt={works[1].title} className="aspect-[3/4]" />
              </Link>
              <ProjectInfo work={works[1]} index={1} />
            </motion.div>

            {/* Right Column: Landscape, Standard Top */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:col-span-7 flex flex-col"
            >
              <Link href={`/project/${works[2].id}`} className="block mb-8 md:mb-12">
                <ParallaxImg src={works[2].image} alt={works[2].title} className="aspect-[4/3] md:aspect-[16/9]" />
              </Link>
              <ProjectInfo work={works[2]} index={2} />
            </motion.div>
          </div>

          {/* Project 4: Centered Ultrawide Cinematic */}
          <div className="relative py-24 md:py-40 flex flex-col items-center text-center">
            <div className="w-full">
              <Link href={`/project/${works[3].id}`} className="block">
                <ParallaxImg src={works[3].image} alt={works[3].title} className="aspect-video md:aspect-[21/9]" />
              </Link>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="w-[90%] md:w-full max-w-3xl -mt-16 md:-mt-32 z-10 bg-[#050505] p-8 md:p-16 border border-white/10 flex flex-col items-center text-center shadow-2xl"
            >
              <ProjectInfo work={works[3]} index={3} className="items-center text-center" />
            </motion.div>
          </div>

        </section>

        {/* Footer */}
        <footer id="contact" className="py-32 md:py-48 px-6 md:px-12 border-t border-white/10 mt-10 text-center flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
            className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/40 mb-8 font-sans"
          >
            Have an idea?
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-16 tracking-tight leading-tight"
          >
            Let's create something <br className="hidden md:block" />
            <span className="italic text-white/50">extraordinary.</span>
          </motion.h2>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            href="mailto:hello@example.com" 
            className="group relative inline-flex items-center gap-4 text-xl md:text-3xl font-serif tracking-wide"
          >
            <span className="relative z-10">hello@example.com</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/30 group-hover:bg-white transition-colors duration-500" />
          </motion.a>
        </footer>
      </main>
    </div>
  );
}
