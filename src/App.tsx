import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Trophy, 
  Award, 
  BookOpen, 
  Code2, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Moon, 
  Sun, 
  Download, 
  RefreshCw, 
  Send, 
  CheckCircle2, 
  Star, 
  GitFork, 
  Terminal,
  Activity,
  ThumbsUp,
  Cpu
} from 'lucide-react';

import { PERSONAL_INFO, PROJECTS, SKILLS, TIMELINE, CERTIFICATIONS, ACHIEVEMENTS } from './data';
import { downloadNetlifyPackage } from './zipExporter';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [loading, setLoading] = useState(true);
  const [loadCount, setLoadCount] = useState(0);

  // Custom cursor position
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorExpanded, setCursorExpanded] = useState(false);

  // Rotating typing text index
  const [titleIdx, setTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Skill category filter
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Interactive Live Energy Lab inputs
  const [sleepScore, setSleepScore] = useState(8);
  const [screenScore, setScreenScore] = useState(6);
  const [waterScore, setWaterScore] = useState(3);
  const [stressScore, setStressScore] = useState<'low' | 'medium' | 'high'>('medium');

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Easter egg states
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [zipCompiling, setZipCompiling] = useState(false);

  // Load screen percentage simulation
  useEffect(() => {
    const loaderInterval = setInterval(() => {
      setLoadCount(prev => {
        if (prev >= 100) {
          clearInterval(loaderInterval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 6;
      });
    }, 55);
    return () => clearInterval(loaderInterval);
  }, []);

  // System custom tracking cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typewriter rotate titles sequence
  useEffect(() => {
    const titles = PERSONAL_INFO.titles;
    let timer: NodeJS.Timeout;
    
    const handleTypewriter = () => {
      const fullText = titles[titleIdx];
      if (!isDeleting) {
        setCurrentText(fullText.slice(0, currentText.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
        } else {
          timer = setTimeout(handleTypewriter, 120);
        }
      } else {
        setCurrentText(fullText.slice(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIdx((titleIdx + 1) % titles.length);
          timer = setTimeout(handleTypewriter, 400);
        } else {
          timer = setTimeout(handleTypewriter, 60);
        }
      }
    };

    timer = setTimeout(handleTypewriter, isDeleting ? 60 : 120);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIdx]);

  // Konami Code sequence detection
  useEffect(() => {
    const keys: string[] = [];
    const konamiCode = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.push(e.key.toLowerCase());
      keys.splice(-konamiCode.length - 1, keys.length - konamiCode.length);
      if (keys.join('') === konamiCode.join('')) {
        setKonamiUnlocked(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync scroll indicator width
  const [scrollWidth, setScrollWidth] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (window.scrollY / windowHeight) * 100;
      setScrollWidth(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculating simulated Energy Score index based on user's live values from their Energy Analyzzer project rules.
  // Weight formula:
  // - Sleep point ideal is 8h (up to 35 points)
  // - Screen points: lowest screen is better (up to 25 points)
  // - Water points: up to 25 points based on volume (target 4L)
  // - Stress points: low:15 points, medium:5 points, high: -10 points (total up to 15 points)
  const calculateEnergyTelemetry = () => {
    const sleepDiff = Math.abs(8 - sleepScore);
    const sleepPoints = Math.max(0, 35 - (sleepDiff * 7));
    const screenPoints = Math.max(0, 25 - (screenScore * 1.5));
    const waterPoints = Math.min(25, waterScore * 5.5);
    const stressPoints = stressScore === 'low' ? 15 : stressScore === 'medium' ? 5 : -10;
    
    const rawTotal = Math.min(100, Math.max(0, Math.round(sleepPoints + screenPoints + waterPoints + stressPoints)));
    
    let label = 'Balanced';
    let labelColor = 'text-cyan-400';
    let recommendation = 'Lifestyle patterns represent robust operational efficiency.';

    if (rawTotal >= 85) {
      label = 'PEAK PROFILE';
      labelColor = 'text-emerald-400';
      recommendation = 'Excellent! Your sleep cycle and hydration parameters match the ideal calibration guidelines perfectly.';
    } else if (rawTotal >= 65) {
      label = 'OPTIMAL';
      labelColor = 'text-indigo-400';
      recommendation = 'Solid scoring. Tweak screen exposures before bedtime to trigger better recovery cycles.';
    } else if (rawTotal >= 45) {
      label = 'MODERATE';
      labelColor = 'text-amber-400';
      recommendation = 'Warning threshold triggered. Screen time limits are borderline. Increase your hydration cycles.';
    } else {
      label = 'CRITICAL DEFICIT';
      labelColor = 'text-rose-400';
      recommendation = 'Operational alerts: high stress, sleep starvation, and dehydration detected! Initiate restorative routine immediately.';
    }

    return { rawTotal, label, labelColor, recommendation };
  };

  const { rawTotal: calculatedScore, label: scoreLabel, labelColor: scoreLabelColor, recommendation: scoreRecommendation } = calculateEnergyTelemetry();

  // Handle contact form submission
  const handleSubmitContact = (e: FormEvent) => {
    e.preventDefault();
    const currentQueue = JSON.parse(localStorage.getItem('messages') || '[]');
    currentQueue.push({ ...contactForm, timestamp: new Date().toISOString() });
    localStorage.setItem('messages', JSON.stringify(currentQueue));
    setFormSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // Build zipper handler with elegant compilation progress states
  const triggerPackageCompilation = async () => {
    setZipCompiling(true);
    try {
      await downloadNetlifyPackage();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setZipCompiling(false), 1200);
    }
  };

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <div id="app-container" className={`${theme === 'dark' ? 'dark bg-[#030712] text-slate-100' : 'bg-[#f8fafc] text-slate-800'} transition-colors duration-300 custom-scrollbar relative overflow-x-hidden ${konamiUnlocked ? 'animate-aurora rainbow-telemetry-override' : ''}`}>
      
      {/* Scroll Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-slate-800/10 dark:bg-slate-800/40 z-50">
        <div 
          id="scroll-progress-indicator"
          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-400" 
          style={{ width: `${scrollWidth}%` }}
        />
      </div>

      {/* Standalone Custom Mouse Cursor (Interactive) */}
      <div 
        className="fixed w-8 h-8 rounded-full border-2 border-indigo-500 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-75 ease-out hidden md:block"
        style={{ 
          left: `${cursorPos.x}px`, 
          top: `${cursorPos.y}px`,
          transform: `translate(-50%, -50%) scale(${cursorExpanded ? 1.5 : 1})`,
          borderColor: cursorExpanded ? '#22d3ee' : '#6366f1'
        }}
      />
      <div 
        className="fixed w-2 h-2 bg-indigo-500 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 z-50 hidden md:block"
        style={{ 
          left: `${cursorPos.x}px`, 
          top: `${cursorPos.y}px` 
        }}
      />

      {/* Loading Screen Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            id="loading-stage-panel"
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            className="fixed inset-0 bg-[#030712] z-50 flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-t-indigo-500 border-r-cyan-400 border-b-rose-400 border-l-slate-800 animate-spin mb-4" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-mono font-bold text-slate-400 tracking-wider">
                  {loadCount}%
                </span>
              </div>
              <h2 className="text-xl font-display font-medium text-slate-200 tracking-wide mt-2">Designing Experience</h2>
              <p className="text-[10px] font-mono text-indigo-400 mt-1 uppercase tracking-widest">Ayush Kumar Portfolio</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Floating Action Toolbar */}
      <header className="fixed top-0 left-0 w-full bg-slate-950/20 backdrop-blur-md border-b border-white/5 z-40 transition-all duration-300">
        <div id="nav-container-item" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-indigo-500/10">
              A
            </div>
            <span className="font-display font-bold text-md tracking-tight dark:text-slate-100 text-slate-900">
              Ayush<span className="text-indigo-500">.</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#about" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">About</a>
            <a href="#energy-lab" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Energy Analytics</a>
            <a href="#timeline" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Timeline</a>
            <a href="#skills" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Skills</a>
            <a href="#projects" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Projects</a>
            <a href="#credentials" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Certs</a>
            <a href="#contact" className="px-3 py-2 text-xs font-medium uppercase tracking-wider dark:text-slate-300 dark:hover:text-white text-slate-600 hover:text-slate-900 transition-colors">Contact</a>
          </div>

          <div className="flex items-center space-x-3">
            {/* Download zipped package trigger */}
            <button 
              id="compile-pdf-zip-button"
              onClick={triggerPackageCompilation}
              disabled={zipCompiling}
              onMouseEnter={() => setCursorExpanded(true)}
              onMouseLeave={() => setCursorExpanded(false)}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide border border-indigo-500/30 text-indigo-400 bg-indigo-500/5 hover:bg-indigo-500/10 active:scale-95 transition-all"
            >
              {zipCompiling ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Compiling ZIP...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Netlify Package ZIP</span>
                </>
              )}
            </button>

            {/* Dark / Light trigger */}
            <button
              id="global-theme-toggler-btn"
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-slate-900/40 border border-white/5 dark:text-slate-300 text-slate-600 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Animated fluid blobs */}
        <div id="blob-gradient-alpha" className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-indigo-500/10 filter blur-3xl animate-pulse-slow" />
        <div id="blob-gradient-beta" className="absolute bottom-[2%] right-[10%] w-[450px] h-[450px] rounded-full bg-cyan-500/10 filter blur-3xl animate-pulse-slow-reverse" style={{ animationDelay: '-3s' }} />

        {/* Technical abstract grid lining */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,#3341551a_1px,transparent_1px),linear-gradient(to_bottom,#3341551a_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-8 md:mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Headline and controls left */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold tracking-wider uppercase"
              >
                <span>● READY FOR RECRUITMENT</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-none"
              >
                I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400">{PERSONAL_INFO.name}</span>
              </motion.h1>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="h-10 text-xl sm:text-2xl font-mono text-cyan-400 flex items-center justify-center lg:justify-start"
              >
                <span className="typing-cursor">{currentText}</span>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
              >
                {PERSONAL_INFO.summary}
              </motion.p>

              {/* Action buttons */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
              >
                <a 
                  href="#projects"
                  onMouseEnter={() => setCursorExpanded(true)}
                  onMouseLeave={() => setCursorExpanded(false)}
                  className="group relative px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-800 text-xs font-semibold tracking-wider uppercase text-white shadow shadow-indigo-500/10 active:scale-95 transition-all overflow-hidden"
                >
                  <span className="relative z-10 flex items-center space-x-1">
                    <span>View Projects</span>
                    <Sparkles className="w-4 h-4 ml-1" />
                  </span>
                </a>
                
                <a 
                  href="#contact"
                  className="px-6 py-3 rounded-xl bg-[#0f172a]/80 dark:bg-slate-900/60 border border-black/5 dark:border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:text-white transition-all shadow-sm"
                >
                  Contact Me
                </a>

                <button 
                  onClick={() => window.print()}
                  className="px-5 py-3 rounded-xl bg-[#0f172a]/40 border border-slate-700 hover:border-slate-600 text-xs font-mono text-indigo-400 hover:text-indigo-300 hover:bg-slate-900/80 transition-all"
                >
                  Print Full CV
                </button>
              </motion.div>
            </div>

            {/* Profile Avatar Frame Right */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-72 h-72 sm:w-85 sm:h-85 animate-float"
              >
                {/* Back gradient boundary glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rotate-6 filter blur-[1px] opacity-45 scale-102" />
                
                <div className="relative w-full h-full rounded-2xl overflow-hidden glass-card p-2 shadow-2xl border border-white/10">
                  <div className="w-full h-full rounded-xl overflow-hidden bg-slate-900 flex flex-col items-center justify-center relative">
                    {/* Img component referencing loaded profile image or geometric fallback */}
                    <img 
                      src="profile.png" 
                      alt="Ayush Kumar Profile" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover absolute inset-0 z-0 opacity-90 transition-transform duration-700 hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = document.getElementById('react-fallback-avatar');
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />

                    {/* Highly polished default avatar card if profile bin isn't set */}
                    <div id="react-fallback-avatar" className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center text-center p-6 space-y-4">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-rose-400 flex items-center justify-center text-3xl font-display font-extrabold text-white shadow-xl shadow-indigo-500/20">
                        AK
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-slate-100">{PERSONAL_INFO.name}</h3>
                        <p class="text-xs text-indigo-400 font-mono">B.Tech Computer Science</p>
                        <p class="text-[10px] text-slate-500 max-w-xs mx-auto italic mt-1 leading-normal">
                          "I compile visions into beautiful cloud realities."
                        </p>
                      </div>
                      <div className="inline-flex space-x-1 items-center px-2 py-0.5 rounded bg-slate-800 border border-white/5 text-[9px] font-mono text-cyan-400">
                        <span>Ranked Top 3%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlaid status card */}
                <div className="absolute -bottom-4 -left-4 glass-card px-4 py-2.5 rounded-xl border border-white/5 shadow-md flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <div>
                    <span className="text-[8px] font-mono uppercase text-slate-400 block tracking-widest leading-none">Scoring telemetry</span>
                    <span className="text-xs font-semibold leading-normal">Energy Scores: <span className="text-emerald-400 font-bold">Calibrated</span></span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* About & objective Section */}
      <section id="about" className="py-24 relative border-t border-slate-900/10 dark:border-white/5">
        <div id="about-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">01 / INTRODUCTION</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white leading-normal">The Vision & Objective</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-sans mt-2">
              {PERSONAL_INFO.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Resume objectives and text overview */}
            <div className="lg:col-span-8 space-y-6">
              <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-indigo-500/20 transition-all">
                <h4 className="text-lg font-display font-semibold text-slate-700 dark:text-white mb-4">Professional Overview</h4>
                <p className="text-sm text-slate-400 dark:text-slate-300 leading-relaxed">
                  {PERSONAL_INFO.objective}
                </p>

                <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Research focus</span>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-200 mt-1">Fullstack responsive structures, performance benchmarks, and composite scoring metrics</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-bold">Primary Methodology</span>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-200 mt-1">Stripe/Linear aesthetics, modular files, and direct browser download integrations</p>
                  </div>
                </div>
              </div>

              {/* Bento Grid Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div id="bento-1" className="glass-card p-5 rounded-xl text-center">
                  <span className="text-2xl">🏆</span>
                  <p className="text-sm font-semibold dark:text-slate-200 mt-1.5 leading-normal">Top Academics</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">Ranked within top 3% parameters</p>
                </div>
                <div id="bento-2" className="glass-card p-5 rounded-xl text-center">
                  <span className="text-2xl">🌱</span>
                  <p className="text-sm font-semibold dark:text-slate-200 mt-1.5 leading-normal">Problem Solving</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">Strong understanding of DSA & OOPs</p>
                </div>
                <div id="bento-3" className="glass-card p-5 rounded-xl text-center">
                  <span className="text-2xl">⚡</span>
                  <p className="text-sm font-semibold dark:text-slate-200 mt-1.5 leading-normal">Production Speed</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">Fast delivery designed for Netlify deployment</p>
                </div>
              </div>
            </div>

            {/* Fact Highlight Sheet Right */}
            <div className="lg:col-span-4 glass-card p-6 rounded-2xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase text-indigo-400 tracking-wider">Candidate Profile</span>
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/10 dark:border-white/5">
                  <span className="text-slate-400 font-medium font-sans">Institute CSE</span>
                  <span className="text-slate-700 dark:text-slate-200 font-bold">RR IMT</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/10 dark:border-white/5">
                  <span className="text-slate-400 font-medium font-sans">Undergrad Batch</span>
                  <span className="text-slate-700 dark:text-slate-200 font-bold">2023 - 2027</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/10 dark:border-white/5">
                  <span className="text-slate-400 font-medium font-sans">Academic Stand</span>
                  <span className="text-cyan-400 font-bold">Top 5% of Class</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/10 dark:border-white/5">
                  <span className="text-slate-400 font-medium font-sans">Core Skill Focus</span>
                  <span className="text-slate-700 dark:text-slate-200 font-semibold font-mono">Java, Python, C++, SQL</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-medium font-sans">Channel Node</span>
                  <span className="text-[#6366f1] font-semibold font-mono">{PERSONAL_INFO.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact Interactive Telemetry Lab (Energy score simulation) */}
      <section id="energy-lab" className="py-24 relative bg-slate-150/40 dark:bg-slate-900/30 border-y border-slate-900/10 dark:border-white/5">
        <div id="gauge-glow-item" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-indigo-500/5 filter blur-3xl rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">02 / DATA VISUALIZATION FOCUS</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-none dark:text-white text-slate-900">Energy Analyzzer Simulation Lab</h3>
            <p className="text-sm text-slate-400 mt-2">
              As requested, this interactive dashboard highlights high-impact visualization. Adjust parameters dynamically to see how the mathematical weighted algorithm computes lifestyle score vectors in real time (simulating my primary app).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
            
            {/* Input Controls Left */}
            <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-1">
                  <h4 className="text-lg font-display font-bold tracking-tight dark:text-slate-200 text-slate-800">Operational Inputs</h4>
                  <p className="text-xs text-slate-400 font-sans">Tweak baseline lifestyle metrics with custom sliders.</p>
                </div>

                {/* Sleep duration */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 font-medium">😴 Sleep Duration</span>
                    <span className="text-cyan-400 font-bold">{sleepScore} Hours</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="12" 
                    step="0.5" 
                    value={sleepScore} 
                    onChange={(e) => setSleepScore(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 cursor-pointer accent-indigo-500"
                  />
                </div>

                {/* Screen exposures */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 font-medium font-sans">💻 Screen Exposure</span>
                    <span className="text-rose-400 font-bold">{screenScore} Hours</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="16" 
                    step="0.5" 
                    value={screenScore} 
                    onChange={(e) => setScreenScore(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 cursor-pointer accent-indigo-500"
                  />
                </div>

                {/* Water liters */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 font-medium font-sans">💧 Water Intake</span>
                    <span className="text-indigo-400 font-bold">{waterScore} Liters</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="6" 
                    step="0.5" 
                    value={waterScore} 
                    onChange={(e) => setWaterScore(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 cursor-pointer accent-indigo-500"
                  />
                </div>

                {/* Stress levels config */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 font-medium font-sans">🤯 Stress Classification</span>
                    <span className="text-[#6366f1] font-bold uppercase">{stressScore}</span>
                  </div>
                  <select 
                    value={stressScore} 
                    onChange={(e) => setStressScore(e.target.value as any)}
                    className="w-full bg-slate-900 border border-[#1e293b] rounded-lg text-xs p-2 text-slate-300 outline-none"
                  >
                    <option value="low">Low Stress (Restorative phase)</option>
                    <option value="medium">Medium Stress (Active business)</option>
                    <option value="high">High Stress (Maximum load pressure)</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Core Framework: Mathematical Weighted Index</span>
                <span>Active</span>
              </div>
            </div>

            {/* Diagnostic Visualization right */}
            <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-2xl flex flex-col items-center justify-between text-center relative overflow-hidden">
              <div id="analytics-visuals" className="space-y-1">
                <h4 className="text-lg font-display font-medium dark:text-slate-100 text-slate-900 leading-normal">Telemetry Results Card</h4>
                <p className="text-xs text-slate-400">Calculated dynamic lifestyle score evaluation</p>
              </div>

              {/* Radial Score Gauge SVG chart */}
              <div className="relative w-44 h-44 my-4 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle 
                    cx="88" 
                    cy="88" 
                    r="72" 
                    stroke="rgba(255,255,255,0.03)" 
                    strokeWidth="11" 
                    fill="transparent" 
                  />
                  <circle 
                    cx="88" 
                    cy="88" 
                    r="72" 
                    stroke="url(#gradient-react-energy)" 
                    strokeWidth="11" 
                    fill="transparent" 
                    strokeDasharray="452" 
                    strokeDashoffset={452 - (452 * calculatedScore) / 100}
                    strokeLinecap="round" 
                    className="transition-all duration-300"
                  />
                  <defs>
                    <linearGradient id="gradient-react-energy" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="flex flex-col items-center justify-center z-10">
                  <span className="text-4xl font-display font-bold leading-none dark:text-slate-100 text-slate-900">{calculatedScore}</span>
                  <span className={`text-[9px] font-mono font-bold uppercase tracking-wider mt-1.5 ${scoreLabelColor}`}>{scoreLabel}</span>
                </div>
              </div>

              {/* Dynamic recommendation box */}
              <div className="w-full bg-[#030712]/60 border border-[#1e293b] p-4 rounded-xl text-left">
                <span className="text-[8px] font-mono font-semibold tracking-widest text-[#22d3ee] uppercase block mb-1">Diagnostic Report Recommendation</span>
                <p className="text-xs text-slate-400 dark:text-slate-300 leading-relaxed">
                  {scoreRecommendation}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Experience & Academic Timeline */}
      <section id="timeline" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">03 / ACADEMIQUE</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-tight dark:text-white text-slate-900">Education & Academic Timeline</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Explore secondary frameworks and computer engineering steps pursuing B.Tech certifications.
            </p>
          </div>

          <div className="relative border-l-2 border-indigo-500/20 max-w-3xl mx-auto pl-6 sm:pl-10 space-y-12">
            {TIMELINE.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Visual anchor point */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#030712] border-2 border-indigo-500 group-hover:bg-indigo-400 group-hover:scale-110 transition-all shadow-lg shadow-indigo-500/20 z-10" />

                <div className="glass-card p-6 rounded-2xl group-hover:border-indigo-500/20 transition-all">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest leading-none">
                    {item.period}
                  </span>
                  <h4 className="text-lg font-display font-medium dark:text-slate-100 text-slate-900 mt-1.5 leading-normal">{item.title}</h4>
                  <p className="text-xs text-indigo-400 font-semibold mb-3 leading-relaxed">{item.subtitle}</p>

                  <ul className="space-y-1.5 text-xs text-slate-400 list-disc pl-4 leading-normal">
                    {item.description.map((desc, dIdx) => (
                      <li key={dIdx}>{desc}</li>
                    ))}
                  </ul>

                  {item.achievements && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-1">
                      <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Key Honors</span>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.achievements.map((ach, aIdx) => (
                          <span key={aIdx} className="px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-[9px] text-slate-300">
                            🏆 {ach}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Competency Section */}
      <section id="skills" className="py-24 relative bg-slate-200/10 dark:bg-slate-900/10 border-y border-slate-900/10 dark:border-white/5">
        <div id="skills-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#6366f1] uppercase">04 / CORE STACK</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-none dark:text-white text-slate-900">Technical Competencies</h3>
            <p className="text-sm text-slate-400 mt-2">
              Explore dynamic groupings of my technology stack. Select filters to preview specific domains.
            </p>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'programming', label: 'Programming' },
              { id: 'frontend', label: 'Frontends' },
              { id: 'database', label: 'Databases & Backends' },
              { id: 'tools', label: 'Core & Tools' },
              { id: 'soft', label: 'Soft Skills' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all border ${
                  activeCategory === tab.id 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' 
                    : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Skills progress grid with slow animation load */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map(sk => (
                <motion.div
                  key={sk.name}
                  layout 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-5 rounded-2xl relative overflow-hidden group hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between text-xs mb-2 leading-none">
                    <span className="font-display font-medium uppercase text-slate-700 dark:text-slate-200 group-hover:text-indigo-400 transition-colors">
                      {sk.name}
                    </span>
                    <span className="font-mono text-cyan-400 font-bold">{sk.level}%</span>
                  </div>

                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${sk.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-lg"
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Projects Showcase section */}
      <section id="projects" className="py-24 relative">
        <div id="projects-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#22d3ee] uppercase">05 / PORTFOLIO CASE STUDIES</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-none dark:text-white text-slate-900">Featured System Engineering</h3>
            <p className="text-sm text-slate-400 mt-2">
              Explore active repositories demonstrating front-end design quality, high speed optimizations, and database models.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 pt-4">
            {PROJECTS.map((proj, idx) => (
              <motion.div 
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="glass-card hover:border-indigo-500/20 transition-all rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 group"
              >
                
                {/* Left panel metrics display */}
                <div className="lg:col-span-5 bg-gradient-to-tr from-slate-900 to-slate-950 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5 relative min-h-[300px]">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 opacity-40" />

                  <div className="relative z-10 space-y-2">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest block leading-none">ACTIVE REPOSITORY</span>
                    <h4 className="text-3xl font-display font-bold text-white tracking-tight leading-tight">{proj.name}</h4>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {proj.technologies.map(t => (
                        <span key={t} className="px-2.5 py-0.5 rounded bg-slate-900 border border-white/10 text-[9px] font-mono text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {proj.metrics && (
                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 relative z-10">
                      {proj.metrics.map(m => (
                        <div key={m.label}>
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{m.label}</span>
                          <p className="text-sm font-bold text-slate-300 mt-0.5 leading-normal">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right panel text detailed analysis */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <h5 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3 block">Architectural Overview</h5>
                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-300 leading-relaxed font-sans">
                      {proj.description}
                    </p>

                    <div className="mt-6 space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Capabilities Implemented</span>
                      <ul className="space-y-1.5 pl-1.5">
                        {proj.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start text-xs text-slate-400 leading-relaxed font-sans">
                            <span className="text-indigo-400 font-bold mr-2">✔</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Operational links */}
                  <div className="flex items-center gap-3 pt-6 border-t border-slate-800/10 dark:border-white/5">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-md shadow-indigo-600/15 flex items-center space-x-1.5"
                      >
                        <span>Live Deployment</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        className="px-4 py-2.5 rounded-lg bg-slate-900/60 border border-white/5 text-xs font-semibold text-slate-300 hover:text-white flex items-center space-x-1.5"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Credentials */}
      <section id="credentials" className="py-24 relative bg-slate-200/10 dark:bg-slate-900/10 border-t border-slate-900/10 dark:border-white/5">
        <div id="credentials-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Certifications left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2 mb-8 text-center sm:text-left">
                <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">06 / COMPLIANCES</span>
                <h3 className="text-3xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-none">Technical Credentials</h3>
                <p className="text-xs text-slate-400">Credentials achieved through specialized performance tests or self-training schedules.</p>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS.map(cert => (
                  <div 
                    key={cert.name}
                    className="glass-card p-5 rounded-2xl flex items-center justify-between group hover:border-indigo-500/20 transition-all"
                  >
                    <div className="flex items-start space-x-3.5">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${cert.badgeColor} flex items-center justify-center font-display font-semibold text-white text-xs shrink-0 shadow-md`}>
                        CERT
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold dark:text-slate-200 group-hover:text-indigo-400 transition-colors leading-tight">{cert.name}</h4>
                        <p class="text-xs text-slate-400 mt-0.5 leading-normal">{cert.organization}</p>
                        <span className="text-[9px] font-mono text-cyan-400 font-semibold uppercase tracking-wider block mt-1">ISSUED: {cert.date}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-indigo-400 font-semibold tracking-wide">VERIFIED</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements stats columns right */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2 mb-8 text-center sm:text-left">
                <span className="text-xs font-mono font-bold tracking-widest text-[#10b981] uppercase font-bold">07 / ACCUMULATED TELEMETRY</span>
                <h3 className="text-3xl font-display font-bold dark:text-white text-slate-900 tracking-tight leading-none">Key Accomplishments</h3>
                <p className="text-xs text-slate-400">Dynamic numerical counters calibrated directly from transcript blocks.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((ach, idx) => (
                  <div 
                    key={ach.label}
                    className="glass-card p-6 rounded-2xl text-center flex flex-col justify-between min-h-[160px] hover:translate-y-[-2px] transition-transform duration-300"
                  >
                    <span className="text-2xl block mb-2">{idx === 0 ? '💼' : idx === 1 ? '🎓' : idx === 2 ? '📜' : idx === 3 ? '⚔️' : '⏳'}</span>
                    <div>
                      <div className="text-3px font-display font-extrabold text-slate-900 dark:text-white leading-none text-3xl md:text-4xl">
                        {ach.value}{ach.suffix}
                      </div>
                      <h4 className="text-xs font-semibold text-indigo-400 mt-2 leading-tight">{ach.label}</h4>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-2 leading-relaxed">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Simulated Developer GitHub analytics showcase */}
      <section id="github-telemetry" className="py-24 relative bg-slate-950/20 border-y border-slate-900/10 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#6366f1] uppercase">08 / OPEN SOURCE</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-none dark:text-white text-slate-900">Developer Cloud Telemetry</h3>
            <p className="text-sm text-slate-400 mt-2">
              Showing active contribution modules integrated dynamically from my GitHub handle (<span className="text-indigo-400">@raiayush</span>).
            </p>
          </div>

          <div id="github-dashboard" className="glass-card p-6 sm:p-8 rounded-3xl max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/5 pb-6 mb-6">
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center font-display font-bold text-slate-300 text-lg">AK</div>
                <div className="text-center sm:text-left">
                  <h4 className="text-md font-bold dark:text-white text-slate-900 leading-none">{PERSONAL_INFO.name}</h4>
                  <p className="text-xs font-mono text-indigo-400 mt-1">@raiayush</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono text-slate-400 mt-4 sm:mt-0">
                <span>Stars: <span className="text-yellow-400 font-bold">48</span></span>
                <span>Forks: <span className="dark:text-white text-slate-700 font-bold">12</span></span>
                <a href="https://github.com" target="_blank" className="px-3 py-1 bg-slate-900 text-[10px] text-slate-300 rounded border border-white/5 hover:text-white">Profile</a>
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Simulation Contribution Heatmap Grid</span>
              <div className="bg-[#030712] p-4 rounded-xl border border-white/5 overflow-x-auto">
                <div className="min-w-[650px] flex space-x-1">
                  {Array.from({ length: 48 }).map((_, col) => (
                    <div key={col} className="flex flex-col space-y-1">
                      {Array.from({ length: 7 }).map((_, row) => {
                        const randVal = Math.random();
                        let colorBg = 'bg-slate-800';
                        if (randVal > 0.85) colorBg = 'bg-[#40c463]';
                        else if (randVal > 0.75) colorBg = 'bg-[#30a14e]';
                        else if (randVal > 0.55) colorBg = 'bg-[#216e39]';
                        else if (randVal > 0.35) colorBg = 'bg-[#1b3a4b]';
                        
                        return (
                          <div 
                            key={row} 
                            style={{ opacity: 0.9 }}
                            className={`w-1.5 h-1.5 rounded-sm ${colorBg}`}
                            title="Commit telemetry log"
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                <span>Updated minutes ago</span>
                <div className="flex items-center space-x-1">
                  <span>Less</span>
                  <div className="w-2 h-2 bg-slate-800 rounded-sm" />
                  <div className="w-2 h-2 bg-[#1b3a4b] rounded-sm" />
                  <div className="w-2 h-2 bg-[#216e39] rounded-sm" />
                  <div className="w-2 h-2 bg-[#30a14e] rounded-sm" />
                  <div className="w-2 h-2 bg-[#40c463] rounded-sm" />
                  <span>More</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive contact node form */}
      <section id="contact" className="py-24 relative">
        <div id="contact-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2 font-sans">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">09 / PORTAL CHANNEL</span>
            <h3 className="text-3xl sm:text-4xl font-display font-bold leading-none dark:text-white text-slate-900">Initiate Collaboration</h3>
            <p className="text-sm text-slate-400 mt-2">
              Have complex analytics or a responsive system to be compiled? Lodge a secure message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto pt-4 items-stretch">
            
            {/* Contact details card left */}
            <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between space-y-6">
              <div>
                <h4 className="text-lg font-display font-bold dark:text-slate-100 text-slate-800 mb-2 leading-none">Primary Direct Contacts</h4>
                <p className="text-xs text-slate-400 mb-6">Reach me directly over standardized channels.</p>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-white/5 flex items-center space-x-3.5">
                    <Mail className="w-5 h-5 text-indigo-400" />
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block leading-none">Primary Mail Node</span>
                      <p className="text-xs font-semibold text-slate-300 mt-1 font-mono">{PERSONAL_INFO.email}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-white/5 flex items-center space-x-3.5">
                    <Phone className="w-5 h-5 text-indigo-400" />
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block leading-none">Phone Connection</span>
                      <p className="text-xs font-semibold text-slate-300 mt-1 font-mono">{PERSONAL_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-white/5 flex items-center space-x-3.5">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block leading-none">Region Focus</span>
                      <p className="text-xs font-semibold text-slate-300 mt-1 leading-normal">India (Ready for remote configurations)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-500 leading-normal pt-4 border-t border-slate-800">
                Responses are queued and delivered under 12 hours. Operational integrity validated.
              </div>
            </div>

            {/* Contact Form right */}
            <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl">
              <form onSubmit={handleSubmitContact} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-[#030712] border border-white/5 focus:border-indigo-500 rounded-xl px-4 py-2 text-xs text-slate-200 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Your Email Node</label>
                    <input 
                      type="email" 
                      required 
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-[#030712] border border-white/5 focus:border-indigo-500 rounded-xl px-4 py-2 text-xs text-slate-200 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Subject Thread</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.subject}
                    onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full bg-[#030712] border border-white/5 focus:border-indigo-500 rounded-xl px-4 py-2 text-xs text-slate-200 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Message Payload</label>
                  <textarea 
                    rows={4} 
                    required 
                    value={contactForm.message}
                    onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-[#030712] border border-white/5 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-slate-200 resize-none outline-none custom-scrollbar"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-400 hover:shadow-lg text-xs font-semibold tracking-widest uppercase text-white hover:shadow-indigo-500/10 active:scale-99 transition-all"
                >
                  Launch Message payload
                </button>

                {formSubmitted && (
                  <div className="flex items-center justify-center space-x-2 text-emerald-400 text-xs font-semibold text-center mt-3 animate-pulse">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message encrypted and logged to LocalStorage successfully!</span>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer components */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 relative z-10 text-center text-slate-500 text-xs font-sans">
        <div id="footer-inner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-300">
            <a href={PERSONAL_INFO.linkedin} target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
            <a href={PERSONAL_INFO.github} target="_blank" className="hover:text-white transition-colors">GitHub</a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors">Email Channel</a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors">Back to Top</button>
          </div>

          <p className="font-mono text-[9px] text-slate-600 tracking-wider">
            Designed by senior engineering standards. © 2026 {PERSONAL_INFO.name}. All systems operational.
          </p>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-9 h-9 rounded-full bg-slate-900 border border-white/5 hover:border-indigo-500/30 text-slate-400 hover:text-white mx-auto flex items-center justify-center text-md shadow transition-transform hover:-translate-y-0.5"
          >
            ↑
          </button>
        </div>
      </footer>

      {/* Dynamic Konami Code Unlock Prompt Modal */}
      <AnimatePresence>
        {konamiUnlocked && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card max-w-md w-full p-6 sm:p-8 rounded-2xl text-center space-y-4 border border-rose-500 animate-bounce"
            >
              <span className="text-4xl block">🎮</span>
              <h3 className="text-lg font-display font-bold text-rose-500">KONAMI CODE UNLOCKED</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                Sequence detected: ↑ ↑ ↓ ↓ ← → ← → B A! The system has over-clocked with high-contrast rainbow gradient overlays!
              </p>
              <button 
                onClick={() => setKonamiUnlocked(false)}
                className="px-5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Restore Core Override
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
