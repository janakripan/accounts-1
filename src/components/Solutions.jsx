import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Globe, ArrowRight, Shield, Award, Sparkles } from 'lucide-react';

export default function Solutions() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="solutions" className="relative bg-white px-4 py-24 md:px-8 lg:px-12 text-slate-800">
      <div className="mx-auto max-w-7xl">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-bold tracking-wider text-green-700 uppercase bg-brand-light px-3 py-1.5 rounded-full">
            Solutions
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-text-title">
            Open Your Business Account Online
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-500 font-normal leading-relaxed">
            Keep your business account and all your finance needs safely organized under one roof. Manage money quickly, easily & efficiently. Whether you're alone or leading a team.
          </p>
        </div>

        {/* Two Columns / Cards Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Card 1: Global Payments */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={cardVariants}
            className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 rounded-3xl border border-slate-100 bg-[#f8faf9] p-8 md:p-12 shadow-sm"
          >
            {/* Visual representation (Left in design but let's see) */}
            <div className="relative flex justify-center items-center h-[280px] bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-6">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-lime to-emerald-600" />
              
              {/* Interactive payment card form mock */}
              <div className="w-full max-w-[280px] flex flex-col gap-3">
                <div className="text-xs font-bold text-slate-700">Enter Payment Details</div>
                
                <div className="flex flex-col gap-1 text-left">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Cardholder Name</label>
                  <input 
                    type="text" 
                    readOnly 
                    value="Alex Sergejch" 
                    className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 focus:outline-none" 
                  />
                </div>
                
                <div className="flex flex-col gap-1 text-left">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Card Number</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      readOnly 
                      value="4111 8291 9021 8291" 
                      className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 font-mono focus:outline-none" 
                    />
                    <span className="absolute right-2 top-2 text-[9px] font-bold text-blue-600">VISA</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-left">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Expiry</label>
                    <input 
                      type="text" 
                      readOnly 
                      value="12/29" 
                      className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 focus:outline-none" 
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">CVC</label>
                    <input 
                      type="text" 
                      readOnly 
                      value="•••" 
                      className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 focus:outline-none" 
                    />
                  </div>
                </div>

                <button className="w-full rounded-lg bg-brand-lime hover:bg-brand-lime-hover text-brand-dark py-2 text-xs font-bold transition-all shadow-sm">
                  Pay Now
                </button>
              </div>

              {/* Float Badge overlaying the card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-4 bottom-4 rounded-xl bg-white p-3 shadow-lg border border-slate-100 flex items-center gap-3"
              >
                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Shield className="h-4.5 w-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Safe Payment</span>
                  <span className="text-xs font-bold text-slate-800">Verified by Visa</span>
                </div>
              </motion.div>
            </div>

            {/* Description Text (Right in design) */}
            <div className="flex flex-col items-start text-left lg:pl-6">
              <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">Payments</span>
              <h3 className="mt-2 text-2xl font-extrabold text-text-title leading-snug">
                Accept and Optimize Payment Globally
              </h3>
              <p className="mt-4 text-slate-500 font-normal leading-relaxed text-sm md:text-base">
                Keep your business account and all your finance needs safely organized under one roof. Manage money quickly, easily & efficiently. Whether you're alone or leading a team.
              </p>
              
              <a 
                href="#" 
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-lime px-6 py-2.5 text-xs font-bold text-brand-dark hover:bg-brand-lime-hover transition-colors shadow-sm"
              >
                Learn More
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </motion.div>

          {/* Card 2: Banking as a Service */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={cardVariants}
            className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 rounded-3xl border border-slate-100 bg-[#f8faf9] p-8 md:p-12 shadow-sm"
          >
            {/* Description Text (Left in design) */}
            <div className="flex flex-col items-start text-left lg:pr-6 order-2 lg:order-1">
              <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">Custom Cards</span>
              <h3 className="mt-2 text-2xl font-extrabold text-text-title leading-snug">
                Build a Fintech with Banking as a Service
              </h3>
              <p className="mt-4 text-slate-500 font-normal leading-relaxed text-sm md:text-base">
                Keep your business account and all your finance needs safely organized under one roof. Manage money quickly, easily & efficiently. Whether you're alone or leading a team.
              </p>
              
              <a 
                href="#" 
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-lime px-6 py-2.5 text-xs font-bold text-brand-dark hover:bg-brand-lime-hover transition-colors shadow-sm"
              >
                Learn More
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Visual representation (Right in design - Overlapping Credit Cards) */}
            <div className="relative flex justify-center items-center h-[280px] bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-6 order-1 lg:order-2">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 to-brand-lime" />
              
              {/* Stacked Cards */}
              <div className="relative w-full max-w-[340px] h-[180px]">
                {/* Black Card */}
                <motion.div 
                  whileHover={{ y: -8, rotate: -2 }}
                  className="absolute left-6 top-2 w-[220px] h-[130px] rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4 text-white shadow-xl border border-slate-700/50 flex flex-col justify-between"
                  style={{ transform: 'rotate(-6deg)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-bold tracking-widest text-slate-400">FINTO PREMIUM</span>
                    <Globe className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="mt-auto">
                    <div className="text-[12px] font-mono tracking-wider font-semibold">•••• •••• •••• 9283</div>
                    <div className="flex items-center justify-between mt-2 text-[6px] font-bold text-slate-400">
                      <span>ALEX SERGEJCH</span>
                      <span>12/30</span>
                    </div>
                  </div>
                </motion.div>

                {/* Green Card (Overlapping) */}
                <motion.div 
                  whileHover={{ y: -8, rotate: 6 }}
                  className="absolute right-6 bottom-2 w-[220px] h-[130px] rounded-xl bg-gradient-to-br from-brand-lime via-green-400 to-emerald-500 p-4 text-brand-dark shadow-2xl border border-emerald-300 flex flex-col justify-between z-10"
                  style={{ transform: 'rotate(4deg)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-bold tracking-widest text-emerald-900/70">FINTO BUSINESS</span>
                    <Sparkles className="h-4 w-4 text-emerald-950/70" />
                  </div>
                  <div className="mt-auto">
                    <div className="text-[12px] font-mono tracking-wider font-semibold text-brand-dark">•••• •••• •••• 1049</div>
                    <div className="flex items-center justify-between mt-2 text-[6px] font-bold text-brand-dark/80">
                      <span>FINTO CORP</span>
                      <span>06/28</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
