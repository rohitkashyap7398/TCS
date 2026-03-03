import { motion } from 'motion/react';

export default function AchievementBanner() {
  const stats = [
    { n: "500+", l: "Placed Students" },
    { n: "95%", l: "Success Rate" },
    { n: "50+", l: "Partner Companies" },
    { n: "2+", l: "Years of Trust" }
  ];

  const features = [
    { icon: "🎯", title: "100% Placement Assistance", sub: "Dedicated placement cell working for your success" },
    { icon: "🛡️", title: "Lifetime Technical Support", sub: "We're with you even after course completion" },
    { icon: "📜", title: "Industry Recognized Certificate", sub: "Certificates valued by top hiring companies" },
    { icon: "💡", title: "Real-World Projects", sub: "Build a portfolio that impresses recruiters" }
  ];

  return (
    <section id="achievement-banner" className="py-15 bg-bg">
      <div className="max-w-[1300px] mx-auto px-8">
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative bg-linear-to-br from-orange/8 to-indigo-500/8 border border-orange/25 rounded-3xl p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden"
        >
          <div className="absolute -top-25 -right-25 w-100 h-100 bg-radial-[circle] from-orange/15 to-transparent pointer-events-none"></div>
          
          <div className="text-left">
            <div className="inline-flex items-center gap-2 bg-orange/12 border border-orange/30 text-orange text-[0.8rem] font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wider uppercase">
              ⚡ The Code Spark Guarantee
            </div>
            <h2 className="text-[2.2rem] font-extrabold text-text leading-tight mb-4">
              Your Success is Our <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Responsibility</span>
            </h2>
            <p className="text-text3 text-base leading-relaxed mb-7">
              We don't just promise — we deliver. From your first line of code to your first offer letter, we stand with you every step of the way.
            </p>
            
            <div className="flex gap-7 flex-wrap">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-[2rem] font-extrabold text-orange leading-none">{stat.n}</div>
                  <div className="text-[0.75rem] text-text3 mt-1 uppercase tracking-widest">{stat.l}</div>
                </div>
              ))}
            </div>
            
            <a href="#contact" className="inline-flex items-center gap-2 bg-orange text-white px-8 py-3.5 rounded-md font-semibold text-[15px] shadow-[0_6px_24px_rgba(255,92,26,0.3)] transition-all hover:bg-orange-light hover:-translate-y-0.5 mt-7">
              🚀 Start Your Journey Today →
            </a>
          </div>

          <div className="flex flex-col gap-5">
            {features.map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-4.5 px-5 bg-white/3 border border-white/6 rounded-2xl transition-all duration-300 hover:border-orange/30 hover:bg-orange/5 hover:translate-x-1.5"
              >
                <div className="text-[1.6rem] shrink-0">{feat.icon}</div>
                <div>
                  <div className="font-bold text-[0.95rem] text-text mb-1">{feat.title}</div>
                  <div className="text-[0.82rem] text-text3 leading-relaxed">{feat.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
