import { Instagram, Youtube, Facebook, Linkedin, Phone, Mail, Download } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Topbar() {
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsGone(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      id="topbar" 
      className={`bg-bg1 border-b border-border-custom px-4 lg:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-2 text-[12.5px] transition-all duration-300 font-mono ${isGone ? '-translate-y-full opacity-0 pointer-events-none' : ''}`}
    >
      <div className="flex gap-4 lg:gap-7">
        <a href="tel:+917398839769" className="text-text3 flex items-center gap-1.5 transition-colors hover:text-orange">
          <Phone size={14} /> +91-73988-39769
        </a>
        <a href="mailto:thecodespark3464@gmail.com" className="text-text3 flex items-center gap-1.5 transition-colors hover:text-orange">
          <Mail size={14} /> thecodespark3464@gmail.com
        </a>
      </div>
      <div className="flex items-center gap-3 lg:gap-4 flex-wrap justify-center">
        <div className="flex gap-3 pr-4 border-r border-border-custom hidden md:flex">
          <a href="https://www.instagram.com/thecodespark_73?igsh=Y2psaDl3azd5aGlu" target="_blank" title="Instagram" className="text-text3 transition-all hover:text-orange hover:scale-120">
            <Instagram size={14} />
          </a>
          <a href="https://www.youtube.com/@thecodespark" target="_blank" title="YouTube" className="text-text3 transition-all hover:text-orange hover:scale-120">
            <Youtube size={14} />
          </a>
          <a href="https://www.facebook.com/thecodespark" target="_blank" title="Facebook" className="text-text3 transition-all hover:text-orange hover:scale-120">
            <Facebook size={14} />
          </a>
          <a href="https://www.linkedin.com/company/thecodespark" target="_blank" title="LinkedIn" className="text-text3 transition-all hover:text-orange hover:scale-120">
            <Linkedin size={14} />
          </a>
        </div>
        <div className="text-[12px] text-white bg-orange/15 border border-orange/30 rounded-full px-3 py-0.5 whitespace-nowrap">
          🎉 <strong>20% OFF</strong> — Use Code: <span className="text-orange font-bold font-mono tracking-wider">SPARK20</span>
        </div>
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-orange text-white border-none px-3.5 py-1.5 rounded font-semibold text-[11.5px] tracking-wider transition-all hover:bg-orange-light font-mono flex items-center gap-1"
        >
          <Download size={12} /> Download Brochure
        </button>
      </div>
    </div>
  );
}
