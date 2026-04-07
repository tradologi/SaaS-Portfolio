import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Database, 
  LineChart, 
  BrainCircuit, 
  CheckCircle2, 
  Menu, 
  X,
  Zap,
  Layout,
  Terminal,
  Cpu
} from "lucide-react";
import { Switch, Route, Router as WouterRouter } from "wouter";

const AnimatedCounter = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMilSecDur = 2000;
    let incrementTime = (totalMilSecDur / end) * 3;

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col">
      <span className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
        {count}{suffix}
      </span>
      <span className="text-sm md:text-base text-gray-400 font-medium">{label}</span>
    </div>
  );
};

const SectionHeading = ({ children, align = "left" }: { children: React.ReactNode, align?: "left" | "center" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""}`}
  >
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
      {children}
    </h2>
    <div className={`h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mt-4 rounded-full ${align === "center" ? "mx-auto" : ""}`} />
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 50], ["rgba(10, 15, 30, 0)", "rgba(10, 15, 30, 0.8)"]);
  const navBorder = useTransform(scrollY, [0, 50], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-slate-300 selection:bg-purple-500/30 font-sans overflow-x-hidden">
      
      {/* NAVBAR */}
      <motion.nav 
        style={{ backgroundColor: navBg, borderColor: navBorder, borderBottomWidth: '1px' }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold tracking-tighter text-gradient">
            Pradeep.
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button onClick={() => scrollTo('contact')} className="btn-primary">
              Hire Me
            </button>
          </div>

          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass absolute top-full left-0 right-0 p-6 flex flex-col gap-4 border-t-0 border-x-0">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-lg font-medium text-left text-slate-300 hover:text-white py-2"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </motion.nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
        
        {/* Glow blobs */}
        <div className="glow-blob w-[300px] h-[300px] bg-blue-500/30 top-1/4 left-1/4"></div>
        <div className="glow-blob w-[400px] h-[400px] bg-purple-500/20 bottom-1/4 right-1/4"></div>
        <div className="glow-blob w-[250px] h-[250px] bg-teal-500/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-teal-300 border-teal-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-tight">
              Building <span className="text-gradient">Intelligent</span>, <br className="hidden md:block" />
              <span className="text-gradient">Scalable</span> AI Systems
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              AI/ML Engineer specializing in LLM apps, RAG pipelines, and full-stack AI systems. Turning complex data into elegant solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => scrollTo('projects')} className="btn-primary w-full sm:w-auto px-8 py-4 text-lg flex items-center justify-center gap-2 group">
                View Projects
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto px-8 py-4 text-lg flex items-center justify-center gap-2">
                <Github size={20} />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: 3, label: "AI Projects Built", suffix: "+", icon: <BrainCircuit size={24} className="text-purple-400" /> },
              { value: 70, label: "Data Points Processed", suffix: "K+", icon: <Database size={24} className="text-blue-400" /> },
              { value: 84, label: "Model Accuracy", suffix: "%", icon: <LineChart size={24} className="text-teal-400" /> },
              { value: 40, label: "Efficiency Boost", suffix: "%", icon: <Zap size={24} className="text-yellow-400" /> }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-8 group"
              >
                <div className="mb-4 p-3 bg-white/5 rounded-lg inline-block group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <AnimatedCounter value={stat.value} label={stat.label} suffix={stat.suffix} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <SectionHeading>About Me</SectionHeading>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-lg text-slate-300 leading-relaxed mb-8">
                  Final-year B.Tech student in AI & Machine Learning with hands-on experience building production-grade LLM applications using Next.js, TypeScript, LangChain, and RAG pipelines. Passionate about building scalable AI systems that solve real-world problems.
                </p>
                
                <ul className="space-y-4 mb-8">
                  {[
                    "AI-powered applications",
                    "Real-time analytics",
                    "Scalable architectures"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-200 font-medium">
                      <div className="h-6 w-6 rounded-full bg-teal-500/20 flex items-center justify-center">
                        <CheckCircle2 size={16} className="text-teal-400" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full filter blur-[60px] opacity-60"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full filter blur-[60px] opacity-60"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                      PS
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Pradeep Singh</h3>
                      <p className="text-slate-400">AI/ML Engineer</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Location</span>
                      <span className="text-white font-medium">India</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Education</span>
                      <span className="text-white font-medium">B.Tech in AI & ML</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Status</span>
                      <span className="text-teal-400 font-medium">Final Year</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 relative bg-white/[0.02]">
        <div className="container mx-auto">
          <SectionHeading align="center">Technical Arsenal</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 max-w-5xl mx-auto">
            {[
              { 
                title: "Programming Languages", 
                icon: <Code2 size={20} className="text-blue-400" />,
                skills: ["Python", "C++", "SQL", "R"] 
              },
              { 
                title: "Frontend", 
                icon: <Layout size={20} className="text-purple-400" />,
                skills: ["React", "Vite", "Tailwind CSS", "TypeScript"] 
              },
              { 
                title: "AI/ML", 
                icon: <BrainCircuit size={20} className="text-teal-400" />,
                skills: ["LangChain", "RAG", "GPT-4o-mini", "Gemini API", "PyTorch"] 
              },
              { 
                title: "Tools & Platforms", 
                icon: <Terminal size={20} className="text-yellow-400" />,
                skills: ["Git", "Docker", "Power BI", "Tableau"] 
              }
            ].map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-8 group hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-white/5 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 rounded-md text-sm font-medium bg-white/5 text-slate-300 border border-white/10 group-hover:border-white/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <SectionHeading>Featured Work</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "SwipeSmart AI",
                description: "AI-powered credit card reward optimizer using RAG pipelines and LangChain.",
                tags: ["Python", "LLMs", "FAISS", "RAG"],
                icon: <Cpu className="w-10 h-10 text-teal-400" />
              },
              {
                title: "ExpenseChat.ai",
                description: "AI finance assistant with natural language queries and real-time analytics.",
                tags: ["React", "Vite", "AI Chatbot", "TypeScript"],
                icon: <LineChart className="w-10 h-10 text-purple-400" />
              },
              {
                title: "NextFlow",
                description: "Node-based LLM workflow builder with Gemini API and DAG execution.",
                tags: ["Next.js", "TypeScript", "Gemini API", "DAG"],
                icon: <Layout className="w-10 h-10 text-blue-400" />
              }
            ].map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col h-full rounded-2xl glass border-t border-white/20 overflow-hidden hover:scale-[1.02] transition-transform duration-300"
              >
                {/* Gradient Border Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="p-8 flex-grow flex flex-col relative z-10">
                  <div className="mb-6 p-4 glass rounded-xl w-fit inline-block">
                    {project.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-teal-300 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 mb-8 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-semibold tracking-wide rounded text-slate-300 bg-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <a href="#" className="flex-1 text-center py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-colors border border-white/5 flex items-center justify-center gap-2">
                      <Github size={16} /> Code
                    </a>
                    <a href="#" className="flex-1 text-center py-2.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 font-medium text-sm transition-colors border border-teal-500/30 flex items-center justify-center gap-2">
                      <ExternalLink size={16} /> Live
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 relative bg-white/[0.02]">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading align="center">Experience</SectionHeading>
          
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Desktop timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
              
              {/* Single Experience Item */}
              <div className="relative md:w-1/2 md:pr-12 md:ml-0 group">
                <div className="absolute -left-10 md:left-auto md:-right-3 top-6 w-6 h-6 rounded-full border-4 border-[#0a0f1e] bg-blue-500 z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                
                <div className="glass p-8 rounded-2xl border-l-4 border-l-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-shadow">
                  <div className="flex flex-col mb-4">
                    <span className="text-blue-400 font-bold mb-1 uppercase tracking-wider text-sm">IBM SkillsBuild</span>
                    <h3 className="text-2xl font-bold text-white mb-2">AI/ML Intern</h3>
                    <span className="text-slate-500 text-sm font-medium">Summer Internship</span>
                  </div>
                  
                  <p className="text-slate-300 leading-relaxed">
                    Analyzed 70K+ financial transactions, built ML models achieving 84% accuracy, and created Power BI dashboards improving reporting efficiency by 25%.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        {/* Deep gradient background with glow orb */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/20 filter blur-[120px] rounded-t-full pointer-events-none"></div>
        
        <div className="container mx-auto text-center relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Let's build something <span className="text-gradient">amazing</span> together
            </h2>
            
            <p className="text-xl text-slate-400 mb-12">
              Currently seeking new opportunities and open to exciting projects.
              My inbox is always open.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="mailto:pradeepsingh73856@gmail.com" className="btn-primary w-full sm:w-auto px-10 py-5 text-lg flex items-center justify-center gap-3">
                <Mail size={22} />
                Email Me
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto px-10 py-5 text-lg flex items-center justify-center gap-3">
                <Linkedin size={22} />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center border-t border-white/10 glass mt-auto relative z-10">
        <p className="text-slate-500 font-medium">
          © {new Date().getFullYear()} Pradeep Singh. Designed with precision.
        </p>
      </footer>
    </div>
  );
}
