/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MessageCircle, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Technologies from './components/Technologies';
import Programs from './components/Programs';
import LiveStream from './components/LiveStream';
import Gallery from './components/Gallery';
import Syllabus from './components/Syllabus';
import ExtraCurricular from './components/ExtraCurricular';
import Fees from './components/Fees';
import AchievementBanner from './components/AchievementBanner';
import Hackathon from './components/Hackathon';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Placements from './components/Placements';
import Testimonials from './components/Testimonials';
import ChatAI from './components/ChatAI';
import Footer from './components/Footer';

export default function App() {
  const [showBtt, setShowBtt] = useState(false);

  useEffect(() => {
    // Disable Right-Click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable DevTools Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
      }
      // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
      }
      // Ctrl+U (View Source)
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    const handleScroll = () => {
      setShowBtt(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-orange/30 selection:text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-orange/5 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            y: [0, 100, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10">
        <Topbar />
        <Navbar />
        <Ticker />
        
        <main>
          <Hero />
          <Stats />
          <About />
          <WhyChooseUs />
          <Technologies />
          <Programs />
          <LiveStream />
          <Gallery />
          <Syllabus />
          <ExtraCurricular />
          <Fees />
          <AchievementBanner />
          <Hackathon />
          <FAQ />
          <Testimonials />
          <Placements />
          <Contact />
        </main>

        <Footer />
      </div>

      <ChatAI />

      {/* Floating Buttons */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        title="WhatsApp"
        className="fixed bottom-[86px] right-7 z-[999] w-11.5 h-11.5 rounded-lg bg-[#25D366] flex items-center justify-center text-white text-2xl shadow-[0_6px_24px_rgba(37,211,102,0.4)] transition-transform hover:scale-110 animate-[wap_3s_ease-in-out_infinite]"
      >
        <MessageCircle size={24} fill="currentColor" />
      </a>

      <button 
        onClick={scrollToTop}
        className={`fixed bottom-7 right-7 z-[999] w-11.5 h-11.5 rounded-lg bg-orange text-white border-none flex items-center justify-center text-lg font-bold shadow-[0_6px_24px_rgba(255,92,26,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-light ${showBtt ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      >
        <ChevronUp size={24} />
      </button>

      <style>{`
        @keyframes wap { 
          0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); } 
          60% { box-shadow: 0 0 0 12px rgba(37,211,102,0); } 
        }
      `}</style>
    </div>
  );
}
