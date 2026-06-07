// No "use client" on the top level, we will make components client side if needed
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

// Database of projects mapping to the user's PDFs
const projectData: Record<string, any> = {
  "explore-campus": {
    title: "Explore Campus",
    category: "UX/UI Design",
    pdfFile: "explore-campus.pdf",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop",
    overview: "Explore Campus is a comprehensive digital solution designed to help university students and visitors navigate complex campus layouts, discover events, and engage with the university community seamlessly.",
    role: "Lead Product Designer",
    timeline: "2023",
  },
  "futurefit": {
    title: "FutureFit",
    category: "Product Design",
    pdfFile: "FutureFit.pdf",
    coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop",
    overview: "FutureFit reimagines personal fitness by combining smart tracking algorithms with an intuitive, motivational user interface that adapts to the user's daily habits and long-term health goals.",
    role: "UX/UI Designer",
    timeline: "2023",
  },
  "petkeeper": {
    title: "PetKeeper",
    category: "App Design",
    pdfFile: "PetKeeper.pdf",
    coverImage: "https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=2000&auto=format&fit=crop",
    overview: "An all-in-one pet management application. PetKeeper allows pet owners to schedule vet appointments, track diets, and monitor their pets' daily activities in one beautifully designed dashboard.",
    role: "UI Designer",
    timeline: "2024",
  },
  "museum": {
    title: "Museum",
    category: "Web Design",
    pdfFile: "museum.pdf",
    coverImage: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=2000&auto=format&fit=crop",
    overview: "A virtual exhibition platform that breaks the boundaries of physical museums. It brings history and art to modern web browsers with high-fidelity interactions and accessible curation.",
    role: "Web Designer",
    timeline: "2024",
  }
};

import { ProjectDetailClient } from "./client";

export function generateStaticParams() {
  return [
    { slug: "explore-campus" },
    { slug: "futurefit" },
    { slug: "petkeeper" },
    { slug: "museum" },
  ];
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const project = projectData[slug];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center font-serif">
        <div className="text-center">
          <h1 className="text-4xl mb-6">Project not found</h1>
          <Link href="/" className="text-white/50 hover:text-white uppercase tracking-widest font-sans text-sm transition-colors">Return Home</Link>
        </div>
      </div>
    );
  }

  return <ProjectDetailClient project={project} />;
}
