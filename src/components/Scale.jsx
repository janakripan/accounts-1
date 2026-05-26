import React from 'react';
import { Globe, TrendingUp, Cpu, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Scale() {
  const stats = [
    { label: 'Countries supported', value: '132+' },
    { label: 'Businesses using Finto', value: '88.5%' },
    { label: 'API requests per day', value: '150M+' }
  ];

  const floatingBadges = [
    { company: 'Multiship', amount: '$20.00', delay: 0.1, yOffset: -50, xOffset: -30, logo: '📦' },
    { company: 'Airtable', amount: '$15.00', delay: 0.3, yOffset: 20, xOffset: 60, logo: '📂' },
    { company: 'Medium', amount: '$32.40', delay: 0.5, yOffset: -80, xOffset: 80, logo: '✍️' },
    { company: 'Airtable', amount: '$132.80', delay: 0.7, yOffset: 80, xOffset: -40, logo: '📂' }
  ];

  return (
    <section id="scale" className="relative overflow-hidden text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left Side - Dark Green */}
        <div className="bg-brand-dark px-6 py-24 md:px-12 lg:px-16 flex flex-col justify-center text-left relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#14532d_0%,transparent_70%)] opacity-30 pointer-events-none" />
          
          <div className="max-w-xl z-10">
            <span className="text-xs font-bold tracking-wider text-brand-lime uppercase bg-white/10 px-3 py-1.5 rounded-full border border-white/5">
              Global Scale
            </span>
            <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl text-white leading-tight">
              Sell Everywhere In Global Commerce
            </h2>
            <p className="mt-6 text-slate-300 font-normal leading-relaxed text-sm md:text-base">
              When you sell your software/solutions to global customers, capturing local payment methods is critical to capturing the transaction opportunities. Local payment methods can get in the way of a single user. Allow customers to pay in their local currency.
            </p>

            {/* Stats list */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-black text-brand-lime">{stat.value}</span>
                  <span className="mt-1.5 text-[10px] md:text-xs font-semibold text-slate-400 leading-normal">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Bright Lime Green / Light Emerald Green */}
        <div className="bg-gradient-to-br from-green-400 via-brand-lime to-emerald-500 px-6 py-24 md:px-12 flex items-center justify-center relative min-h-[450px]">
          {/* Decorative Globe Circular Grid */}
          <div className="absolute w-[360px] h-[360px] md:w-[420px] md:h-[420px] rounded-full border border-emerald-300/40 flex items-center justify-center">
            <div className="w-[280px] h-[280px] rounded-full border border-emerald-300/30 flex items-center justify-center">
              <div className="w-[180px] h-[180px] rounded-full border border-emerald-300/20" />
            </div>
          </div>
          
          {/* Horizontal and Vertical Crosshairs */}
          <div className="absolute w-[440px] h-[1px] bg-emerald-300/20" />
          <div className="absolute h-[440px] w-[1px] bg-emerald-300/20" />

          {/* Floating Badges */}
          <div className="relative w-full max-w-[320px] h-[320px] flex items-center justify-center z-10">
            {floatingBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, y: badge.yOffset + 30 }}
                whileInView={{ opacity: 1, scale: 1, y: badge.yOffset }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: badge.delay, ease: 'easeOut' }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                style={{ 
                  position: 'absolute',
                  transform: `translate(${badge.xOffset}px, ${badge.yOffset}px)`,
                  left: `calc(50% - 90px + ${badge.xOffset}px)`,
                  top: `calc(50% - 28px + ${badge.yOffset}px)`
                }}
                className="w-[180px] bg-white rounded-xl p-3 shadow-lg border border-emerald-100 flex items-center gap-2.5 cursor-pointer text-slate-800 text-left"
              >
                <div className="h-8 w-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-sm shadow-inner">
                  {badge.logo}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">{badge.company}</span>
                  <span className="text-xs font-black text-slate-800 mt-1 flex items-center gap-1">
                    Received <span className="text-emerald-600 font-bold">{badge.amount}</span>
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Center Pin Indicator */}
            <div className="h-4 w-4 rounded-full bg-white flex items-center justify-center shadow-lg border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
