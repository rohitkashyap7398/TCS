import { useState, useEffect } from 'react';
import { Menu, X, Home, Info, GraduationCap, BookOpen, CreditCard, Settings, Play, Image, HelpCircle, Trophy, Flame, PhoneCall } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((window.scrollY / total) * 100);

      const sections = ['hero', 'about', 'programs', 'syllabus', 'fees', 'tech', 'livestream', 'gallery', 'faq', 'placements', 'hackathon', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 100 && r.bottom > 100) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home', icon: <Home size={18} /> },
    { id: 'about', label: 'About', icon: <Info size={18} /> },
    { id: 'programs', label: 'Courses', icon: <GraduationCap size={18} /> },
    { id: 'syllabus', label: 'Syllabus', icon: <BookOpen size={18} /> },
    { id: 'fees', label: 'Fees', icon: <CreditCard size={18} /> },
    { id: 'tech', label: 'Tech', icon: <Settings size={18} /> },
    { id: 'livestream', label: 'Live', icon: <Play size={18} /> },
    { id: 'gallery', label: 'Gallery', icon: <Image size={18} /> },
    { id: 'faq', label: 'FAQ', icon: <HelpCircle size={18} /> },
    { id: 'placements', label: 'Placements', icon: <Trophy size={18} /> },
    { id: 'hackathon', label: 'Hackathon', icon: <Flame size={18} /> },
    { id: 'contact', label: 'Contact', icon: <PhoneCall size={18} /> },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navH = document.getElementById('navbar')?.offsetHeight || 70;
      window.scrollTo({
        top: el.offsetTop - navH - 10,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <nav id="navbar" className="sticky top-0 z-[200] bg-bg/95 backdrop-blur-xl border-b border-border-custom shadow-2xl">
      <div className="max-w-[1400px] mx-auto px-7 flex justify-between items-center h-[70px] relative">
        <a className="flex items-center transition-transform hover:scale-105" href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}>
          <img src="logo.png" alt="TheCodeSpark Logo" className="h-[52px] w-auto object-contain drop-shadow-[0_0_10px_rgba(255,92,26,0.35)]" referrerPolicy="no-referrer" />
        </a>

        <div className="hidden lg:flex gap-0.5 items-center">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
              className={`px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-all ${activeSection === link.id ? 'text-orange bg-white/5' : 'text-text3 hover:text-text hover:bg-white/5'}`}
            >
              {link.label}
            </a>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
            className="ml-2.5 px-5 py-2 rounded-md bg-linear-to-br from-orange to-[#ff8c42] text-white font-bold text-[13px] shadow-[0_4px_18px_rgba(255,92,26,0.45)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_24px_rgba(255,92,26,0.55)] whitespace-nowrap"
          >
            Register Now →
          </a>
        </div>

        <button
          className="lg:hidden bg-transparent border border-white/10 text-text p-2 rounded-lg flex flex-col gap-1.5 cursor-pointer transition-all hover:border-orange hover:bg-orange/10 z-10"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-orange to-gold rounded-r-sm transition-[width] duration-100" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden flex flex-col gap-0.5 px-5 py-4 bg-bg1/98 backdrop-blur-xl border-t border-border-custom overflow-hidden transition-all duration-400 ${isOpen ? 'max-h-screen' : 'max-h-0 py-0 opacity-0'}`}>
        <div className="flex justify-between items-center py-2 mb-2 border-b border-border-custom">
          <img src="https://ais-dev-7a35kilfhuk4c4dwk7redv-226935260481.asia-southeast1.run.app/logo.jpeg" alt="TheCodeSpark" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,92,26,0.3)]" referrerPolicy="no-referrer" />
          <ThemeToggle />
        </div>
        {navLinks.map(link => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
            className="flex items-center gap-2 px-4 py-3 rounded-lg text-text2 text-sm font-medium transition-all hover:bg-orange/10 hover:text-orange hover:translate-x-1"
          >
            <span className="text-orange/70">{link.icon}</span> {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
          className="mt-2.5 px-4 py-3 rounded-lg bg-linear-to-br from-orange to-[#ff8c42] text-white text-center font-bold shadow-[0_4px_16px_rgba(255,92,26,0.4)] transition-all hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(255,92,26,0.5)]"
        >
          ✍️ Register Now
        </a>
      </div>
    </nav>
  );
}
