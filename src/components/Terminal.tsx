"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const Terminal = () => {
  const [text, setText] = useState("");
  const fullText = "> system.init()\n> loading profile: Ajit Kumar Patel...\n> Professional Summary: CS Engineering student at SIRT Bhopal. Specialized in backend efficiency (Java/C++) and high-performance web systems. Solving 100+ LeetCode problems with a focus on algorithmic optimization.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-black/40 backdrop-blur-lg border border-white/10 rounded-lg font-mono text-sm overflow-hidden shadow-2xl">
      <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <span className="text-xs text-slate-500 ml-2">zsh — 80x24</span>
      </div>
      <div className="p-4 min-h-[120px] text-ide-accent">
        <pre className="whitespace-pre-wrap">
          {text}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-ide-accent ml-1"
          />
        </pre>
      </div>
    </div>
  );
};