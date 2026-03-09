"use client";
import { motion } from "framer-motion";
import { ExternalLink, Terminal as TerminalIcon, Zap } from "lucide-react";

interface ProjectProps {
  title: string;
  metrics: string;
  tech: string[];
  description: string;
  accent: string;
}

export const ProjectCard = ({ title, metrics, tech, description, accent }: ProjectProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="relative group bg-ide-sidebar/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl overflow-hidden"
    >
      {/* Accent Glow */}
      <div className={`absolute -right-10 -top-10 w-32 h-32 blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} 
           style={{ backgroundColor: accent }} />

      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg bg-white/5 border border-white/10`} style={{ color: accent }}>
          <TerminalIcon size={20} />
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-ide-accent bg-ide-accent/10 px-2 py-1 rounded-full">
          <Zap size={10} /> {metrics}
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-ide-accent transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-400 mb-4 line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {tech.map((t) => (
          <span key={t} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/5 rounded text-slate-300">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
};