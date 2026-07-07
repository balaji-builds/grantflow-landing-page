import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2, TrendingUp, DollarSign, Award, Users } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('overview'); // overview, budget, pipeline
  const [hoveredStat, setHoveredStat] = useState(null);

  const stats = [
    { label: 'Funding Tracked', value: '$4.8B+', detail: 'Global grants processed', icon: DollarSign },
    { label: 'Time Saved', value: '45%', detail: 'Fewer admin hours spent', icon: TrendingUp },
    { label: 'Compliance Rate', value: '99.9%', detail: 'Zero audit warnings', icon: Award }
  ];

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden">
      
      {/* Background Glowing Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 glow-blob-indigo filter blur-3xl opacity-60 rounded-full animate-blob pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 glow-blob-violet filter blur-3xl opacity-50 rounded-full animate-blob pointer-events-none animation-delay-2000" />
      <div className="absolute bottom-1/10 left-1/3 w-80 h-80 glow-blob-emerald filter blur-3xl opacity-40 rounded-full animate-blob pointer-events-none animation-delay-4000" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Stats */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full glass-panel-light border border-slate-800 text-xs font-semibold text-indigo-300 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Next-Gen Grant Lifecycle Management
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none mb-6"
            >
              Transform Your <br />
              <span className="gradient-text-indigo">Funding Lifecycle</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-350 leading-relaxed mb-8 max-w-xl"
            >
              GrantFlow streamlines grant discovery, drafting, compliance, and impact reporting. Elevate your collaborative potential and maximize program outcomes on a single unified platform.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Link
                to="/grants"
                className="flex items-center gap-2 text-base font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-7 py-3.5 rounded-xl shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                Browse Grants
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#pricing"
                className="flex items-center gap-2 text-base font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white px-7 py-3.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200"
              >
                <Play className="w-4 h-4 fill-current text-indigo-400" />
                Watch Demo
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8"
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setHoveredStat(i)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className="relative group cursor-pointer"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                  
                  {/* Interactive details box */}
                  <AnimatePresence>
                    {hoveredStat === i && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute bottom-full left-0 mb-2 w-48 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 shadow-xl"
                      >
                        <div className="flex items-center gap-1.5 font-semibold text-indigo-300 mb-1">
                          <stat.icon className="w-3.5 h-3.5" />
                          {stat.label}
                        </div>
                        {stat.detail}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Interactive Mockup Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative w-full"
          >
            <div className="relative glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
              
              {/* Dashboard Header Bar */}
              <div className="bg-slate-950/80 px-6 py-4 flex items-center justify-between border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="ml-4 text-xs font-semibold text-slate-400 tracking-wider uppercase">
                    GrantFlow Workspace v2.8
                  </span>
                </div>
                
                {/* Tabs to trigger mock state */}
                <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
                  {['overview', 'budget', 'pipeline'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-2xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider transition-all duration-200 ${
                        activeTab === tab
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 bg-slate-950/40">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Top row mini widgets */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-2xs font-semibold uppercase tracking-wider text-slate-400">
                          Active Funding
                        </span>
                        <div className="text-xl font-extrabold text-white mt-1">
                          $1,248,500
                        </div>
                        <div className="text-3xs text-emerald-400 font-bold mt-1 flex items-center gap-1">
                          <span>↑ 12% vs last month</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                        <span className="text-2xs font-semibold uppercase tracking-wider text-slate-400">
                          Applications Open
                        </span>
                        <div className="text-xl font-extrabold text-white mt-1">
                          14 Active
                        </div>
                        <div className="text-3xs text-indigo-400 font-bold mt-1 flex items-center gap-1">
                          <span>2 pending review</span>
                        </div>
                      </div>
                    </div>

                    {/* SVG Interactive Line Chart */}
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">
                          Milestone Projections
                        </span>
                        <span className="text-3xs text-slate-400 uppercase tracking-widest">
                          Jan - Jun
                        </span>
                      </div>
                      <div className="h-32 w-full mt-2 relative">
                        <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          {/* Grid lines */}
                          <line x1="0" y1="20" x2="400" y2="20" stroke="#1e293b" strokeDasharray="4 4" strokeWidth="1" />
                          <line x1="0" y1="60" x2="400" y2="60" stroke="#1e293b" strokeDasharray="4 4" strokeWidth="1" />
                          <line x1="0" y1="100" x2="400" y2="100" stroke="#1e293b" strokeDasharray="4 4" strokeWidth="1" />
                          {/* Chart Area Gradient */}
                          <path
                            d="M0 120 Q50 80, 100 90 T200 40 T300 65 T400 15 L400 120 Z"
                            fill="url(#chartGlow)"
                          />
                          {/* Main Line path */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            d="M0 120 Q50 80, 100 90 T200 40 T300 65 T400 15"
                            fill="none"
                            stroke="url(#gradientLine)"
                            strokeWidth="3.5"
                          />
                          {/* Gradients definitions */}
                          <linearGradient id="gradientLine" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="50%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#10b981" />
                          </linearGradient>
                          {/* Nodes */}
                          <circle cx="200" cy="40" r="4.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.5" />
                          <circle cx="400" cy="15" r="4.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'budget' && (
                  <motion.div
                    key="budget"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                      <span className="text-xs font-bold text-slate-200 block mb-3">
                        Budget Allocation by Department
                      </span>
                      <div className="space-y-3.5">
                        <div>
                          <div className="flex justify-between text-2xs font-semibold text-slate-350 mb-1">
                            <span>Scientific Research Division</span>
                            <span className="text-indigo-400">$620,000 (62%)</span>
                          </div>
                          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                            <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full" style={{ width: '62%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-2xs font-semibold text-slate-350 mb-1">
                            <span>Green Energy Initiatives</span>
                            <span className="text-emerald-400">$280,000 (28%)</span>
                          </div>
                          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                            <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full" style={{ width: '28%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-2xs font-semibold text-slate-350 mb-1">
                            <span>Community Outreach Program</span>
                            <span className="text-violet-400">$100,000 (10%)</span>
                          </div>
                          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                            <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-full rounded-full" style={{ width: '10%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'pipeline' && (
                  <motion.div
                    key="pipeline"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                      <span className="text-xs font-bold text-slate-200 block mb-4">
                        Approval Pipeline Stage
                      </span>
                      <div className="relative pl-6 space-y-5 border-l-2 border-slate-850">
                        {/* Stage 1 */}
                        <div className="relative">
                          <span className="absolute -left-8.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-white text-3xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5 fill-current text-slate-950" />
                          </span>
                          <h4 className="text-xs font-bold text-slate-100">Discovery & Matching Completed</h4>
                          <p className="text-3xs text-slate-400 mt-0.5">Matched with 8 highly relevant local foundations.</p>
                        </div>
                        {/* Stage 2 */}
                        <div className="relative">
                          <span className="absolute -left-8.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-white text-3xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5 fill-current text-slate-950" />
                          </span>
                          <h4 className="text-xs font-bold text-slate-100">Application Draft Submitted</h4>
                          <p className="text-3xs text-slate-400 mt-0.5">Proprietary template generated with 98% AI confidence score.</p>
                        </div>
                        {/* Stage 3 */}
                        <div className="relative">
                          <span className="absolute -left-8.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-3xs font-bold">
                            <span className="w-2 h-2 bg-slate-950 rounded-full animate-ping" />
                          </span>
                          <h4 className="text-xs font-bold text-emerald-400">Board Review Stage</h4>
                          <p className="text-3xs text-slate-400 mt-0.5">Grantor board assessing impact budget projections.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Small floating widgets on the sides for dynamic density */}
            <div className="absolute -right-4 bottom-12 w-48 glass-panel p-3.5 rounded-xl border border-slate-800/80 shadow-xl hidden sm:block animate-bounce" style={{ animationDuration: '6s' }}>
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xs font-bold uppercase tracking-wider text-slate-400">Compliance check</div>
                  <div className="text-xs font-extrabold text-white">100% Passed</div>
                </div>
              </div>
            </div>

            <div className="absolute -left-6 top-12 w-48 glass-panel p-3.5 rounded-xl border border-slate-800/80 shadow-xl hidden sm:block animate-bounce" style={{ animationDuration: '8s' }}>
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xs font-bold uppercase tracking-wider text-slate-400">Collaboration</div>
                  <div className="text-xs font-extrabold text-white">4 Active Users</div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
