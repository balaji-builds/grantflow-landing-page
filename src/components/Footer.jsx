import { useState } from 'react';
import { Shield, Twitter, Github, Linkedin, Slack, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Process Flow', href: '#process' },
      { name: 'Pricing Plans', href: '#pricing' },
      { name: 'Product Roadmap', href: '#' },
      { name: 'Security Measures', href: '#' }
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press & Media', href: '#' },
      { name: 'Status Operations', href: '#' },
      { name: 'Contact Sales', href: '#' }
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Industry Blog', href: '#' },
      { name: 'Grant-Writing Guides', href: '#' },
      { name: 'Customer Stories', href: '#' }
    ],
    Legal: [
      { name: 'Privacy Charter', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'HIPAA & SOC2 Compliance', href: '#' },
      { name: 'SLA Commitments', href: '#' }
    ]
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 relative overflow-hidden">
      
      {/* Decorative radial blur background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] glow-blob-indigo opacity-20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          
          {/* Logo & Intro column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-md">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Grant<span className="text-indigo-400">Flow</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Empowering organizations to secure capital, manage budgets, and demonstrate impact with zero friction.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-700 transition-all duration-200" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-700 transition-all duration-200" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-700 transition-all duration-200" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-700 transition-all duration-200" aria-label="Slack">
                <Slack className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest">Stay Updated</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Get the latest news on global grant match opportunities, AI features, and compliance guides.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Enter work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-3.5 pr-12 py-3 text-xs bg-slate-900 border border-slate-850 hover:border-slate-700 focus:border-indigo-500 rounded-xl text-white placeholder-slate-500 focus:outline-none transition-all duration-200"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                  aria-label="Submit email"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              
              {submitted && (
                <div className="flex items-center gap-1.5 text-2xs text-emerald-400 font-bold mt-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Thanks for subscribing! Check your inbox.
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-3xs text-slate-500 font-semibold">
          <div>
            © {new Date().getFullYear()} GrantFlow Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-350 transition-colors">Cookie Configurations</a>
            <a href="#" className="hover:text-slate-350 transition-colors">Security Disclosure</a>
            <a href="#" className="hover:text-slate-350 transition-colors">GDPR compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
