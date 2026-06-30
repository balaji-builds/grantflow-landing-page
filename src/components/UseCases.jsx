import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Compass, Heart, Users, Target, Shield, CheckCircle, TrendingUp } from 'lucide-react';

export default function UseCases() {
  const [activeAudience, setActiveAudience] = useState('grantees'); // grantees, grantors

  const content = {
    grantees: {
      tag: 'For Grantees',
      title: 'Maximize Funding Success with Less Effort',
      desc: 'Whether you are a global research institute, a grassroots non-profit, or a high-impact climate startup, GrantFlow empowers your team to discover, secure, and report on critical funds.',
      features: [
        { icon: Compass, text: 'Instantly discover matches aligned with your core charter.' },
        { icon: Users, text: 'Co-author proposals collaboratively with real-time feedback.' },
        { icon: Target, text: 'Track milestone targets to assure continuous disbursements.' },
        { icon: Award, text: 'Synthesize data into impact reports that grantors appreciate.' }
      ],
      metricVal: '3.4x',
      metricLabel: 'Increase in award win rates',
      metricSub: 'Compared to traditional workflow methods',
      visualType: 'grantee'
    },
    grantors: {
      tag: 'For Grantors',
      title: 'Streamline Reviews and Track Outcome Analytics',
      desc: 'For philanthropic foundations, state agencies, and corporate impact programs, GrantFlow simplifies the entire administrative overhead of reviewing applications and auditing disbursed capital.',
      features: [
        { icon: Shield, text: 'Enforce strict regulatory compliance verification check gates.' },
        { icon: Users, text: 'Convene review boards in integrated private evaluation spaces.' },
        { icon: Target, text: 'Configure custom structured application forms in seconds.' },
        { icon: Heart, text: 'Audit real-time metrics showing where disbursements go.' }
      ],
      metricVal: '-50%',
      metricLabel: 'Reduction in admin review times',
      metricSub: 'Fewer spreadsheets and back-and-forth emails',
      visualType: 'grantor'
    }
  };

  const selectedData = content[activeAudience];

  return (
    <section id="use-cases" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-900">
      
      {/* Background blobs */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 glow-blob-indigo filter blur-3xl opacity-35 rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 glow-blob-emerald filter blur-3xl opacity-20 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Toggle Controls */}
        <div className="flex flex-col items-center justify-center max-w-xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-300 mb-6">
            Tailored Audience Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-8">
            Built for Both Sides of the Market
          </h2>
          
          <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-800 flex gap-2 w-full max-w-sm">
            <button
              onClick={() => setActiveAudience('grantees')}
              className={`flex-1 text-sm font-bold py-3.5 rounded-lg uppercase tracking-wider transition-all duration-300 ${
                activeAudience === 'grantees'
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              For Grantees
            </button>
            <button
              onClick={() => setActiveAudience('grantors')}
              className={`flex-1 text-sm font-bold py-3.5 rounded-lg uppercase tracking-wider transition-all duration-300 ${
                activeAudience === 'grantors'
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              For Grantors
            </button>
          </div>
        </div>

        {/* Core Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAudience}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block mb-2">
                  {selectedData.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {selectedData.title}
                </h3>
                <p className="text-slate-350 text-base leading-relaxed mt-4">
                  {selectedData.desc}
                </p>
              </div>

              {/* Bullet Features */}
              <ul className="space-y-4">
                {selectedData.features.map((feat, i) => {
                  const FeatIcon = feat.icon;
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <div className="p-1 rounded bg-indigo-500/10 text-indigo-400 mt-1">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <span className="text-sm text-slate-300 font-medium">{feat.text}</span>
                    </li>
                  );
                })}
              </ul>

              {/* Stats Box */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-6 max-w-md">
                <div className="text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">
                  {selectedData.metricVal}
                </div>
                <div className="border-l border-slate-850 h-10" />
                <div>
                  <div className="text-xs font-bold text-slate-200">{selectedData.metricLabel}</div>
                  <div className="text-3xs text-slate-400 mt-0.5">{selectedData.metricSub}</div>
                </div>
              </div>

            </div>

            {/* Right Graphic Mockup (Pure CSS / SVG schema) */}
            <div className="lg:col-span-6">
              <div className="glass-card rounded-2xl border border-slate-800 p-6 md:p-8 relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 dot-bg opacity-20" />
                
                {selectedData.visualType === 'grantee' ? (
                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-300">Grant Matches Found</span>
                      <span className="text-3xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase">Ready</span>
                    </div>

                    {/* Matching Cards Stack */}
                    <div className="space-y-3.5">
                      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-white">NIH Innovative Research Grant</div>
                          <div className="text-3xs text-slate-450">Deadline: Oct 15 | Healthcare</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-extrabold text-emerald-400">96% Score</div>
                          <div className="text-3xs text-slate-400">$650,000</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center opacity-85">
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-white">NSF Climate Tech Fund</div>
                          <div className="text-3xs text-slate-450">Deadline: Nov 01 | Green Tech</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-extrabold text-indigo-400">89% Score</div>
                          <div className="text-3xs text-slate-400">$300,000</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center opacity-65">
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-white">Bill & Melinda Gates Foundation</div>
                          <div className="text-3xs text-slate-450">Deadline: Dec 12 | Education</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-extrabold text-indigo-400">85% Score</div>
                          <div className="text-3xs text-slate-400">$1,200,000</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-300">Grantor Board Assessment</span>
                      <span className="text-3xs px-2 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20 font-bold uppercase">Board Meeting Live</span>
                    </div>

                    {/* Review queue dashboard */}
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                        <div className="flex justify-between items-center text-xs font-semibold text-slate-200">
                          <span>Review Checklist (Proposal #148)</span>
                          <span className="text-emerald-400">Passes Audit</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-2xs">
                          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Tax Compliance Validated</span>
                          </div>
                          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Budget Math Checked</span>
                          </div>
                          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Milestones Auditable</span>
                          </div>
                          <div className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>Outcomes Verifiable</span>
                          </div>
                        </div>
                      </div>

                      {/* Cumulative funds meter */}
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                        <span className="text-slate-350">Fiscal Disbursements</span>
                        <span className="font-extrabold text-white">$14,800,000 / $20,000,000</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
