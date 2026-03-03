import { motion } from 'motion/react';
import { Trophy, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="bg-bg min-h-[calc(100vh-110px)] flex items-center py-20 lg:py-15 relative overflow-hidden">
      <div className="hero-grid-bg absolute inset-0"></div>
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-radial-[circle] from-orange/12 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-radial-[circle] from-gold/7 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1300px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-2">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[12px] tracking-[1.5px] uppercase mb-7 font-mono animate-pulse-border">
            ⚡ Best Summer Training · Lucknow
          </div>
          
          <div className="inline-flex items-center gap-2 flex-wrap my-3.5 px-5 py-2.5 bg-linear-to-br from-orange/15 to-indigo-500/10 border border-orange/35 rounded-xl text-[0.9rem] text-text animate-pulse-border">
            🎉 Limited Time: <strong>20% OFF</strong> on all courses! Use Code: <span className="bg-orange text-white font-extrabold font-mono px-2.5 py-0.5 rounded-md tracking-wider">SPARK20</span> &nbsp;
            <a href="#contact" className="text-orange font-bold border-b border-dotted border-orange">Grab Now →</a>
          </div>
          
          <h1 className="font-display text-[clamp(44px,6vw,72px)] font-extrabold leading-[1.06] mb-6">
            Ignite Your<br/>
            <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent block">Coding Journey</span>
            with The Code Spark
          </h1>
          
          <p className="text-text3 text-[17px] leading-relaxed mb-9">
            Industry-focused training with live projects in Python, Java, PHP, MERN, Android & ASP.NET. Build real skills. Get real placement support.
          </p>
          
          <div className="flex gap-3.5 flex-wrap">
            <a href="#programs" className="inline-flex items-center gap-2 bg-orange text-white px-8 py-3.5 rounded-md font-semibold text-[15px] shadow-[0_6px_24px_rgba(255,92,26,0.3)] transition-all hover:bg-orange-light hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(255,92,26,0.3)]">
              🚀 Explore Courses
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 border-1.5 border-white/20 text-text2 px-8 py-3.5 rounded-md font-semibold text-[15px] transition-all hover:border-orange hover:text-orange hover:-translate-y-0.5 hover:bg-orange/5">
              📝 Register Now
            </a>
            <a href="https://share.google/sgmC7sBfFfFzGM8hY" target="_blank" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-linear-to-br from-white to-[#f8f8f8] text-[#333] font-bold text-[15px] border-2 border-[#e0e0e0] shadow-[0_4px_15px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)] hover:border-orange hover:text-orange">
              ⭐ View Us on Google
            </a>
          </div>
          
          <div className="flex gap-9 mt-12 pt-8 border-t border-border-custom">
            {[
              { n: "500+", l: "Students Trained" },
              { n: "95%", l: "Placement Rate" },
              { n: "2+", l: "Years Experience" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                viewport={{ once: true }}
              >
                <div className="font-display text-[30px] font-extrabold text-orange">{stat.n}</div>
                <div className="text-[12px] text-text3 font-mono mt-0.5">{stat.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative hidden lg:block"
        >
          <div className="bg-bg1 border border-border-custom rounded-xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]">
            <div className="bg-bg2 px-4.5 py-3.5 flex items-center gap-2.5 border-b border-border-custom">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></div>
              <span className="ml-2 text-[12px] text-text3 font-mono">main.py — The Code Spark</span>
            </div>
            <div className="p-6 font-mono text-[13px] leading-loose">
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">1</span><span className="text-[#546E7A] italic"># 🚀 Your journey starts here</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">2</span><span><span className="text-[#C792EA]">from</span> <span className="text-[#82AAFF]">code_spark</span> <span className="text-[#C792EA]">import</span> <span className="text-orange">Career</span></span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">3</span><span>&nbsp;</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">4</span><span><span className="text-[#C792EA]">def</span> <span className="text-[#82AAFF]">transform</span>(student):</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">5</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#82AAFF]">career</span> = <span className="text-orange">Career</span>(student)</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">6</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#82AAFF]">career</span>.<span className="text-[#82AAFF]">add_skills</span>([</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">7</span><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#C3E88D]">"Python"</span>, <span className="text-[#C3E88D]">"MERN"</span>, <span className="text-[#C3E88D]">"Java"</span></span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">8</span><span>&nbsp;&nbsp;&nbsp;&nbsp;])</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">9</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#82AAFF]">career</span>.<span className="text-[#82AAFF]">placement_support</span> = <span className="text-gold">True</span></span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">10</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#C792EA]">return</span> <span className="text-[#82AAFF]">career</span>.<span className="text-[#82AAFF]">get_dream_job</span>()</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">11</span><span>&nbsp;</span></div>
              <div className="flex gap-4"><span className="text-text3 opacity-40 select-none min-w-[20px]">12</span><span className="text-[#546E7A] italic"># Output: ✅ Placement Secured!</span></div>
            </div>
          </div>
          
          <div className="absolute top-[-20px] right-[-30px] flex flex-col gap-3">
            <div className="bg-bg2 border border-border-o rounded-xl px-4.5 py-3.5 flex items-center gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] animate-float min-w-[180px]">
              <div className="text-2xl"><Trophy className="text-orange" /></div>
              <div>
                <div className="text-[12px] text-text3 font-mono">PLACEMENT RATE</div>
                <div className="text-[15px] font-bold text-text">95%</div>
              </div>
            </div>
            <div className="bg-bg2 border border-border-o rounded-xl px-4.5 py-3.5 flex items-center gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] animate-float [animation-delay:1.5s] ml-7.5 min-w-[180px]">
              <div className="text-2xl"><Users className="text-orange" /></div>
              <div>
                <div className="text-[12px] text-text3 font-mono">STUDENTS TRAINED</div>
                <div className="text-[15px] font-bold text-text">500+</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
