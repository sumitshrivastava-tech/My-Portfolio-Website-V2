"use client";

import { useState } from "react";
import Link from "next/link";

const SKILLS = [
  {
    title: "Artificial Intelligence",
    details: "Gen AI, RAG, Agentic AI, LLMs, Machine Learning",
  },
  {
    title: "Backend Engineering",
    details: "Python, FastAPI, Django, Flask, RESTful APIs",
  },
  {
    title: "Data & Analytics",
    details: "Power BI, Tableau, Looker Studio, Excel, Pandas",
  },
  {
    title: "Cloud & DevOps",
    details: "AWS, Azure, Docker, Kubernetes, CI/CD Pipelines",
  },
  {
    title: "Databases",
    details: "SQL, PostgreSQL, MongoDB, Redis, Pinecone",
  },
  {
    title: "Core Practices",
    details: "System Design, Data Structures, Open Source",
  },
];

export default function About() {
  const [activeSkill, setActiveSkill] = useState<number>(0);

  return (
    <section id="about" className="w-full bg-white py-12 md:py-24 px-5 md:px-12 lg:px-20 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-8 md:gap-16">
        
        {/* Left Column: Centered on mobile, left-aligned on desktop */}
        <div className="md:w-1/3 flex flex-col items-center text-center md:items-start md:text-left">
          <h2 className="text-3xl md:text-5xl font-extrabold text-black mb-3 md:mb-6 tracking-tight">About Me.</h2>
          <div className="w-16 md:w-20 h-2 bg-black rounded-full"></div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-5 md:gap-6 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed font-medium text-center md:text-left">
          <p>
            I recently graduated with a B.Tech in Computer Science (AI &amp; ML) from IES IPS Academy Indore. As a freelance Data &amp; AI Consultant, I thrive on building intelligent, production-ready solutions that solve real-world business challenges. 
          </p>
          <p>
            For me, technology is a lifelong pursuit. I am driven by a mindset of continuous learning—improving my craft daily by engineering ambitious projects, publishing research papers on emerging AI concepts, and sharing insights through technical blogs. Whether I am designing agentic AI workflows or scaling cloud infrastructure, my focus is always on delivering robust, high-impact results that drive innovation.
          </p>
          
          {/* Working Route Links for Experience & Education */}
          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 sm:gap-4 mt-1 mb-2 md:mt-2 md:mb-4 max-w-[380px] sm:max-w-none mx-auto md:mx-0 w-full sm:w-auto">
            <Link href="/experience" className="bg-transparent border-[2px] sm:border-[2.5px] border-black text-black px-4 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm hover:bg-black hover:text-white hover:-translate-y-1 transition-all flex items-center justify-center sm:w-max sm:min-w-[150px]">
              Experience
            </Link>
            <Link href="/education" className="bg-transparent border-[2px] sm:border-[2.5px] border-black text-black px-4 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm hover:bg-black hover:text-white hover:-translate-y-1 transition-all flex items-center justify-center sm:w-max sm:min-w-[150px]">
              Education
            </Link>
          </div>
          
          {/* MOBILE ONLY: Compact 3x2 Heading-Only Grid + Expandable Detail Box Below */}
          <div className="sm:hidden mt-1 text-left">
            <div className="grid grid-cols-3 gap-2">
              {SKILLS.map((skill, index) => {
                const isSelected = activeSkill === index;
                return (
                  <button
                    key={skill.title}
                    type="button"
                    onClick={() => setActiveSkill(index)}
                    aria-expanded={isSelected}
                    className={`p-2.5 rounded-xl border text-center transition-all flex items-center justify-center min-h-[52px] ${
                      isSelected
                        ? "bg-black text-white border-black shadow-md"
                        : "bg-gray-50 text-black border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <span className="text-[11px] font-bold leading-tight">{skill.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Skill Details Box */}
            <div className="mt-2.5 p-3.5 bg-gray-50 border-l-4 border-black rounded-r-xl shadow-sm">
              <p className="text-xs font-extrabold text-black mb-1">{SKILLS[activeSkill].title}</p>
              <p className="text-xs text-gray-700 leading-relaxed">{SKILLS[activeSkill].details}</p>
            </div>
          </div>

          {/* TABLET & DESKTOP: Full Cards Grid Preserved */}
          <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mt-4 text-left">
            {SKILLS.map((skill) => (
              <div
                key={skill.title}
                className="border-l-4 border-black pl-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <h3 className="text-lg md:text-xl font-bold text-black">{skill.title}</h3>
                <p className="text-sm mt-1.5 text-gray-600 leading-snug">{skill.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
