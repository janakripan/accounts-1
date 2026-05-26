import React from 'react';
import { motion } from 'framer-motion';
import { Play, TrendingUp, Wallet, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section className="relative overflow-hidden bg-brand-dark px-4 pt-10 pb-20 md:px-8 lg:px-12 text-white">
      {/* Decorative background grid and gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#14532d_1px,transparent_1px),linear-gradient(to_bottom,#14532d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-lime/10 blur-[80px]" />
      
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left lg:col-span-6 z-10"
          >
            {/* Top Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/30 bg-brand-lime/10 px-3 py-1.5 text-xs font-semibold text-brand-lime"
            >
              <span className="flex h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
              ⚡ Best fintech app of the year
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1] text-white"
            >
              All In One App <br />
              <span className="text-white">Finance for Your</span> <br />
              <span className="text-brand-lime">Business.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="mt-6 text-base md:text-lg text-slate-300 max-w-xl font-normal leading-relaxed"
            >
              Keep your business account and all your finance needs safely organized under one roof. Manage money quickly, easily & efficiently. Whether you're alone or leading a team.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#"
                className="rounded-full bg-brand-lime px-8 py-3.5 text-sm font-bold text-brand-dark hover:bg-brand-lime-hover shadow-lg shadow-brand-lime/20 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Open an Account
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Contact Sales
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Trust and Client Logos */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 border-t border-white/10 pt-8 w-full"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                TRUSTED BY LEADING BRANDS
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-6 opacity-60">
                {/* Brand Logos */}
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg tracking-tight">multiship</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  </svg>
                  <span className="font-semibold text-lg tracking-tight">Airtable</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-lg tracking-wide uppercase">gut food</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif font-bold text-lg">Medium</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Dashboard Mockup Graphic */}
          <motion.div 
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative lg:col-span-6 flex justify-center items-center"
          >
            {/* Desktop Dashboard Mockup */}
            <div className="relative w-full max-w-[520px] rounded-2xl border border-white/10 bg-[#0c1a10] p-3 shadow-2xl shadow-black/60">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="rounded bg-white/5 px-4 py-0.5 text-[10px] text-slate-400">
                  app.finto.com/dashboard
                </div>
                <div className="w-10" />
              </div>

              {/* Main App Grid */}
              <div className="grid grid-cols-12 gap-3 h-[280px]">
                {/* Left Sidebar Mock */}
                <div className="col-span-3 border-r border-white/5 pr-2 flex flex-col gap-2">
                  <div className="h-6 w-full rounded bg-brand-lime/10 flex items-center px-1.5">
                    <div className="h-2 w-2 rounded-full bg-brand-lime mr-1.5" />
                    <span className="text-[9px] font-semibold text-brand-lime">Overview</span>
                  </div>
                  <div className="h-6 w-full rounded hover:bg-white/5 flex items-center px-1.5 cursor-pointer">
                    <span className="text-[9px] text-slate-400">Payments</span>
                  </div>
                  <div className="h-6 w-full rounded hover:bg-white/5 flex items-center px-1.5 cursor-pointer">
                    <span className="text-[9px] text-slate-400">Balances</span>
                  </div>
                  <div className="h-6 w-full rounded hover:bg-white/5 flex items-center px-1.5 cursor-pointer">
                    <span className="text-[9px] text-slate-400">Cards</span>
                  </div>
                  <div className="mt-auto h-6 w-full rounded flex items-center px-1.5">
                    <span className="text-[9px] text-slate-500">Settings</span>
                  </div>
                </div>

                {/* Main Content Area Mock */}
                <div className="col-span-9 flex flex-col gap-3 pl-1">
                  {/* Top Stats Banner */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-white/5 p-2 flex flex-col justify-between">
                      <span className="text-[9px] text-slate-400 uppercase">Available Balance</span>
                      <span className="text-sm font-bold mt-1 text-white">$142,380.00</span>
                    </div>
                    <div className="rounded-lg bg-white/5 p-2 flex flex-col justify-between">
                      <span className="text-[9px] text-slate-400 uppercase">Monthly Volume</span>
                      <span className="text-sm font-bold mt-1 text-brand-lime">$84,912.00</span>
                    </div>
                  </div>

                  {/* Simulated Chart Container */}
                  <div className="flex-1 rounded-lg bg-white/5 p-2.5 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="font-semibold text-white">Revenue Growth</span>
                      <span className="text-brand-lime flex items-center gap-0.5"><TrendingUp className="h-2 w-2"/> +18.4%</span>
                    </div>
                    {/* Simplified Animated Bar Graph */}
                    <div className="flex items-end justify-between h-[100px] pt-4 px-2">
                      {[35, 55, 45, 65, 85, 75, 95, 80, 110].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1.2, delay: 0.1 * i, ease: 'easeOut' }}
                          className={`w-4 rounded-t-sm ${i === 6 || i === 8 ? 'bg-brand-lime' : 'bg-white/20'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Phone UI mockup */}
            <motion.div 
              initial={{ y: 40, x: 20, opacity: 0 }}
              animate={{ y: 0, x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="absolute -right-4 -bottom-10 w-[200px] rounded-[32px] border-4 border-slate-700 bg-black p-2.5 shadow-2xl"
            >
              {/* Phone Camera Notch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3 rounded-full bg-slate-900 z-20" />
              
              {/* Inside Mobile App Screen */}
              <div className="rounded-[24px] bg-[#0c1a10] w-full h-[320px] overflow-hidden p-3 flex flex-col justify-between text-left relative">
                {/* Header info */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <div className="h-4 w-4 rounded-full bg-brand-lime/20 flex items-center justify-center">
                      <span className="text-[7px] text-brand-lime font-bold">F</span>
                    </div>
                    <span className="text-[8px] font-bold text-white">finto.mobile</span>
                  </div>
                  <span className="text-[8px] text-slate-500">10:42 AM</span>
                </div>

                {/* Middle Balance */}
                <div className="my-3">
                  <span className="text-[8px] text-slate-400">Total Account Balance</span>
                  <div className="text-lg font-bold text-white mt-0.5">$34,812.50</div>
                  <div className="mt-1 text-[7px] font-semibold text-brand-lime inline-block bg-brand-lime/10 rounded px-1 py-0.5">
                    +4.2% today
                  </div>
                </div>

                {/* Card representation */}
                <div className="rounded-xl bg-gradient-to-br from-brand-lime to-green-700 p-2.5 text-brand-dark flex flex-col justify-between h-[80px] shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] font-bold tracking-widest uppercase">finto biz</span>
                    <Wallet className="h-3 w-3 text-brand-dark opacity-80" />
                  </div>
                  <div className="mt-auto">
                    <div className="text-[10px] font-mono tracking-wider font-semibold">•••• 8291</div>
                    <div className="flex items-center justify-between mt-1 text-[6px] font-bold opacity-75">
                      <span>ALEX SERGEJCH</span>
                      <span>12/29</span>
                    </div>
                  </div>
                </div>

                {/* Recent transaction list */}
                <div className="flex flex-col gap-1.5 mt-3">
                  <div className="text-[8px] font-semibold text-slate-400">Recent Transactions</div>
                  
                  <div className="flex items-center justify-between bg-white/5 rounded p-1">
                    <div className="flex items-center gap-1">
                      <div className="h-4 w-4 rounded bg-white/10 flex items-center justify-center text-[7px]">☕</div>
                      <div className="flex flex-col">
                        <span className="text-[7px] font-bold text-white">Starbucks Coffee</span>
                        <span className="text-[5px] text-slate-500">Today, 8:15 AM</span>
                      </div>
                    </div>
                    <span className="text-[7px] font-bold text-white">-$12.40</span>
                  </div>

                  <div className="flex items-center justify-between bg-white/5 rounded p-1">
                    <div className="flex items-center gap-1">
                      <div className="h-4 w-4 rounded bg-white/10 flex items-center justify-center text-[7px] text-brand-lime">⚡</div>
                      <div className="flex flex-col">
                        <span className="text-[7px] font-bold text-white">Client Payment</span>
                        <span className="text-[5px] text-slate-500 font-semibold text-brand-lime">Completed</span>
                      </div>
                    </div>
                    <span className="text-[7px] font-bold text-brand-lime">+$1,450.00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
