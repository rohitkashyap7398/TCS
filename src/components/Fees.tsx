import { motion } from 'motion/react';

export default function Fees() {
  const feeCards = [
    {
      title: "Summer Training",
      price: "3,000",
      duration: "45 Days Program",
      icon: "☀️",
      gradient: "linear-gradient(135deg,#f97316,#ef4444)",
      list: [
        "Recorded Video Lectures",
        "Live Interactive Classes",
        "Doubt Clearing Sessions",
        "Training Certificate",
        "Project Report",
        "PDF Notes (Hindi + English)"
      ]
    },
    {
      title: "Winter Training",
      price: "3,000",
      duration: "45 Days Program",
      icon: "❄️",
      gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)",
      list: [
        "Recorded Video Lectures",
        "Live Interactive Classes",
        "Doubt Clearing Sessions",
        "Training Certificate",
        "Project Report",
        "PDF Notes (Hindi + English)"
      ]
    },
    {
      title: "Apprenticeship",
      price: "5,000",
      duration: "6 Months Program",
      icon: "🎓",
      popular: true,
      gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
      list: [
        "Recorded Video Lectures",
        "Live Interactive Classes",
        "Doubt Clearing Sessions",
        "Training Certificate",
        "Project Report",
        "PDF Notes (Hindi + English)",
        "Placement Assistance",
        "Lifetime Technical Support"
      ]
    },
    {
      title: "Internship Training",
      price: "FREE",
      duration: "2 Months Program",
      icon: "🏢",
      isFree: true,
      gradient: "linear-gradient(135deg,#10b981,#059669)",
      list: [
        "Virtual Training Provided",
        "Unpaid Internship",
        "Training Certificate",
        "Experience Letter",
        "Great for Beginners"
      ]
    }
  ];

  return (
    <section id="fees" className="py-20 bg-linear-to-b from-[#090e1c] to-[#0d1120]">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            💰 Pricing
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Fee <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Structure</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Affordable, transparent pricing with no hidden charges. Invest in your future today.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 items-start">
          {feeCards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`bg-white/2 border border-border-custom rounded-[18px] overflow-hidden transition-all duration-300 relative group hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(0,0,0,0.35)] hover:border-border-o ${card.popular ? 'border-orange/40 scale-105 hover:scale-105' : ''}`}
            >
              {card.popular && (
                <div className="absolute top-3 right-3 bg-orange text-white text-[0.65rem] font-bold px-2.5 py-0.5 rounded-full z-2">
                  ⭐ Most Popular
                </div>
              )}
              <div className="p-6 text-center relative" style={{ background: card.gradient }}>
                <div className="text-[2.2rem] mb-2 block">{card.icon}</div>
                <div className="text-base font-bold text-white mb-2.5">{card.title}</div>
                <div className="text-[2rem] font-extrabold text-white font-display">
                  {card.isFree ? 'FREE' : `₹${card.price}`}
                  {!card.isFree && <span className="text-[0.75rem] font-normal opacity-80 ml-1">/only</span>}
                </div>
              </div>
              <div className="p-5">
                <div className="text-[0.8rem] text-orange font-semibold mb-3.5 pb-3 border-b border-border-custom">⏱ {card.duration}</div>
                <ul className="flex flex-col gap-1.5 mb-5">
                  {card.list.map((item, j) => (
                    <li key={j} className="text-[0.78rem] text-text3">✅ {item}</li>
                  ))}
                </ul>
                <a 
                  href="#contact" 
                  className="block text-center py-2.5 bg-orange/10 border border-border-o rounded-lg text-orange text-[0.85rem] font-bold no-underline transition-all hover:bg-orange hover:text-white"
                >
                  {card.isFree ? 'Apply Now →' : 'Register Now →'}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-white/2 border border-border-custom rounded-2xl overflow-hidden">
          <div className="p-4.5 px-6 text-base font-bold text-text border-b border-border-custom">📊 Quick Comparison</div>
          <div className="w-full overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] p-3 px-6 bg-orange/8 text-[0.8rem] font-bold text-orange uppercase tracking-widest">
                <div>Training Program</div>
                <div>Duration</div>
                <div>Fees</div>
                <div></div>
              </div>
              {[
                { name: "☀️ Summer Training", dur: "45 Days", price: "₹ 3,000 /-" },
                { name: "❄️ Winter Training", dur: "45 Days", price: "₹ 3,000 /-" },
                { name: "🎓 Apprenticeship", dur: "6 Months", price: "₹ 5,000 /-", highlight: true },
                { name: "🏢 Internship Training", dur: "2 Months", price: "FREE", free: true }
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[2fr_1fr_1fr_1fr] p-3.5 px-6 border-t border-border-custom items-center transition-colors hover:bg-white/2 ${row.highlight ? 'bg-orange/4' : ''}`}>
                  <div className="text-[0.88rem] text-text font-medium">{row.name}</div>
                  <div className="text-[0.82rem] text-text3">{row.dur}</div>
                  <div className={`text-[0.95rem] font-bold ${row.free ? 'text-[#10b981]' : 'text-orange'}`}>{row.price}</div>
                  <div className="text-right">
                    <a href="#contact" className="inline-block px-3.5 py-1.5 bg-orange/10 border border-border-o rounded-md text-orange text-[0.75rem] font-bold no-underline transition-all hover:bg-orange hover:text-white">
                      {row.free ? 'Apply' : 'Register'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] rounded-xl p-14 text-center relative overflow-hidden mt-10">
          <div className="absolute -top-20 -right-20 w-70 h-70 bg-white/6 rounded-full"></div>
          <h3 className="font-display text-[34px] font-extrabold text-white mb-3 relative z-1">" Join The Code Spark Today to Make Your Future Bright "</h3>
          <p className="text-white/85 text-base mb-7 max-w-[520px] mx-auto relative z-1">
            Experienced Team & Skilled Trainers — Lucknow's Most Trusted IT Training Institute
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-dim px-9 py-3.5 rounded-md font-bold text-[15px] border-none transition-all cursor-pointer relative z-1 hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
          >
            Enroll Now ✨
          </button>
        </div>
      </div>
    </section>
  );
}
