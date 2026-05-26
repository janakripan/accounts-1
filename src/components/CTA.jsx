import React from 'react';

export default function CTA() {
  return (
    <section id="pricing" className="bg-white px-4 py-16 md:px-8 lg:px-12 text-slate-800">
      <div className="mx-auto max-w-7xl">
        {/* Call to Action Banner (Green backdrop) */}
        <div id="cta" className="rounded-3xl bg-brand-dark px-8 py-16 md:px-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#14532d_0%,transparent_70%)] opacity-30 pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white max-w-2xl leading-tight">
              Simplifying Payments for Growing Business
            </h3>
            <p className="mt-4 text-slate-300 max-w-md text-sm md:text-base font-normal">
              Join over 10M+ active accounts that already growing with Finto
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="rounded-full bg-brand-lime px-8 py-3.5 text-sm font-bold text-brand-dark hover:bg-brand-lime-hover shadow-lg shadow-brand-lime/20 transition-all duration-300"
              >
                Open an Account
              </a>
              <a
                href="#"
                className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
