import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndexes, setOpenIndexes] = useState(new Set([0])); // Start with first open

  const faqs = [
    {
      question: 'What databases does the GrantFlow AI search engine cover?',
      answer: 'We index over 12,000 public and private funding databases daily, including Grants.gov, NSF matching registers, NIH portals, state-level development programs, corporate CSR frameworks, and private family foundations globally.',
    },
    {
      question: 'How does real-time compliance validation work?',
      answer: 'Our compliance parser cross-references active application text against over 200 key parameters extracted from the grantor opportunity guidelines (e.g., funding limits, geographic terms, required bio-sketches). It logs warnings if draft content diverges from the criteria.',
    },
    {
      question: 'Can we invite external collaborators, writers, or auditors?',
      answer: 'Yes! GrantFlow supports multiplayer access. You can invite external consultants, freelancers, or board auditors with granular permissions (Read, Comment, or Write access). Their access can be restricted to specific draft documents or entire workspace folders.',
    },
    {
      question: 'Is our sensitive proposal data protected and private?',
      answer: 'Absolutely. Security is our paramount concern. All communications are encrypted via SSL, and proposal drafts are stored in SOC-2 compliant, isolated AWS datastores. We do not use your proprietary drafting data to train external public LLMs.',
    },
    {
      question: 'Can we configure custom review workflows for our board?',
      answer: 'For Grantor organizations, GrantFlow has a complete board administration suite. Create custom rating grids, assign specific reviewers to applications, tally scoring averages automatically, and log final board resolutions in one transparent workspace.',
    },
    {
      question: 'Does GrantFlow support direct integrations with accounting systems?',
      answer: 'Yes, our Professional and Enterprise plans integrate directly with major ERP and bookkeeping software (including QuickBooks, Sage Intacct, and NetSuite) to track expenditures and invoices against approved budget categories.',
    },
  ];

  const toggleFAQ = (index) => {
    const next = new Set(openIndexes);
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    setOpenIndexes(next);
  };

  return (
    <section id="faqs" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/10 w-96 h-96 glow-blob-violet filter blur-3xl opacity-20 rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 mb-4">
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Got Questions? We Have Answers
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Have questions about integrations, compliance checking, or security? Learn how GrantFlow simplifies funding administration.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndexes.has(i);
            return (
              <div
                key={i}
                className="rounded-2xl border border-slate-850 bg-slate-900/40 backdrop-blur-md overflow-hidden transition-colors duration-300 hover:border-slate-750"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-white pr-4 leading-relaxed">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-xl transition-colors ${
                    isOpen ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Body Content with Framer Motion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-350 text-sm leading-relaxed border-t border-slate-900/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
