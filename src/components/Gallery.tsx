import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const glData = [
    { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80", name: "Modern Computer Lab", desc: "State-of-the-art lab with latest hardware & software", meta: "🖥️ Infrastructure" },
    { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80", name: "Live Classroom Session", desc: "Interactive learning with expert instructors", meta: "🎓 Classes" },
    { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80", name: "Students Collaborating", desc: "Team projects and group learning activities", meta: "👥 Team Work" },
    { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80", name: "Live Coding Session", desc: "Hands-on coding with real-world projects", meta: "💻 Coding" },
    { src: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=900&q=80", name: "Seminar & Workshop", desc: "Industry expert workshops and seminars", meta: "🎤 Events" },
    { src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=900&q=80", name: "Certificate Distribution", desc: "Celebrating student achievements and success", meta: "🏆 Achievement" },
    { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80", name: "1-on-1 Mentorship", desc: "Personal guidance from industry experts", meta: "🤝 Mentoring" },
    { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80", name: "The Code Spark Office", desc: "Our modern office in Gomti Nagar, Lucknow", meta: "🏢 Office" },
    { src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&q=80", name: "Successful Batch 2024", desc: "Our proud students ready to conquer the industry", meta: "🎉 Batch" }
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % glData.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, glData.length]);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % glData.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 6000);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + glData.length) % glData.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 6000);
  };

  const handleSelect = (idx: number) => {
    setCurrent(idx);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 6000);
  };

  return (
    <section id="gallery" className="py-20 bg-linear-to-b from-[#090e1c] to-[#0d1120] relative">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            📸 Our Institute
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Photo <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Gallery</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            A glimpse into our world-class infrastructure, live classes, and student success stories
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-7 mt-10">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="w-full aspect-[16/10] rounded-2xl border border-orange/25 overflow-hidden relative bg-[#070d1a] group cursor-pointer">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={current}
                  src={glData[current].src} 
                  alt="Gallery" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/85 to-transparent p-8 lg:px-6 lg:pb-5 lg:pt-8 translate-y-2 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <div className="text-[1.2rem] font-bold text-white mb-1.5">{glData[current].name}</div>
                <div className="text-[0.82rem] text-white/75">{glData[current].desc}</div>
              </div>
              
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-3.5 pointer-events-none">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="pointer-events-auto w-10.5 h-10.5 rounded-full bg-black/60 border border-white/15 text-white text-2xl flex items-center justify-center transition-all hover:bg-orange hover:scale-110 backdrop-blur-md"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="pointer-events-auto w-10.5 h-10.5 rounded-full bg-black/60 border border-white/15 text-white text-2xl flex items-center justify-center transition-all hover:bg-orange hover:scale-110 backdrop-blur-md"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
            
            <div className="text-center mt-2.5 text-[0.8rem] text-text3 tracking-widest">
              {current + 1} / {glData.length}
            </div>
            
            <div className="w-full h-[3px] bg-white/8 rounded-full mt-2 overflow-hidden">
              <motion.div 
                key={current}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.5, ease: "linear" }}
                className="h-full bg-orange rounded-full"
              ></motion.div>
            </div>
            
            <div className="flex gap-1.5 justify-center mt-2.5">
              {glData.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => handleSelect(i)}
                  className={`w-2 h-2 rounded-full border-none cursor-pointer transition-all duration-250 p-0 ${current === i ? 'bg-orange scale-135' : 'bg-white/20 hover:bg-orange/50'}`}
                ></button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/2 border border-border-custom rounded-2xl p-5 sticky top-24"
          >
            <div className="text-[0.88rem] font-bold text-text mb-4 pb-3 border-b border-border-custom">🖼️ All Photos</div>
            <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-border-o">
              {glData.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => handleSelect(i)}
                  className={`flex gap-3 items-center p-2 px-2.5 rounded-xl border transition-all duration-200 cursor-pointer hover:border-border-o hover:bg-orange/4 hover:translate-x-1 ${current === i ? 'border-orange bg-orange/8' : 'border-border-custom'}`}
                >
                  <div className="w-15.5 h-11.5 rounded-lg overflow-hidden shrink-0 border border-border-custom relative group/thumb">
                    <img src={item.src} alt={item.name} className="w-full h-full object-cover block transition-transform duration-300 group-hover/thumb:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-orange/85 text-white text-[0.55rem] font-bold flex items-center justify-center text-center p-0.5 opacity-0 transition-opacity duration-250 rounded-lg leading-tight group-hover/thumb:opacity-100">
                      {item.name}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[0.8rem] font-semibold truncate mb-1 ${current === i ? 'text-orange' : 'text-text'}`}>{item.name}</div>
                    <div className="text-[0.68rem] text-text3">{item.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex justify-center">
          <a 
            href="https://share.google/sgmC7sBfFfFzGM8hY" 
            target="_blank" 
            className="inline-flex items-center gap-4 p-4.5 px-8 bg-white/3 border border-white/12 rounded-2xl no-underline transition-all duration-250 max-w-[480px] w-full hover:bg-white/7 hover:border-[#4285F4] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(66,133,244,0.15)] group"
          >
            <img src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" alt="Google" className="w-9 h-9" referrerPolicy="no-referrer" />
            <div className="flex-1">
              <div className="text-base font-bold text-text mb-1">⭐ View Us on Google</div>
              <div className="text-[0.78rem] text-text3">Reviews · Photos · Location · Ratings</div>
            </div>
            <span className="text-[1.3rem] text-[#4285F4] transition-transform duration-200 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
