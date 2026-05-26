import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Growth from './components/Growth';
import Scale from './components/Scale';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-brand-lime selection:text-brand-dark">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* Core Solutions Cards */}
        <Solutions />

        {/* Growth & Integration Features */}
        <Growth />

        {/* Scaling Statistics & Circular globe map visual */}
        <Scale />

        {/* Infinite Scrolling User reviews */}
        <Testimonials />
      </main>

      {/* Interactive Footer & CTA Banner */}
      <CTA />
      <Footer />
    </div>
  );
}
