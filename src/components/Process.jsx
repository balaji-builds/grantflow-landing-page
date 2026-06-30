import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileEdit, Settings, BarChart } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: 'Find',
      label: 'Discovery & Matching',
      icon: Search,
      shortDesc: 'Automated compatibility analysis across millions of options.',
      fullDesc: 'Using GrantFlow\'s advanced semantic search engine, input your organization details and project parameters. Our algorithms run matching tests, scoring grants by compliance match, likelihood of award, and historical grant sizes.',
      metrics: 'Matches found in < 3 seconds',
      badge: 'Step 01',
      color: 'indigo',
    },
    {
      title: 'Apply',
      label: 'Collaborative Drafting',
      icon: FileEdit,
      shortDesc: 'AI-assisted template completion and review checks.',
      fullDesc: 'Write proposals directly inside our rich multiplayer document editor. Utilize context-aware prompt assists to write grant narratives. The compliance scanner runs in the background, reviewing drafts for mandatory requirements.',
      metrics: 'Draft speed boosted by 60%',
      badge: 'Step 02',
      color: 'violet',
    },
    {
      title: 'Manage',
      label: 'Budgeting & Milestones',
      icon: Settings,
      shortDesc: 'Allocation control and compliance checklist logs.',
      fullDesc: 'Once awarded, track budget expenses against grantor milestones. GrantFlow logs invoices, timesheets, and contractor fees directly to specific funding lines. Set up automatic triggers to keep board members updated.',
      metrics: 'Audit preparation effort reduced by 85%',
      badge: 'Step 03',
      color: 'emerald',
    },
    {
      title: 'Report',
      label: 'Impact & Audits',
      icon: BarChart,
      shortDesc: 'Exportable reports for stakeholder validation.',
      fullDesc: 'Generate clean compliance report packages for corporate donors or governmental bodies. Gather key outcome metrics, visualize department distributions in charts, and lock final audit ledgers with a click.',
      metrics: 'Ready-to-sign PDF exports',
      badge: 'Step 04',
      color: 'indigo',
    },
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 glow-blob-violet filter blur-3xl opacity-30 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 glow-blob-emerald filter blur-3xl opacity-20 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 mb-4">
            The Flow
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            How GrantFlow Works
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Streamlining the complex funding process into four straightforward, cohesive steps. Click on any step to see it in action.
          </p>
        </div>

        {/* Timeline navigation / steps */}
        <div className="relative">
          
          {/* Connector Line (Desktop) */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-slate-800 hidden md:block z-0">
            {/* Active glowing indicator path */}
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: activeStep / (steps.length - 1) }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 relative z-10">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`text-left p-5 md:p-6 rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? 'glass-card border-indigo-500 bg-slate-900/80 shadow-lg shadow-indigo-500/10'
                      : 'border-slate-800/80 bg-slate-950 hover:bg-slate-900/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {/* Badge */}
                    <span className={`text-3xs font-extrabold tracking-widest uppercase ${
                      isSelected ? 'text-indigo-400' : 'text-slate-500'
                    }`}>
                      {step.badge}
                    </span>
                    
                    {/* Icon */}
                    <div className={`p-2 rounded-lg ${
                      isSelected ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-900 text-slate-500'
                    }`}>
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mt-4">{step.title}</h3>
                  <p className="text-2xs text-slate-400 mt-2 line-clamp-2">{step.shortDesc}</p>
                </button>
              );
            })}
          </div>

        </div>

        {/* Detailed Information Box */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl border border-slate-800 p-6 md:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Text explanation */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-2xs font-extrabold text-indigo-400 uppercase tracking-widest">
                      {steps[activeStep].badge} Details
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2">
                      {steps[activeStep].label}
                    </h3>
                  </div>
                  <p className="text-slate-350 text-sm md:text-base leading-relaxed">
                    {steps[activeStep].fullDesc}
                  </p>
                  
                  {/* Performance highlight widget */}
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    {steps[activeStep].metrics}
                  </div>
                </div>

                {/* SVG Visual Schema Demonstration (Pure code CSS/SVG mockup) */}
                <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950/60 border border-slate-900 flex justify-center items-center h-56 relative overflow-hidden">
                  <div className="absolute inset-0 dot-bg opacity-30" />
                  
                  {activeStep === 0 && (
                    <div className="w-full text-center space-y-4 relative z-10">
                      <div className="inline-flex p-3 rounded-full bg-indigo-500/10 text-indigo-400">
                        <Search className="w-8 h-8 animate-pulse" />
                      </div>
                      <div className="text-xs text-slate-300 font-medium">Scanning Opportunity Databases...</div>
                      <div className="flex justify-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-3xs text-emerald-400 font-bold">98% Match</span>
                        <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-3xs text-indigo-400 font-bold">NSF Grant</span>
                        <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-3xs text-violet-400 font-bold">$450K</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div className="w-full space-y-4 relative z-10">
                      <div className="bg-slate-900 rounded-lg p-3 border border-slate-800 space-y-2">
                        <div className="flex justify-between items-center text-3xs text-slate-400">
                          <span>proposal_v4.docx</span>
                          <span className="text-indigo-400">Drafting (92%)</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: '92%' }} />
                        </div>
                        <div className="flex gap-1">
                          <span className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-4xs font-bold text-white">JD</span>
                          <span className="w-4 h-4 rounded-full bg-violet-600 flex items-center justify-center text-4xs font-bold text-white">MK</span>
                          <span className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-4xs font-bold text-white">AI</span>
                        </div>
                      </div>
                      <div className="text-3xs text-center text-slate-400">Collaborating live with 3 team members</div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div className="w-full space-y-3 relative z-10">
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                          <div className="text-3xs text-slate-400 uppercase">Expenses logged</div>
                          <div className="text-xs font-extrabold text-white mt-1">$42,500</div>
                        </div>
                        <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                          <div className="text-3xs text-slate-400 uppercase">Milestones met</div>
                          <div className="text-xs font-extrabold text-emerald-400 mt-1">4 of 5</div>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-3xs">
                        <span className="text-slate-300">Reporting Alert Trigger</span>
                        <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-500 font-bold">14 Days Left</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="w-full text-center space-y-3 relative z-10">
                      <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400 mb-1">
                        <BarChart className="w-8 h-8" />
                      </div>
                      <div className="text-xs text-slate-200 font-semibold">Final Outcomes Report Package</div>
                      <div className="text-3xs text-slate-400">PDF, CSV and JSON exports ready for submission</div>
                      <button className="text-2xs bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors">
                        Export Audit Ledger
                      </button>
                    </div>
                  )}

                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
