"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileCode, FileJson, FileText, ChevronRight, Terminal } from "lucide-react";
import { USER_DATA } from "@/constants/data";

const files = [
  { name: "Education.md", icon: <FileText size={16} className="text-editor-accent" />, type: "markdown" },
  { name: "Technical_Skills.json", icon: <FileJson size={16} className="text-yellow-400" />, type: "json" },
  { name: "Projects.cpp", icon: <FileCode size={16} className="text-editor-accent" />, type: "cpp" },
];

export default function IDEPortfolio() {
  const [activeFile, setActiveFile] = useState(files[0]);
  const [consoleText, setConsoleText] = useState("");
  const fullSummary = "> npx ajit-kumar-patel --status 'Looking for opportunities' \n Developing robust systems at SIRT Bhopal. Solving 100+ LeetCode challenges. Building the future with Java and C++...";

  // Typing effect for the console
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setConsoleText(fullSummary.slice(0, i));
      i++;
      if (i > fullSummary.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-editor-bg text-editor-text font-mono text-sm overflow-hidden">
      {/* Top Bar (Mock) */}
      <div className="h-8 bg-editor-sidebar flex items-center px-4 border-b border-black/20 text-xs">
        Ajit-Kumar-Patel — Portfolio
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-editor-sidebar hidden md:flex flex-col border-r border-black/20">
          <div className="p-4 uppercase tracking-widest text-[10px] opacity-50">Explorer</div>
          {files.map((file) => (
            <div
              key={file.name}
              onClick={() => setActiveFile(file)}
              className={`flex items-center gap-2 px-4 py-1 cursor-pointer hover:bg-editor-tab ${activeFile.name === file.name ? "bg-editor-tab text-white" : ""}`}
            >
              <ChevronRight size={14} className={activeFile.name === file.name ? "rotate-90" : ""} />
              {file.icon}
              <span>{file.name}</span>
            </div>
          ))}
        </aside>

        {/* Editor Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Tabs */}
          <div className="flex bg-editor-sidebar h-9 overflow-x-auto">
            {files.map((file) => (
              <div
                key={file.name}
                onClick={() => setActiveFile(file)}
                className={`px-4 flex items-center gap-2 border-r border-black/20 cursor-pointer min-w-[120px] ${activeFile.name === file.name ? "bg-editor-activeTab border-t border-t-editor-accent" : "opacity-60"}`}
              >
                {file.icon} {file.name}
              </div>
            ))}
          </div>

          {/* Code Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            <motion.div
              key={activeFile.name}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent(activeFile)}
            </motion.div>
          </div>

          {/* Console / Output */}
          <div className="h-32 bg-editor-sidebar border-t border-black/40 flex flex-col">
            <div className="flex gap-4 px-4 py-1 border-b border-black/20 text-[10px]">
              <span className="border-b border-editor-accent text-white uppercase px-1">Output</span>
              <span className="opacity-50 uppercase">Terminal</span>
              <span className="opacity-50 uppercase">Debug Console</span>
            </div>
            <div className="p-4 text-editor-string whitespace-pre-wrap">
              {consoleText}
              <span className="animate-pulse bg-editor-accent w-2 h-4 inline-block ml-1" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function renderContent(file: any) {
  if (file.type === "cpp") {
    return (
      <div className="space-y-2">
        <p><span className="text-editor-keyword">#include</span> <span className="text-editor-string">&lt;iostream&gt;</span></p>
        <p><span className="text-editor-keyword">int</span> main() {"{"}</p>
        <div className="pl-6">
          <p className="text-gray-500">// Project: Library Management System</p>
          <p><span className="text-editor-keyword">auto</span> explanation = <span className="text-editor-string">"Uses fstream for persistent data storage."</span>;</p>
          <p className="text-editor-accent">std::cout &lt;&lt; explanation &lt;&lt; std::endl;</p>
        </div>
        <p>{"}"}</p>
      </div>
    );
  }
  if (file.type === "json") {
    return (
      <pre className="text-yellow-200">
        {JSON.stringify({ skills: USER_DATA.skills }, null, 2)}
      </pre>
    );
  }
  return (
    <div className="prose prose-invert">
      <h1 className="text-editor-accent"># {USER_DATA.education.institution}</h1>
      <p>{USER_DATA.education.degree}</p>
      <p className="text-editor-string">Class of {USER_DATA.education.duration}</p>
    </div>
  );
}