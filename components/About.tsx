export default function About() {
  return (
    <section id="about" className="w-full bg-white py-12 md:py-24 px-5 md:px-12 lg:px-20 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-8 md:gap-16">
        
        <div className="md:w-1/3">
          <h2 className="text-3xl md:text-5xl font-extrabold text-black mb-3 md:mb-6 tracking-tight">About Me.</h2>
          <div className="w-16 md:w-20 h-2 bg-black rounded-full"></div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-5 md:gap-6 text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed font-medium">
          <p>
            I recently graduated with a B.Tech in Computer Science (AI & ML) from IES IPS Academy Indore. As a freelance Data & AI Consultant, I thrive on building intelligent, production-ready solutions that solve real-world business challenges. 
          </p>
          <p>
            For me, technology is a lifelong pursuit. I am driven by a mindset of continuous learning—improving my craft daily by engineering ambitious projects, publishing research papers on emerging AI concepts, and sharing insights through technical blogs. Whether I am designing agentic AI workflows or scaling cloud infrastructure, my focus is always on delivering robust, high-impact results that drive innovation.
          </p>
          
          {/* Experience & Education Buttons: Side-by-side 2-column row on mobile */}
          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 sm:gap-4 mt-1 mb-2 md:mt-2 md:mb-4">
            <a href="#experience" className="bg-transparent border-[2px] sm:border-[2.5px] border-black text-black px-4 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm hover:bg-black hover:text-white hover:-translate-y-1 transition-all flex items-center justify-center sm:w-max sm:min-w-[150px]">
              Experience
            </a>
            <a href="#education" className="bg-transparent border-[2px] sm:border-[2.5px] border-black text-black px-4 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm hover:bg-black hover:text-white hover:-translate-y-1 transition-all flex items-center justify-center sm:w-max sm:min-w-[150px]">
              Education
            </a>
          </div>
          
          {/* Skills Grid: 3 columns x 2 rows on mobile, 2 cols on sm, 3 cols on xl */}
          <div className="grid grid-cols-3 sm:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-4 md:gap-5 mt-2 md:mt-4">
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Artificial Intelligence</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">Gen AI, RAG, Agentic AI, LLMs, Machine Learning</p>
            </div>
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Backend Engineering</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">Python, FastAPI, Django, Flask, RESTful APIs</p>
            </div>
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Data & Analytics</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">Power BI, Tableau, Looker Studio, Excel, Pandas</p>
            </div>
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Cloud & DevOps</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">AWS, Azure, Docker, Kubernetes, CI/CD Pipelines</p>
            </div>
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Databases</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">SQL, PostgreSQL, MongoDB, Redis, Pinecone</p>
            </div>
            <div className="border-l-[3px] sm:border-l-4 border-black pl-2.5 p-2.5 sm:pl-4 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-r-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <h3 className="text-xs sm:text-lg md:text-xl font-bold text-black leading-tight">Core Practices</h3>
              <p className="text-[10px] sm:text-sm mt-1 sm:mt-1.5 text-gray-600 leading-snug">System Design, Data Structures, Open Source</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
