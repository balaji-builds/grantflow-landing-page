import { useState } from 'react';
import { Star, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const [filterType, setFilterType] = useState('all'); // all, grantees, grantors

  const testimonials = [
    {
      name: 'Dr. Sarah Jenkins',
      role: 'Director of Bio-Research',
      org: 'Health Innovations Institute',
      avatarColor: 'from-indigo-500 to-blue-500',
      initials: 'SJ',
      rating: 5,
      type: 'grantees',
      quote: 'GrantFlow completely revolutionized how we apply for funding. We went from writing proposals in messy email threads to a single structured workspace. Our award win rates jumped by 40% in just six months.',
    },
    {
      name: 'Mark Henderson',
      role: 'Program Director',
      org: 'The Pioneer Foundation',
      avatarColor: 'from-emerald-500 to-teal-500',
      initials: 'MH',
      rating: 5,
      type: 'grantors',
      quote: 'Reviewing hundreds of scientific proposals used to take our board over two months. With GrantFlow, the auto-compliance screening cuts down the vetting time by half, letting us focus on evaluating core project impacts.',
    },
    {
      name: 'Elena Rostova',
      role: 'Founder & CEO',
      org: 'ClimateScale Tech',
      avatarColor: 'from-violet-500 to-fuchsia-500',
      initials: 'ER',
      rating: 5,
      type: 'grantees',
      quote: 'As a fast-growing startup, we do not have a dedicated grant-writing team. GrantFlow\'s AI-matched search allowed us to locate three local carbon-reduction grants we did not even know existed, and secure them all.',
    },
    {
      name: 'David Vance',
      role: 'Chief Operations Officer',
      org: 'Global Green Alliance',
      avatarColor: 'from-blue-500 to-cyan-500',
      initials: 'DV',
      rating: 5,
      type: 'grantees',
      quote: 'The collaborative editing feature is incredibly smooth. Co-authoring a complex 50-page federal proposal with researchers in three different timezones was completely stress-free with zero version issues.',
    },
    {
      name: 'Patricia Martinez',
      role: 'Executive Director',
      org: 'State Science Commission',
      avatarColor: 'from-amber-500 to-orange-500',
      initials: 'PM',
      rating: 5,
      type: 'grantors',
      quote: 'Compliance auditing of public capital used to keep our legal teams awake at night. Now, we have an immutable audit ledger of all milestones met and dollars spent, generated directly by GrantFlow.',
    },
    {
      name: 'Simon Lee',
      role: 'CSR & Giving Lead',
      org: 'Apex Tech Philanthropies',
      avatarColor: 'from-rose-500 to-pink-500',
      initials: 'SL',
      rating: 5,
      type: 'grantors',
      quote: 'GrantFlow provides our donor network with beautiful, real-time analytics showing exactly what social impacts are being created by our capital. Highly recommended for any donor organization looking for accountability.',
    },
  ];

  const filteredTestimonials = filterType === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.type === filterType);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-900">
      
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 glow-blob-violet filter blur-3xl opacity-20 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Trusted by Leaders on Both Sides
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Hear from the research institutes, non-profits, and grantmakers who have accelerated their outcomes with GrantFlow.
          </p>

          {/* Testimonial Filter Toggle */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800/80 w-fit mx-auto mt-8 gap-1.5">
            {['all', 'grantees', 'grantors'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`text-2xs font-bold px-4 py-2.5 rounded-lg uppercase tracking-wider transition-all duration-300 ${
                  filterType === type
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type === 'all' ? 'All Customers' : type === 'grantees' ? 'For Grantees' : 'For Grantors'}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredTestimonials.map((testimonial, i) => (
            <motion.div
              layout
              key={testimonial.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card rounded-2xl border border-slate-850 p-8 flex flex-col justify-between"
            >
              
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Reviewer Avatars and Details */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-900">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${testimonial.avatarColor} flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{testimonial.name}</h4>
                  <p className="text-3xs text-indigo-400 font-bold uppercase tracking-wider">{testimonial.role}</p>
                  <p className="text-3xs text-slate-500 font-semibold">{testimonial.org}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
