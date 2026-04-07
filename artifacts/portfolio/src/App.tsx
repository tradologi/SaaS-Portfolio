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
  Cpu,
  Download,
  Server,
  BarChart3,
  Search,
  Bot,
  Globe
} from "lucide-react";

const AnimatedCounter = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = value;
    if (start === end) return;
    const totalDur = 2000;
    const incrementTime = (totalDur / end) * 3;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value, hasStarted]);

  return (
    <motion.div
      className="flex flex-col"
      onViewportEnter={() => setHasStarted(true)}
      viewport={{ once: true }}
    >
      <span className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
        {count}{suffix}
      </span>
      <span className="text-sm md:text-base text-slate-400 font-medium">{label}</span>
    </motion.div>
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

const projects = [
  {
    title: "SwipeSmart AI",
    description: "AI-powered FinTech assistant that recommends best credit card for cashback using RAG pipeline.",
    tags: ["Python", "LangChain", "FAISS", "GPT-4o-mini", "BeautifulSoup", "Vector Search"],
    icon: <Cpu className="w-8 h-8 text-teal-400" />,
    color: "teal"
  },
  {
    title: "ExpenseChat.ai",
    description: "AI-based personal finance assistant with natural language queries and real-time analytics dashboard.",
    tags: ["React", "Vite", "Recharts", "Gemini API", "Context API", "NLP"],
    icon: <LineChart className="w-8 h-8 text-purple-400" />,
    color: "purple"
  },
  {
    title: "NextFlow",
    description: "Drag-and-drop node-based LLM pipeline builder with DAG execution and visual workflow management.",
    tags: ["Next.js", "TypeScript", "React Flow", "Gemini API", "Trigger.dev"],
    icon: <Layout className="w-8 h-8 text-blue-400" />,
    color: "blue"
  },
  {
    title: "AI Chatbot Assistant",
    description: "Conversational AI chatbot using LLM APIs with contextual memory and prompt engineering.",
    tags: ["React", "Gemini API", "Node.js", "Prompt Engineering"],
    icon: <Bot className="w-8 h-8 text-yellow-400" />,
    color: "yellow"
  },
  {
    title: "Data Analytics Dashboard",
    description: "Interactive dashboard analyzing large datasets with rich visual insights and automated reporting.",
    tags: ["Power BI", "Python", "Pandas", "SQL", "Data Viz"],
    icon: <BarChart3 className="w-8 h-8 text-green-400" />,
    color: "green"
  },
  {
    title: "ML Customer Segmentation",
    description: "Machine learning model achieving 84% accuracy for intelligent customer segmentation and targeting.",
    tags: ["Python", "Scikit-learn", "Pandas", "Feature Engineering", "ML"],
    icon: <BrainCircuit className="w-8 h-8 text-pink-400" />,
    color: "pink"
  },
  {
    title: "RAG Document Search",
    description: "Semantic search engine for documents using embeddings, vector retrieval, and LLM-powered answers.",
    tags: ["LangChain", "FAISS", "LLM", "Embeddings", "Vector DB"],
    icon: <Search className="w-8 h-8 text-orange-400" />,
    color: "orange"
  },
  {
    title: "Portfolio Website",
    description: "Modern SaaS-style developer portfolio with glassmorphism UI, scroll animations, and dark theme.",
    tags: ["React", "Tailwind", "Framer Motion", "Vite"],
    icon: <Globe className="w-8 h-8 text-cyan-400" />,
    color: "cyan"
  }
];

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code2 size={20} className="text-blue-400" />,
    skills: ["Python", "C++", "SQL", "R", "JavaScript", "TypeScript"]
  },
  {
    title: "Frontend",
    icon: <Layout size={20} className="text-purple-400" />,
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Recharts"]
  },
  {
    title: "Backend",
    icon: <Server size={20} className="text-green-400" />,
    skills: ["Node.js", "Express", "REST APIs"]
  },
  {
    title: "AI / ML",
    icon: <BrainCircuit size={20} className="text-teal-400" />,
    skills: ["LangChain", "RAG", "GPT-4o-mini", "Gemini API", "PyTorch", "Transformers", "Fine-tuning", "FAISS", "Vector DBs"]
  },
  {
    title: "Data & Tools",
    icon: <Terminal size={20} className="text-yellow-400" />,
    skills: ["Power BI", "Tableau", "MySQL", "PostgreSQL", "MongoDB", "Git", "Docker", "Postman"]
  }
];

const glowColors: Record<string, string> = {
  teal: "rgba(20,184,166,0.15)",
  purple: "rgba(168,85,247,0.15)",
  blue: "rgba(59,130,246,0.15)",
  yellow: "rgba(234,179,8,0.15)",
  green: "rgba(34,197,94,0.15)",
  pink: "rgba(236,72,153,0.15)",
  orange: "rgba(249,115,22,0.15)",
  cyan: "rgba(6,182,212,0.15)"
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 60], ["rgba(10,15,30,0)", "rgba(10,15,30,0.85)"]);
  const navBorder = useTransform(scrollY, [0, 60], ["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"]);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen text-slate-300 selection:bg-purple-500/30 font-sans overflow-x-hidden">

      {/* ─── NAVBAR ─── */}
      <motion.nav
        style={{ backgroundColor: navBg, borderColor: navBorder, borderBottomWidth: "1px" }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="text-2xl font-bold tracking-tighter text-gradient">
            Pradeep.
          </button>

          <div className="hidden md:flex items-center gap-8">
            {["about", "skills", "projects", "experience", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-sm font-medium capitalize text-slate-300 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Pradeep_Singh_Resume.pdf"
              className="btn-outline px-4 py-2 text-sm flex items-center gap-2"
            >
              <Download size={15} />
              Resume
            </a>
            <button onClick={() => scrollTo("contact")} className="btn-primary px-5 py-2 text-sm">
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

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass absolute top-full left-0 right-0 p-6 flex flex-col gap-4"
          >
            {["about", "skills", "projects", "experience", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="text-base font-medium capitalize text-left text-slate-300 hover:text-white py-2 border-b border-white/5"
              >
                {item}
              </button>
            ))}
            <a
              href="/resume.pdf"
              download="Pradeep_Singh_Resume.pdf"
              className="btn-outline text-center flex items-center justify-center gap-2 mt-2"
            >
              <Download size={15} />
              Download Resume
            </a>
          </motion.div>
        )}
      </motion.nav>

      {/* ─── HERO ─── */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 flex items-center justify-center min-h-[92vh]">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="glow-blob w-[350px] h-[350px] bg-blue-500/25 top-1/4 left-1/4" />
        <div className="glow-blob w-[450px] h-[450px] bg-purple-500/20 bottom-1/4 right-1/4" />
        <div className="glow-blob w-[280px] h-[280px] bg-teal-500/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-teal-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
              </span>
              Available for new opportunities
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.05]">
              Building{" "}
              <span className="text-gradient">Intelligent</span>,{" "}
              <br className="hidden md:block" />
              <span className="text-gradient">Scalable</span> AI Systems
            </h1>

            <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              AI/ML Engineer specializing in LLM apps, RAG pipelines, and full-stack AI systems.
              Turning complex data into elegant, impactful solutions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* PRIMARY: Download Resume */}
              <motion.a
                href="/resume.pdf"
                download="Pradeep_Singh_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full sm:w-auto px-8 py-4 text-base flex items-center justify-center gap-2 group"
              >
                <Download size={18} />
                Download Resume
              </motion.a>

              <motion.button
                onClick={() => scrollTo("projects")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline w-full sm:w-auto px-8 py-4 text-base flex items-center justify-center gap-2 group"
              >
                View Projects
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.a
                href="https://github.com/singhxpradeep"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline w-full sm:w-auto px-8 py-4 text-base flex items-center justify-center gap-2"
              >
                <Github size={18} />
                GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-20 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { value: 7, label: "Projects Built", suffix: "+", icon: <BrainCircuit size={22} className="text-purple-400" /> },
              { value: 70, label: "Data Points Processed", suffix: "K+", icon: <Database size={22} className="text-blue-400" /> },
              { value: 84, label: "Model Accuracy", suffix: "%", icon: <LineChart size={22} className="text-teal-400" /> },
              { value: 40, label: "Efficiency Boost", suffix: "%", icon: <Zap size={22} className="text-yellow-400" /> }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="glass-card p-6 md:p-8 group"
              >
                <div className="mb-4 p-3 bg-white/5 rounded-lg inline-block group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <AnimatedCounter value={stat.value} label={stat.label} suffix={stat.suffix} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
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
                  Final-year B.Tech AI/ML student building production-grade LLM apps using Next.js, LangChain,
                  and RAG pipelines. Passionate about scalable AI systems and real-world problem solving.
                </p>
                <ul className="space-y-4">
                  {[
                    "AI-powered applications",
                    "Real-time analytics",
                    "Scalable architectures"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-200 font-medium">
                      <div className="h-6 w-6 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 size={14} className="text-teal-400" />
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
                className="glass p-8 rounded-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full filter blur-[60px] opacity-60 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full filter blur-[60px] opacity-60 pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white shadow-lg flex-shrink-0">
                      PS
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Pradeep Singh</h3>
                      <p className="text-slate-400 text-sm">AI/ML Engineer & Full-Stack Developer</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      ["Location", "India"],
                      ["Education", "B.Tech in AI & ML"],
                      ["Status", "Final Year"],
                      ["Focus", "LLMs · RAG · Full-Stack AI"]
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between items-center text-sm border-b border-white/5 pb-3 last:border-0">
                        <span className="text-slate-400">{label}</span>
                        <span className={`font-medium ${label === "Status" ? "text-teal-400" : "text-white"}`}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section id="skills" className="py-24 px-6 relative" style={{ background: "rgba(255,255,255,0.015)" }}>
        <div className="container mx-auto">
          <SectionHeading align="center">Technical Arsenal</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className={`glass-card p-7 group ${idx === 3 ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-white/5 rounded-lg">{cat.icon}</div>
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-300 border border-white/10 group-hover:border-white/20 transition-colors"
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

      {/* ─── PROJECTS ─── */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="container mx-auto max-w-7xl">
          <SectionHeading>Featured Work</SectionHeading>
          <p className="text-slate-400 -mt-8 mb-12 text-base">8 projects spanning AI/ML, full-stack, and data engineering.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group relative flex flex-col h-full rounded-2xl glass overflow-hidden transition-all duration-300"
                style={{
                  ["--glow" as string]: glowColors[project.color]
                }}
              >
                {/* hover glow overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${glowColors[project.color]}, transparent 70%)` }}
                />
                {/* top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: `linear-gradient(90deg, transparent, ${glowColors[project.color].replace("0.15", "0.6")}, transparent)` }}
                />

                <div className="p-6 flex-grow flex flex-col relative z-10">
                  <div className="mb-5 p-3 glass rounded-xl w-fit">
                    {project.icon}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-teal-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm mb-5 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 text-[11px] font-semibold rounded text-slate-300 bg-white/8 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <a
                      href="#"
                      className="flex-1 text-center py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-xs transition-colors border border-white/5 flex items-center justify-center gap-1.5"
                    >
                      <Github size={13} /> Code
                    </a>
                    <a
                      href="#"
                      className="flex-1 text-center py-2 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 font-medium text-xs transition-colors border border-teal-500/20 flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink size={13} /> Live
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section id="experience" className="py-24 px-6 relative" style={{ background: "rgba(255,255,255,0.015)" }}>
        <div className="container mx-auto max-w-4xl">
          <SectionHeading align="center">Experience</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 md:p-10 rounded-2xl border-l-4 border-l-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.12)] transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <span className="inline-block text-blue-400 font-bold uppercase tracking-widest text-xs mb-2 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                  IBM SkillsBuild
                </span>
                <h3 className="text-2xl font-bold text-white mt-3">AI/ML Intern</h3>
              </div>
              <span className="text-slate-500 text-sm font-medium mt-1 md:text-right">Summer Internship</span>
            </div>

            <p className="text-slate-300 leading-relaxed text-base mb-6">
              Analyzed 70K+ financial transactions, built ML models achieving 84% accuracy,
              and created Power BI dashboards improving reporting efficiency by 25%.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Python", "Scikit-learn", "Power BI", "Pandas", "ML Modeling", "Data Analysis"].map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-medium rounded bg-white/5 text-slate-300 border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/15 pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/20 filter blur-[120px] rounded-t-full pointer-events-none" />

        <div className="container mx-auto text-center relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Let's build something{" "}
              <span className="text-gradient">amazing</span>{" "}
              together
            </h2>

            <p className="text-xl text-slate-400 mb-4">
              Currently seeking new opportunities and open to exciting projects.
            </p>
            <p className="text-slate-500 mb-12 text-sm">
              pradeepsingh73856@gmail.com
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="mailto:pradeepsingh73856@gmail.com"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary w-full sm:w-auto px-10 py-5 text-base flex items-center justify-center gap-3"
              >
                <Mail size={20} />
                Email Me
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/singhxpradeep"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline w-full sm:w-auto px-10 py-5 text-base flex items-center justify-center gap-3"
              >
                <Linkedin size={20} />
                LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-8 text-center border-t border-white/10 relative z-10">
        <p className="text-slate-600 text-sm font-medium">
          © {new Date().getFullYear()} Pradeep Singh — Built with React, Tailwind & Framer Motion
        </p>
      </footer>
    </div>
  );
}
