import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Activity, ShoppingCart, CheckCircle, ArrowRight } from 'lucide-react';

export default function Growth() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="features" className="relative bg-[#fafdfa] px-4 py-24 md:px-8 lg:px-12 text-slate-800 border-t border-b border-slate-100">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-bold tracking-wider text-green-700 uppercase bg-brand-light px-3 py-1.5 rounded-full">
            Build to Growth
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-text-title">
            Take Your Business Faster
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-500 font-normal leading-relaxed">
            Keep your business account and all your finance needs safely organized under one roof. Manage money quickly, easily & efficiently. Whether you're alone or leading a team.
          </p>
        </div>

        {/* 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1: Sell to Businesses */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Mock Visual (B2B Invoice mockup) */}
            <div className="rounded-xl bg-slate-50 p-4 mb-6 border border-slate-100 h-[160px] flex flex-col justify-between text-left">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Invoice #1048</span>
                <span className="rounded bg-brand-lime-light px-2 py-0.5 text-[8px] font-bold text-green-800">Paid</span>
              </div>
              <div>
                <div className="text-[8px] text-slate-400">Total Due</div>
                <div className="text-2xl font-extrabold text-slate-800 mt-1">$3,400.00</div>
              </div>
              <div className="border-t border-slate-200/60 pt-2 flex items-center justify-between text-[8px] text-slate-500">
                <span>Client: Multiship Inc</span>
                <span>Due Date: May 28, 2026</span>
              </div>
            </div>

            {/* Description */}
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-green-700" />
              Sell to Businesses
            </h3>
            <p className="mt-3 text-sm text-slate-500 font-normal leading-relaxed text-left flex-1">
              Launch a B2B business and start collecting payments from customers. Verify contracts, trigger automated payouts, and scale your workflows.
            </p>
          </motion.div>

          {/* Card 2: Validate Your Idea */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Mock Visual (Interactive mockups / checkout page flow) */}
            <div className="rounded-xl bg-slate-50 p-4 mb-6 border border-slate-100 h-[160px] flex items-center justify-center gap-2 relative overflow-hidden">
              {/* Stack of pages representing idea validation */}
              <div className="w-[80px] h-[100px] bg-white rounded-lg border border-slate-100 p-2 shadow-sm flex flex-col gap-1.5 text-left transform -rotate-6">
                <div className="h-2 w-8 bg-slate-100 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-3 w-full bg-brand-lime rounded mt-auto" />
              </div>
              
              <div className="w-[80px] h-[100px] bg-white rounded-lg border border-slate-100 p-2 shadow-lg flex flex-col gap-1.5 text-left z-10">
                <div className="h-2 w-8 bg-slate-100 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-3 w-full bg-brand-lime rounded mt-auto flex items-center justify-center">
                  <CheckCircle className="h-2 w-2 text-brand-dark" />
                </div>
              </div>

              <div className="w-[80px] h-[100px] bg-white rounded-lg border border-slate-100 p-2 shadow-sm flex flex-col gap-1.5 text-left transform rotate-6">
                <div className="h-2 w-8 bg-slate-100 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-1 w-full bg-slate-50 rounded" />
                <div className="h-3 w-full bg-brand-lime rounded mt-auto" />
              </div>
            </div>

            {/* Description */}
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-700" />
              Validate Your Idea
            </h3>
            <p className="mt-3 text-sm text-slate-500 font-normal leading-relaxed text-left flex-1">
              Start your business idea by launching payments with other tools. Spin up landing pages, test payment collection, and track user conversions instantly.
            </p>
          </motion.div>

          {/* Card 3: Sell to Consumer */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Mock Visual (Optimized payment page mockup) */}
            <div className="rounded-xl bg-slate-50 p-4 mb-6 border border-slate-100 h-[160px] flex flex-col justify-between text-left">
              <div className="flex items-center justify-between text-[8px] font-bold text-slate-400 uppercase">
                <span>Express Checkout</span>
                <span>Finto Link</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="rounded bg-black text-white py-1 text-[9px] font-bold text-center flex items-center justify-center gap-1">
                  <span>Pay with Apple Pay</span>
                </div>
                <div className="text-[7px] text-center text-slate-400 font-semibold">— OR PAY WITH CARD —</div>
                <div className="h-5 rounded border border-slate-200 bg-white flex items-center px-1.5 justify-between">
                  <span className="text-[7px] text-slate-400">Card details</span>
                  <span className="text-[7px] font-bold text-blue-600">VISA</span>
                </div>
              </div>
              <button className="w-full rounded bg-brand-lime py-1.5 text-[8px] font-bold text-brand-dark hover:bg-brand-lime-hover transition-colors text-center">
                Subscribe — $20 / month
              </button>
            </div>

            {/* Description */}
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-green-700" />
              Sell to Consumer
            </h3>
            <p className="mt-3 text-sm text-slate-500 font-normal leading-relaxed text-left flex-1">
              Launch a B2C business with a prebuilt payment page that's optimized for conversion. Allow quick card additions and multiple currencies.
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
