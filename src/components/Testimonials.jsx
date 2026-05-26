import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "When I signed up with Finto it was a no-brainer. It's by far one of the best decisions I've made to ensure my finances are on point.",
      author: "Alex Sergejch",
      role: "Accountant at Multiship",
      avatar: "AS",
      color: "bg-emerald-50"
    },
    {
      quote: "Managing business expenses was a nightmare before Finto. The automated categorization has saved us hours every single week.",
      author: "Mia Jacobs",
      role: "Operations at Airtable",
      avatar: "MJ",
      color: "bg-blue-50"
    },
    {
      quote: "The API is incredibly clean. We were able to integrate and start issuing client cards in less than an afternoon.",
      author: "Devon Chen",
      role: "Lead Engineer at Medium",
      avatar: "DC",
      color: "bg-purple-50"
    },
    {
      quote: "Finto has completely changed how we handle subscription billing. The conversion optimization on payment links is magical.",
      author: "Elena Rostova",
      role: "Founder at Gut Food",
      avatar: "ER",
      color: "bg-orange-50"
    },
    {
      quote: "Global commerce is hard, but Finto's local payment routes allowed us to scale into European markets overnight.",
      author: "Marcus Aurelius",
      role: "CFO at Rome Digital",
      avatar: "MA",
      color: "bg-teal-50"
    },
    {
      quote: "Customer support is top tier, and the platform performance is rock solid. We've had zero downtime in a year of heavy use.",
      author: "Sarah Jenkins",
      role: "Finance Lead at CloudScale",
      avatar: "SJ",
      color: "bg-pink-50"
    }
  ];

  return (
    <section id="testimonials" className="bg-white px-4 py-24 md:px-8 lg:px-12 text-slate-800 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wider text-green-700 uppercase bg-brand-light px-3 py-1.5 rounded-full">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-text-title">
            What Customer Says
          </h2>
        </div>

        {/* Ticker Row 1 (Scrolling left) */}
        <div className="flex gap-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] py-4">
          <motion.div 
            animate={{ x: [0, -1200] }}
            transition={{ 
              ease: "linear", 
              duration: 35, 
              repeat: Infinity 
            }}
            className="flex gap-6 shrink-0"
          >
            {[...testimonials, ...testimonials].map((t, idx) => (
              <div 
                key={idx}
                className={`w-[320px] rounded-2xl border border-slate-100 bg-[#f8faf9] p-6 shadow-sm flex flex-col justify-between text-left hover:border-brand-lime/50 transition-colors duration-300`}
              >
                <div>
                  <Quote className="h-6 w-6 text-green-700/20 mb-4" />
                  <p className="text-sm font-medium leading-relaxed text-slate-700">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="h-9 w-9 rounded-full bg-brand-lime/20 flex items-center justify-center text-brand-dark font-extrabold text-xs">
                    {t.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-900">{t.author}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Ticker Row 2 (Scrolling right) */}
        <div className="flex gap-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)] py-4 mt-2">
          <motion.div 
            animate={{ x: [-1200, 0] }}
            transition={{ 
              ease: "linear", 
              duration: 40, 
              repeat: Infinity 
            }}
            className="flex gap-6 shrink-0"
          >
            {[...testimonials.reverse(), ...testimonials].map((t, idx) => (
              <div 
                key={idx}
                className={`w-[320px] rounded-2xl border border-slate-100 bg-[#f8faf9] p-6 shadow-sm flex flex-col justify-between text-left hover:border-brand-lime/50 transition-colors duration-300`}
              >
                <div>
                  <Quote className="h-6 w-6 text-green-700/20 mb-4" />
                  <p className="text-sm font-medium leading-relaxed text-slate-700">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="h-9 w-9 rounded-full bg-brand-lime/20 flex items-center justify-center text-brand-dark font-extrabold text-xs">
                    {t.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-900">{t.author}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
