import { Search, GitBranch, Users, Coins, ShieldCheck, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const featuresList = [
    {
      title: 'Smart Search & Matching',
      description: 'Leverage AI to search millions of active grant opportunities and instantly get paired with matches with the highest statistical compatibility score.',
      icon: Search,
      color: 'indigo',
    },
    {
      title: 'Pipeline Management',
      description: 'Track and oversee drafts, letters of intent, review cycles, and disbursements in a visual pipeline that syncs status changes in real time.',
      icon: GitBranch,
      color: 'violet',
    },
    {
      title: 'Secure Collaboration',
      description: 'Co-author applications seamlessly with colleagues, external grant-writers, and compliance officers with absolute version control and permission layers.',
      icon: Users,
      color: 'emerald',
    },
    {
      title: 'Granular Budget Tracking',
      description: 'Create multi-year program budgets linked with active funding streams. Automatically map out expense limits and project cash-burn ratios.',
      icon: Coins,
      color: 'emerald',
    },
    {
      title: 'Compliance Guardrails',
      description: 'Audit checks are conducted instantly against governmental regulations and specific foundation terms to assure complete audit readiness.',
      icon: ShieldCheck,
      color: 'indigo',
    },
    {
      title: 'Impact Analytics',
      description: 'Synthesize raw operational data into reports showcasing social, educational, or economic outcomes to satisfy grantors requirements.',
      icon: BarChart3,
      color: 'violet',
    },
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'indigo':
        return {
          bg: 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white',
          border: 'group-hover:border-indigo-500/30',
          glow: 'glow-blob-indigo',
        };
      case 'violet':
        return {
          bg: 'bg-violet-500/10 text-violet-400 group-hover:bg-violet-500 group-hover:text-white',
          border: 'group-hover:border-violet-500/30',
          glow: 'glow-blob-violet',
        };
      case 'emerald':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white',
          border: 'group-hover:border-emerald-500/30',
          glow: 'glow-blob-emerald',
        };
      default:
        return {
          bg: 'bg-slate-500/10 text-slate-400 group-hover:bg-slate-500 group-hover:text-white',
          border: 'group-hover:border-slate-500/30',
          glow: 'glow-blob-indigo',
        };
    }
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-900">
      
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-blob-indigo opacity-30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 mb-4">
            Advanced Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Powering Every Stage of the <span className="gradient-text-indigo">Grant Lifecycle</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Say goodbye to disorganized spreadsheets, scattered draft versions, and compliance headaches. GrantFlow centralizes your funding workflow.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => {
            const classes = getColorClasses(feature.color);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-2xl glass-card border border-slate-800 p-8 cursor-pointer overflow-hidden flex flex-col justify-between"
              >
                
                {/* Micro-glow Blob inside Card on hover */}
                <div className={`absolute -right-16 -top-16 w-36 h-36 rounded-full filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${classes.glow}`} />

                <div>
                  {/* Icon Block */}
                  <div className={`inline-flex p-3 rounded-xl transition-all duration-350 ${classes.bg}`}>
                    <feature.icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-xl font-bold text-white mt-6 group-hover:text-indigo-300 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mt-3">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors">
                  Learn more
                  <svg
                    className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
