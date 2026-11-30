"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaBars, FaXmark } from "react-icons/fa6";

export default function Hero() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <section className="relative min-h-[88vh] md:min-h-screen w-full bg-[#E5E5E5] overflow-hidden flex flex-col">
      
      {/* DESKTOP ONLY: The Black Diagonal Background */}
      <div 
        className="hidden md:block absolute top-0 right-0 w-full h-full bg-black z-0 pointer-events-none"
        style={{ clipPath: "polygon(52% 0, 100% 0, 100% 100%, 44% 100%)" }}
      ></div>

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center px-5 md:px-12 lg:px-20 py-4 md:py-8 w-full max-w-[1920px] mx-auto">
        <div className="text-2xl md:text-3xl font-black tracking-tighter text-black z-50">
          <span className="border-b-4 border-black pb-1">SS</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 lg:gap-10 text-sm font-semibold text-white">
          <a href="/#about" className="hover:text-gray-300 transition-colors">About me</a>
          <a href="/#services" className="hover:text-gray-300 transition-colors">Services</a>
          <Link href="/portfolio" className="hover:text-gray-300 transition-colors">Portfolio</Link>
          <Link href="/research" prefetch={false} className="hover:text-gray-300 transition-colors">Research</Link>
          <Link href="/blog" className="hover:text-gray-300 transition-colors">Blog</Link>
          <a href="/#contact" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors ml-2 shadow-lg">
            CONTACT ME
          </a>
        </div>

        <div className="lg:hidden z-50">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="text-black p-1.5 focus:outline-none"
          >
            {isMobileMenuOpen ? <FaXmark className="w-7 h-7" /> : <FaBars className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu Overlay */}
      <div 
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 bg-white text-black z-40 flex flex-col items-center justify-center gap-8 text-2xl font-black transition-transform duration-300 lg:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full pointer-events-none invisible"}`}
      >
        <a href="/#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition-colors">About me</a>
        <a href="/#services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition-colors">Services</a>
        <Link href="/portfolio" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition-colors">Portfolio</Link>
        <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gray-600 transition-colors">Blog</Link>
        <Link href="/research" onClick={() => setIsMobileMenuOpen(false)} prefetch={false} className="hover:text-gray-600 transition-colors">Research</Link>
        <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-black text-white px-10 py-4 rounded-full text-lg mt-4 shadow-lg">
          CONTACT ME
        </a>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-grow flex flex-col md:flex-row items-center justify-center md:justify-start max-w-[1920px] mx-auto w-full px-5 md:px-12 lg:px-20 pb-10 md:pb-20 pt-2 md:-mt-16">
        <div className="w-full md:w-[60%] flex flex-col justify-center items-center md:items-start text-center md:text-left z-20 mt-4 md:mt-24">
          <p className="text-lg md:text-2xl font-bold text-gray-800 mb-1.5 md:mb-2">Hi, I am</p>
          <h1 className="text-[2.75rem] leading-[1.08] sm:text-6xl md:text-[5.5rem] font-extrabold text-black tracking-tight md:leading-[1.05] mb-3 md:mb-5">
            Sumit <br className="hidden md:block"/> Shrivastava
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-800 font-semibold max-w-[340px] sm:max-w-[450px] leading-relaxed mb-7 md:mb-8">
            Remote Data & AI Consultant | Building Intelligent Cloud and Backend Solutions for clients worldwide.
          </p>

          {/* CTA Buttons: Side-by-side 2-column row on mobile */}
          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-4 mb-7 md:mb-10 w-full max-w-[380px] sm:max-w-none sm:w-auto">
            <a href="#contact" className="bg-black text-white px-3 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-lg hover:bg-gray-800 hover:-translate-y-1 transition-all flex items-center justify-center text-center leading-tight">
              Let&apos;s Discuss Your Project
            </a>
            <Link href="/portfolio" className="bg-white border-[2px] sm:border-[2.5px] border-black text-black px-3 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold hover:bg-black hover:text-white hover:-translate-y-1 transition-all flex items-center justify-center text-center leading-tight">
              View My Work.
            </Link>
          </div>

          {/* Social & CV Icons: Centered on mobile, left-aligned on desktop */}
          <div className="flex gap-3 sm:gap-4 justify-center md:justify-start flex-wrap">
            <a href="https://drive.google.com/file/d/1scmAQ9k-ZOee6rveKvGb81uTgUCwppgU/view?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="View my CV" className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-gray-300 flex items-center justify-center text-black hover:-translate-y-1 transition-all">
              <span className="font-bold text-base md:text-xl">CV</span>
            </a>
            <a href="https://github.com/sumitshrivastava-tech" target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub profile" className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-gray-300 flex items-center justify-center text-black hover:-translate-y-1 transition-all">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/sumitshrivastava-tech" target="_blank" rel="noopener noreferrer" aria-label="Visit my LinkedIn profile" className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-gray-300 flex items-center justify-center text-black hover:-translate-y-1 transition-all">
              <FaLinkedinIn className="w-5 h-5" />
            </a>
            <a href="https://x.com/sumitshri_" target="_blank" rel="noopener noreferrer" aria-label="Visit my X profile" className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-gray-300 flex items-center justify-center text-black hover:-translate-y-1 transition-all">
              <FaXTwitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Side: Portrait Image (HIDDEN ON MOBILE, VISIBLE ON DESKTOP) */}
        <div className="hidden md:flex absolute bottom-0 right-[8%] w-[35%] max-w-[500px] pointer-events-none justify-center z-10 mt-auto">
          <Image src="/portfolio_dp.png" alt="Sumit Shrivastava" width={500} height={667} className="object-contain object-bottom w-full h-auto drop-shadow-2xl" priority />
        </div>
      </div>
    </section>
  );
}
