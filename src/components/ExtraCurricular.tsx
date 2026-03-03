import { motion } from 'motion/react';

export default function ExtraCurricular() {
  const activities = [
    { icon: "📄", title: "Resume Building", desc: "Create an ATS-friendly resume that gets you shortlisted" },
    { icon: "💼", title: "LinkedIn Profile", desc: "Build a strong professional LinkedIn presence" },
    { icon: "🎤", title: "Mock Interview", desc: "Face real interview simulations with expert feedback" },
    { icon: "💪", title: "Confidence Building", desc: "Personality development & communication skills" },
    { icon: "🐙", title: "Git & GitHub", desc: "Version control and collaboration on real projects" },
    { icon: "🌐", title: "Live Server & Hosting", desc: "Deploy your project live on the internet" },
    { icon: "🏗️", title: "Project Work", desc: "Build real-world portfolio projects from scratch" },
    { icon: "📈", title: "Skill Improvement", desc: "Continuous practice sessions & code reviews" },
    { icon: "🕐", title: "2–3 Hour Classes", desc: "Daily focused sessions for maximum learning output" }
  ];

  return (
    <section id="extracurricular" className="py-20 bg-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-[ellipse_at_50%_0%] from-orange/6 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            🎯 Beyond Coding
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Extra <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Curricular Activities</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            We go beyond just coding — we prepare you for the real world with career-building skills
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {activities.map((act, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/2 border border-border-custom rounded-2xl p-7 px-6 text-center transition-all duration-300 relative overflow-hidden group hover:border-border-o hover:bg-orange/4 hover:-translate-y-1.5"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-orange to-[#6366f1] scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100"></div>
              <div className="text-[2.2rem] mb-3.5 block">{act.icon}</div>
              <h4 className="text-[0.95rem] font-bold text-text mb-2">{act.title}</h4>
              <p className="text-[0.78rem] text-text3 leading-relaxed">{act.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
