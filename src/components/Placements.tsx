import { motion } from 'motion/react';
import { Play, ArrowUpRight } from 'lucide-react';

export default function Placements() {
  return (
    <section id="placements" className="py-20 pb-25 bg-linear-to-b from-[#090e1c] to-[#0a0f1e] relative">
      <div className="absolute inset-0 bg-radial-[ellipse_at_30%_50%] from-orange/6 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-radial-[ellipse_at_70%_20%] from-indigo-500/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            🏆 Student Success
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Placement <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Stories</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Our students are getting placed in top companies. These are their real stories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.1fr_1.4fr_1fr] gap-4 mt-12">
          {/* Big Video Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-1 lg:row-span-1 min-h-[300px] rounded-[20px] overflow-hidden relative border border-white/7 bg-[#10152a] group cursor-pointer"
          >
            <video className="w-full h-full object-cover absolute inset-0 block" autoPlay muted loop playsInline>
              <source src="The Video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-linear-to-b from-black/15 to-black/65 flex flex-col items-center justify-center gap-3">
              <div className="w-15 h-15 rounded-full bg-white/90 text-[#111] text-[1.3rem] flex items-center justify-center transition-all duration-200 pl-1 shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:scale-110 hover:bg-orange hover:text-white">
                <Play size={24} fill="currentColor" />
              </div>
              <div className="bg-black/65 text-white text-[0.8rem] font-bold px-3.5 py-1.5 rounded-lg backdrop-blur-md border border-white/12 text-center max-w-[85%]">
                🎉 Another Placement from The Code Spark!
              </div>
            </div>
          </motion.div>

          {/* Featured Story Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-1 lg:row-span-1 flex flex-col rounded-[20px] overflow-hidden border border-white/7 bg-[#10152a] group"
          >
            <div className="w-full h-[200px] relative overflow-hidden shrink-0">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80" alt="Batch" className="w-full h-full object-cover block grayscale-[30%] transition-all duration-500 group-hover:scale-106 group-hover:grayscale-0" referrerPolicy="no-referrer" />
              <div className="absolute top-3.5 right-3.5">
                <a href="#contact" className="w-9.5 h-9.5 rounded-full bg-[#1a1f35] border border-white/12 text-white flex items-center justify-center text-base no-underline transition-all hover:bg-orange hover:scale-110">
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <div className="p-5 px-5.5 pb-5.5 bg-linear-to-b from-orange/8 to-[#0a0f1e]/95 flex-1">
              <div className="text-[0.7rem] font-bold text-orange tracking-widest mb-2 uppercase">🏅 Proud Moment — Batch 2026</div>
              <h3 className="text-[1.1rem] font-bold text-white mb-2 leading-tight">First Placement from Batch 2026! 🏆</h3>
              <p className="text-[0.8rem] text-white/65 leading-relaxed">Congratulations to Rahul Verma on cracking his first internship offer from a top MNC. First win of many from our star batch!</p>
            </div>
          </motion.div>

          {/* Photo Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative min-h-[250px] rounded-[20px] overflow-hidden border border-white/7 bg-[#10152a] group"
          >
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80" alt="Placement" className="w-full h-full object-cover block absolute inset-0 transition-transform duration-500 group-hover:scale-107" referrerPolicy="no-referrer" />
            <div className="absolute top-3.5 right-3.5 z-2">
              <a href="#contact" className="w-9.5 h-9.5 rounded-full bg-[#1a1f35] border border-white/12 text-white flex items-center justify-center text-base no-underline transition-all hover:bg-orange hover:scale-110">
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/88 to-transparent text-white text-[0.78rem] font-semibold p-7 px-3.5 pb-3 translate-y-full transition-transform duration-350 group-hover:translate-y-0">
              Priya Singh — Got placed at Infosys
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-linear-to-br from-orange to-[#ef4444] border-transparent flex items-center justify-center min-h-[220px] p-7 rounded-[20px] overflow-hidden group"
          >
            <div className="text-center">
              <div className="text-[2.5rem] mb-2.5">🚀</div>
              <h3 className="text-[1.3rem] font-extrabold text-white mb-2 leading-tight">Start Your<br/>Success Story</h3>
              <p className="text-[0.78rem] text-white/80 mb-4">Join 500+ students who got placed after training with us</p>
              <a href="#contact" className="inline-block px-5.5 py-2.5 bg-white/20 border border-white/40 rounded-full text-white text-[0.85rem] font-bold no-underline transition-all backdrop-blur-md hover:bg-white/35">
                Register Now →
              </a>
            </div>
          </motion.div>

          {/* Student Photo Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative min-h-[250px] rounded-[20px] overflow-hidden border border-white/7 bg-[#10152a] group"
          >
            <img src="https://images.unsplash.com/photo-1560439514-4e9645039924?w=500&q=80" alt="Student" className="w-full h-full object-cover block absolute inset-0 transition-transform duration-500 group-hover:scale-107" referrerPolicy="no-referrer" />
            <div className="absolute top-3.5 right-3.5 z-2">
              <a href="#contact" className="w-9.5 h-9.5 rounded-full bg-[#1a1f35] border border-white/12 text-white flex items-center justify-center text-base no-underline transition-all hover:bg-orange hover:scale-110">
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/88 to-transparent text-white text-[0.78rem] font-semibold p-7 px-3.5 pb-3 translate-y-full transition-transform duration-350 group-hover:translate-y-0">
              Amit Kumar — Software Engineer at TCS
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/3 border border-white/7 flex items-center justify-center gap-0 p-7 px-5 min-h-[160px] rounded-[20px] overflow-hidden group"
          >
            <div className="flex-1 text-center px-3">
              <div className="text-[2rem] font-extrabold text-orange font-display leading-none mb-1.5">500+</div>
              <div className="text-[0.72rem] text-text3 font-medium">Students Placed</div>
            </div>
            <div className="w-px h-12.5 bg-white/10 shrink-0"></div>
            <div className="flex-1 text-center px-3">
              <div className="text-[2rem] font-extrabold text-orange font-display leading-none mb-1.5">95%</div>
              <div className="text-[0.72rem] text-text3 font-medium">Placement Rate</div>
            </div>
            <div className="w-px h-12.5 bg-white/10 shrink-0"></div>
            <div className="flex-1 text-center px-3">
              <div className="text-[2rem] font-extrabold text-orange font-display leading-none mb-1.5">50+</div>
              <div className="text-[0.72rem] text-text3 font-medium">Hiring Partners</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
