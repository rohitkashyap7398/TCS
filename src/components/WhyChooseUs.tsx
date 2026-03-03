import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const reasons = [
    {
      num: "01",
      icon: "🚀",
      title: "Career Acceleration",
      desc: "Fast-track your career with our industry-aligned curriculum. Our students land jobs 3× faster than traditional learners."
    },
    {
      num: "02",
      icon: "❤️",
      title: "Personalized Mentorship",
      desc: "Get dedicated one-on-one guidance from industry veterans. We care about your success and provide continuous support."
    },
    {
      num: "03",
      icon: "⚡",
      title: "Hands-On Learning",
      desc: "Learn by doing with real-world projects and live coding sessions. Build a portfolio that impresses recruiters."
    }
  ];

  return (
    <section id="why" className="bg-bg2 py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-[circle_at_2px_2px] from-orange/5 to-transparent bg-[length:40px_40px] pointer-events-none"></div>
      
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Our Edge
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Why <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Choose Us?</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            We don't just teach code — we transform careers. Here's what makes us different.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div 
              key={i}
              initial={{ x: i === 0 ? -50 : i === 2 ? 50 : 0, y: i === 1 ? 40 : 0, opacity: 0 }}
              whileInView={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-bg1 border border-border-custom p-10 px-8 rounded-xl relative overflow-hidden transition-all duration-350 hover:border-border-o hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)] group"
            >
              <div className="absolute top-6 right-6 font-display text-[56px] font-extrabold text-orange/6 leading-none">
                {reason.num}
              </div>
              <div className="w-16 h-16 bg-orange/10 border border-border-o rounded-xl flex items-center justify-center text-[28px] mb-5 transition-all duration-300 group-hover:bg-orange/20 group-hover:scale-110">
                {reason.icon}
              </div>
              <h3 className="font-display text-xl font-extrabold mb-3">{reason.title}</h3>
              <p className="text-text3 leading-relaxed text-[14.5px]">{reason.desc}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-orange transition-all duration-450 group-hover:w-full"></div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] rounded-xl p-14 text-center relative overflow-hidden mt-14"
        >
          <div className="absolute -top-20 -right-20 w-70 h-70 bg-white/6 rounded-full"></div>
          <h3 className="font-display text-[34px] font-extrabold text-white mb-3 relative z-1">Ready to Start Your Journey?</h3>
          <p className="text-white/85 text-base mb-7 max-w-[520px] mx-auto relative z-1">
            Join hundreds of successful students who transformed their careers with us. Your dream job is just one step away.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-dim px-9 py-3.5 rounded-md font-bold text-[15px] border-none transition-all cursor-pointer relative z-1 hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
          >
            Enroll Now ✨
          </button>
        </motion.div>
      </div>
    </section>
  );
}
