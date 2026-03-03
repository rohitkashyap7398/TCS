import { motion } from 'motion/react';

export default function Programs() {
  const programs = [
    {
      title: "Summer Training",
      desc: "Intensive summer program with hands-on projects and industry exposure",
      duration: "6–8 Weeks",
      enrolled: "200+ Enrolled",
      gif: "https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif",
      gradient: "linear-gradient(135deg,#f97316,#ef4444)"
    },
    {
      title: "Winter Training",
      desc: "Comprehensive winter program focusing on the latest technologies",
      duration: "6–8 Weeks",
      enrolled: "150+ Enrolled",
      gif: "https://media.giphy.com/media/L1R1tvI9svkIWwpVYr/giphy.gif",
      gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)"
    },
    {
      title: "Apprenticeship Program",
      desc: "Work-integrated learning with real company projects and mentors",
      duration: "6 Months",
      enrolled: "100+ Enrolled",
      gif: "https://media.giphy.com/media/3oKIPnAiaMCws8nOsE/giphy.gif",
      gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)"
    },
    {
      title: "Full Stack Development",
      desc: "Master MERN stack with deployment and DevOps practices",
      duration: "12 Weeks",
      enrolled: "180+ Enrolled",
      gif: "https://media.giphy.com/media/RbDKaczqWovIugyJmW/giphy.gif",
      gradient: "linear-gradient(135deg,#10b981,#059669)"
    },
    {
      title: "Data Science Bootcamp",
      desc: "Python, ML, AI and data analytics with real-world datasets",
      duration: "10 Weeks",
      enrolled: "122+ Enrolled",
      gif: "https://media.giphy.com/media/3oKIPEqDGUULpEU0aQ/giphy.gif",
      gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)"
    },
    {
      title: "Mobile App Development",
      desc: "Build Android & iOS apps with React Native and Flutter",
      duration: "8 Weeks",
      enrolled: "90+ Enrolled",
      gif: "https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif",
      gradient: "linear-gradient(135deg,#ec4899,#f43f5e)"
    },
    {
      title: "DevOps Engineering",
      desc: "CI/CD, Docker, Kubernetes, AWS and cloud deployment",
      duration: "8 Weeks",
      enrolled: "80+ Enrolled",
      gif: "https://media.giphy.com/media/kH6CqYiquZawmU1HI6/giphy.gif",
      gradient: "linear-gradient(135deg,#f59e0b,#f97316)"
    },
    {
      title: "UI/UX Design",
      desc: "Design thinking, Figma, prototyping and user research techniques",
      duration: "6 Weeks",
      enrolled: "70+ Enrolled",
      gif: "https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif",
      gradient: "linear-gradient(135deg,#14b8a6,#06b6d4)"
    },
    {
      title: "Cybersecurity Training",
      desc: "Ethical hacking, network security and penetration testing",
      duration: "10 Weeks",
      enrolled: "60+ Enrolled",
      gif: "https://media.giphy.com/media/077i6AULCXc0FKTj9s/giphy.gif",
      gradient: "linear-gradient(135deg,#ef4444,#f97316)"
    }
  ];

  return (
    <section id="programs" className="bg-bg1 py-24">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Programs
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Our <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Training Programs</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Diverse industry-focused programs designed to accelerate your career
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((prog, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              viewport={{ once: true }}
              className="bg-bg2 border border-border-custom rounded-xl overflow-hidden transition-all duration-350 hover:-translate-y-1.5 hover:border-border-o hover:shadow-[0_24px_56px_rgba(0,0,0,0.4)] group cursor-default relative"
            >
              <div className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity animate-shimmer"></div>
              <div className="h-40 overflow-hidden relative">
                <img src={prog.gif} alt={prog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 opacity-50 transition-opacity duration-350 group-hover:opacity-30" style={{ background: prog.gradient }}></div>
                <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-md text-white px-2.5 py-0.5 rounded font-bold text-[11px] font-mono">
                  {prog.duration}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/88 to-transparent text-white text-[0.95rem] font-bold py-5 px-3.5 translate-y-full transition-transform duration-350 text-center drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] group-hover:translate-y-0">
                  {prog.title}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[17px] font-extrabold mb-2 transition-colors group-hover:text-orange">{prog.title}</h3>
                <p className="text-text3 text-[13px] leading-relaxed mb-3.5">{prog.desc}</p>
                <div className="flex gap-1.5 flex-wrap mb-3.5">
                  <span className="bg-orange/8 border border-border-o text-orange text-[10.5px] font-bold px-2 py-0.5 rounded font-mono">{prog.duration}</span>
                  <span className="bg-orange/8 border border-border-o text-orange text-[10.5px] font-bold px-2 py-0.5 rounded font-mono">{prog.enrolled}</span>
                </div>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full bg-orange text-white border-none py-2.5 rounded-md font-bold text-[13.5px] transition-all hover:bg-orange-light"
                >
                  Register Now →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] rounded-xl p-14 text-center relative overflow-hidden mt-14">
          <div className="absolute -top-20 -right-20 w-70 h-70 bg-white/6 rounded-full"></div>
          <h3 className="font-display text-[34px] font-extrabold text-white mb-3 relative z-1">Can't Find What You're Looking For?</h3>
          <p className="text-white/85 text-base mb-7 max-w-[520px] mx-auto relative z-1">
            We offer customized training programs tailored to your specific needs. Contact us to discuss your requirements.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-dim px-9 py-3.5 rounded-md font-bold text-[15px] border-none transition-all cursor-pointer relative z-1 hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
          >
            Contact Us →
          </button>
        </div>
      </div>
    </section>
  );
}
