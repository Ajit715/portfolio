"use client";
import React, { useState, useEffect, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TermIcon } from "lucide-react";

// --- TYPES ---
interface Project {
  title: string;
  metrics: string;
  tech: string[];
  description: string;
  accent: string;
}

// --- 1. DATA (Static data moved outside or memoized) ---
const PROJECTS_DATA: Project[] = [
  {
    title: "Student Result Management",
    metrics: "40% FASTER DATA ENTRY",
    tech: ["Java", "Swing", "JDBC"],
    description: "Engineered a GUI-based system reducing manual record processing time by 40%.",
    accent: "#c084fc",
  },
  {
    title: "Library Management System",
    metrics: "500+ RECORDS OPTIMIZED",
    tech: ["C++", "File Handling", "DSA"],
    description: "Implemented custom search & sort algorithms for efficient handling of 500+ books.",
    accent: "#22d3ee",
  }
];

// --- 2. OPTIMIZED SUB-COMPONENTS ---

// Wrapped in memo to prevent re-renders when parent state changes
const ProjectCard = memo(({ title, metrics, tech, description, accent }: Project) => (
  <motion.div 
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className="bg-slate-800/50 border border-white/10 p-5 rounded-xl backdrop-blur-md will-change-transform"
  >
    <div className="flex justify-between items-start mb-3">
      <div style={{ color: accent }}><TermIcon size={18} aria-hidden="true" /></div>
      <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-cyan-400 font-medium tracking-wider">
        {metrics}
      </span>
    </div>
    <h3 className="font-bold text-white mb-1 tracking-tight">{title}</h3>
    <p className="text-xs text-slate-400 mb-4 leading-relaxed">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span 
          key={t} 
          className="text-[9px] border border-white/10 px-1.5 py-0.5 rounded text-slate-500 bg-white/5"
        >
          {t}
        </span>
      ))}
    </div>
  </motion.div>
));

ProjectCard.displayName = "ProjectCard";

const Terminal = memo(() => {
  const [text, setText] = useState("");
  // Moved string to constant to prevent recreation
  const fullText = useMemo(() => 
    `> Loading Ajit's Profile...\n> 100+ LeetCode Solved\n> Location: Bhopal, India\n> Status: Available for Hire`, 
  []);

  useEffect(() => {
    let i = 0;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      if (i <= fullText.length) {
        setText(fullText.slice(0, i));
        i++;
        timeoutId = setTimeout(type, 30);
      }
    };

    type();
    return () => clearTimeout(timeoutId); // Cleanup to prevent memory leaks
  }, [fullText]);

  return (
    <div className="mt-6 bg-black/40 p-4 rounded-lg border border-white/10 font-mono text-xs text-cyan-500 min-h-[110px] shadow-inner">
      <pre className="whitespace-pre-wrap leading-5">
        {text}
        <motion.span 
          animate={{ opacity: [0, 1, 0] }} 
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-2 h-4 bg-cyan-500 align-middle ml-1"
        />
      </pre>
    </div>
  );
});

Terminal.displayName = "Terminal";

// --- 3. MAIN COMPONENT ---
export default function PortfolioSection() {
  // Memoize the mapping of projects
  const renderedProjects = useMemo(() => 
    PROJECTS_DATA.map((project) => (
      <ProjectCard key={project.title} {...project} />
    )), 
  []);

  return (
    <section className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderedProjects}
      </div>
      
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Terminal />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}