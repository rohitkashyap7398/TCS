import { motion } from 'motion/react';

export default function Hackathon() {
  const infoCards = [
    {
      icon: "💻",
      title: "48-Hour Coding Sprint",
      desc: "Build innovative projects from scratch. Push your limits and showcase your best work to industry judges.",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80"
    },
    {
      icon: "🤝",
      title: "Team Collaboration",
      desc: "Form teams of 2–4 developers, designers & innovators. Network with peers and build lasting connections.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
    },
    {
      icon: "🏆",
      title: "Win Exciting Prizes",
      desc: "Cash prizes, certificates, internship offers and recognition from top tech companies for the best teams.",
      img: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80"
    },
    {
      icon: "🧑‍🏫",
      title: "Expert Mentorship",
      desc: "Get guidance from industry veterans during the hackathon. Real-time help to build smarter solutions.",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80"
    }
  ];

  const perks = [
    { icon: "🎖️", label: "Certificates for All" },
    { icon: "💰", label: "Cash Prizes" },
    { icon: "🤝", label: "Internship Offers" },
    { icon: "🌐", label: "Networking" },
    { icon: "🚀", label: "Industry Exposure" }
  ];

  return (
    <section id="hackathon" className="py-20 bg-linear-to-b from-bg to-indigo-500/3">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            🔥 Coming Soon
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            The Code Spark <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Hackathon</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Get ready to code, collaborate, and conquer. Our first-ever hackathon is coming — are you ready to ignite your ideas?
          </p>
        </div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative rounded-[28px] overflow-hidden min-h-[360px] flex items-center justify-center mb-14 bg-linear-to-br from-[#0f0a1a] via-[#1a0f2e] to-[#0d1a2e] border border-indigo-500/30"
        >
          <div className="absolute inset-0 bg-radial-[circle_at_20%_50%] from-indigo-500/30 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 bg-radial-[circle_at_80%_50%] from-orange/20 to-transparent pointer-events-none"></div>
          
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className={`absolute w-1 h-1 rounded-full animate-float opacity-70 ${i % 2 === 0 ? 'bg-indigo-500' : i % 3 === 0 ? 'bg-orange' : 'bg-blue-500'}`}
                style={{ 
                  top: `${Math.random() * 100}%`, 
                  left: `${Math.random() * 100}%`, 
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>

          <div className="relative z-2 text-center p-10 lg:p-15">
            <div className="inline-flex items-center gap-2 bg-orange/15 border border-orange/40 text-[#ff7a45] text-[0.85rem] font-bold px-5 py-2 rounded-full mb-5 tracking-widest uppercase animate-pulse-border">
              <span className="w-2 h-2 bg-[#ff7a45] rounded-full animate-pulse"></span>
              🚀 Coming Soon
            </div>
            <h2 className="text-[3.2rem] font-black text-white leading-tight mb-4 tracking-tight">
              CodeSpark<br/><span className="bg-linear-to-br from-[#ff6b35] via-[#a855f7] to-[#3b82f6] bg-clip-text text-transparent">Hackathon 2026</span>
            </h2>
            <p className="text-[1.1rem] text-white/65 mb-6 font-normal">48 Hours · Real Problems · Real Solutions · Real Prizes</p>
            <div className="inline-block bg-white/7 border border-white/15 text-white/80 px-6 py-2.5 rounded-xl text-[0.9rem] mb-7 font-mono">
              🕒 Stay Tuned — Dates Dropping Soon!
            </div>
            <div className="flex justify-center">
              <a href="#contact" className="inline-flex items-center gap-2 bg-linear-to-r from-orange to-[#a855f7] text-white font-bold text-[0.95rem] px-8 py-3.5 rounded-xl no-underline transition-all shadow-[0_8px_32px_rgba(255,92,26,0.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(255,92,26,0.5)]">
                🔔 Notify Me When It Drops →
              </a>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {infoCards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-bg2 border border-border-custom rounded-[20px] overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:border-indigo-500/40 hover:shadow-[0_20px_48px_rgba(139,92,246,0.12)] group"
            >
              <div className="relative h-[180px] overflow-hidden">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-108" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                  <div className="bg-linear-to-r from-orange to-[#a855f7] text-white text-[0.72rem] font-bold px-3 py-1 rounded-full tracking-widest uppercase">Coming Soon</div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-[1.8rem] mb-2.5 block">{card.icon}</div>
                <h4 className="text-base font-bold text-text mb-2">{card.title}</h4>
                <p className="text-[0.85rem] text-text3 leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-5 flex-wrap p-6 px-8 bg-indigo-500/6 border border-indigo-500/20 rounded-2xl"
        >
          {perks.map((perk, i) => (
            <div key={i} className="flex items-center gap-5">
              <div className="flex items-center gap-2 font-semibold text-[0.9rem] text-text">
                <span>{perk.icon}</span> {perk.label}
              </div>
              {i < perks.length - 1 && <div className="hidden sm:block text-white/15 text-[1.2rem]">|</div>}
            </div>
          ))}
        </motion.div>

        <div className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] rounded-xl p-14 text-center relative overflow-hidden mt-10">
          <div className="absolute -top-20 -right-20 w-70 h-70 bg-white/6 rounded-full"></div>
          <h3 className="font-display text-[34px] font-extrabold text-white mb-3 relative z-1">🔔 Be the First to Know!</h3>
          <p className="text-white/85 text-base mb-7 max-w-[520px] mx-auto relative z-1">
            Register your interest now and get notified as soon as Hackathon 2026 details drop!
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-dim px-9 py-3.5 rounded-md font-bold text-[15px] border-none transition-all cursor-pointer relative z-1 hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
          >
            Register Interest →
          </button>
        </div>
      </div>
    </section>
  );
}
