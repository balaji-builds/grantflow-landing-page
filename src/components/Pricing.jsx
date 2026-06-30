import { useState } from 'react';
import { Check, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('yearly'); // monthly, yearly

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for independent researchers, early-stage non-profits, and startups seeking core features.',
      price: {
        monthly: 79,
        yearly: 63,
      },
      popular: false,
      features: [
        '1 Workspace User',
        'Up to 3 Active Grants Tracking',
        'AI Matching Index (50 queries/mo)',
        'Basic PDF Report Exporting',
        'Email & Helpdesk Support',
      ],
      cta: 'Start Free Trial',
      ctaHref: '#',
    },
    {
      name: 'Professional',
      description: 'For growing research teams and private foundations requiring collaborative writing and tracking.',
      price: {
        monthly: 249,
        yearly: 199,
      },
      popular: true,
      features: [
        'Up to 10 Workspace Users',
        'Unlimited Active Grants Tracking',
        'AI Draft Co-Authoring Assist',
        'Live Multi-Player Document Collaboration',
        'Active Compliance Checker Gates',
        'Custom Budget Line Integrations',
        'Priority Slack & Zoom Support',
      ],
      cta: 'Start Free Trial',
      ctaHref: '#',
    },
    {
      name: 'Enterprise',
      description: 'For large universities, governmental bodies, and global corporate donor organizations.',
      price: {
        monthly: 'Custom',
        yearly: 'Custom',
      },
      popular: false,
      features: [
        'Unlimited Workspace Users',
        'Custom Board Review Panels',
        'Private compliance rule database',
        'Single Sign-On (SSO) & SAML',
        'Full REST API & Webhook logs',
        'Dedicated Impact Consultant',
        '99.9% SLA Compliance Guarantee',
      ],
      cta: 'Contact Sales',
      ctaHref: '#',
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-900">
      
      {/* Background glowing blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 glow-blob-indigo filter blur-3xl opacity-20 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 glow-blob-emerald filter blur-3xl opacity-25 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 mb-4">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Predictable Plans for <span className="gradient-text-indigo">Any Scale</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Choose the package that aligns with your funding ambitions. All plans include standard security encryption compliance.
          </p>

          {/* Billing Switcher */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-sm font-semibold transition-colors ${billingPeriod === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 transition-colors duration-300 focus:outline-none"
              aria-label="Toggle billing billingPeriod"
            >
              <div
                className={`w-5.5 h-5.5 rounded-full bg-indigo-500 transition-transform duration-300 ${
                  billingPeriod === 'yearly' ? 'translate-x-8' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${billingPeriod === 'yearly' ? 'text-white' : 'text-slate-400'}`}>
              Yearly
              <span className="text-4xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold uppercase tracking-wider">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, i) => {
            const isCustom = typeof plan.price[billingPeriod] === 'string';
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col justify-between rounded-3xl p-8 border transition-all duration-350 ${
                  plan.popular
                    ? 'bg-slate-900/90 border-indigo-500/80 shadow-2xl shadow-indigo-500/10 scale-105 z-10'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 shadow-xl'
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-3xs font-extrabold tracking-widest uppercase shadow-md">
                    Most Popular
                  </span>
                )}

                {/* Top Info */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">{plan.name}</h3>
                    <p className="text-slate-400 text-xs mt-2 leading-relaxed min-h-12">{plan.description}</p>
                  </div>

                  {/* Pricing Display */}
                  <div className="pt-2 border-t border-slate-900">
                    {isCustom ? (
                      <div className="text-3xl font-extrabold text-white tracking-tight">Custom Rates</div>
                    ) : (
                      <div className="flex items-baseline">
                        <span className="text-5xl font-extrabold text-white tracking-tight">${plan.price[billingPeriod]}</span>
                        <span className="text-slate-455 text-sm font-semibold ml-2">/ month</span>
                      </div>
                    )}
                    {!isCustom && (
                      <div className="text-4xs text-slate-500 font-semibold mt-1">
                        Billed {billingPeriod === 'yearly' ? 'annually' : 'monthly'}
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 pt-4 border-t border-slate-900">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-slate-300 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA Button */}
                <div className="mt-8">
                  <a
                    href={plan.ctaHref}
                    className={`w-full flex items-center justify-center gap-1.5 py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-600/30'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-850 hover:border-slate-700'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
