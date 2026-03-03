import { motion } from 'motion/react';

export default function Syllabus() {
  const stacks = [
    {
      title: "MERN Stack",
      sub: "Web Development",
      icon: "⚛️",
      gradient: "linear-gradient(135deg,#3b82f6,#06b6d4)",
      list: [
        "Frontend: React.js, HTML5, CSS3, Tailwind CSS, Bootstrap",
        "Backend: Node.js, Express.js, RESTful API Architecture",
        "Database: MongoDB with Schema Design & Optimization"
      ]
    },
    {
      title: "Python Full Stack",
      sub: "Modern Backend Development",
      icon: "🐍",
      gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
      list: [
        "Python Programming: Basic to Advance",
        "Framework: Django for Enterprise-grade Backend",
        "Database: MySQL Integration"
      ]
    },
    {
      title: "PHP Development",
      sub: "Full Stack Ecosystem",
      icon: "🌐",
      gradient: "linear-gradient(135deg,#8b5cf6,#6366f1)",
      list: [
        "Core PHP Programming with MySQL Database",
        "Frameworks: Laravel, Composer, Symfony",
        "REST APIs & MVC Architecture"
      ]
    },
    {
      title: "Core Java",
      sub: "Full Stack Programming",
      icon: "☕",
      gradient: "linear-gradient(135deg,#ef4444,#f97316)",
      list: [
        "Core Java Programming",
        "Java Server Pages (JSP) — Basic & Advance",
        "Java Web API & Database: MySQL"
      ]
    },
    {
      title: "AI & Machine Learning",
      sub: "Data Science",
      icon: "🤖",
      gradient: "linear-gradient(135deg,#10b981,#059669)",
      list: [
        "Introduction to AI & Python Basics",
        "Data Science Frameworks & Environment Setup",
        "Pandas, NumPy, Matplotlib"
      ]
    },
    {
      title: "ASP.NET Core MVC",
      sub: "Microsoft Stack",
      icon: "🔷",
      gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
      list: [
        "C# Programming: Basic to Advance",
        "Entity Framework, ASP.NET Core MVC",
        "DOT NET Web API & Database: MS-SQL"
      ]
    },
    {
      title: "Android Development",
      sub: "Mobile Apps",
      icon: "📱",
      gradient: "linear-gradient(135deg,#14b8a6,#06b6d4)",
      list: [
        "Introduction to Android OS & UI/UX Development",
        "Core Java & XML, Firebase Integration",
        "Data Storage & Integrations"
      ]
    },
    {
      title: "Data Analytics",
      sub: "Business Intelligence",
      icon: "📊",
      gradient: "linear-gradient(135deg,#f97316,#fbbf24)",
      list: [
        "Introduction to Data Analytics",
        "Basic & Advance Excel",
        "SQL for Data Analytics, Data Processing & Cleaning"
      ]
    }
  ];

  return (
    <section id="syllabus" className="py-20 bg-linear-to-b from-[#0d1120] to-[#090e1c]">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            📘 Curriculum
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Detailed <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Training Stacks</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Industry-aligned curriculum designed by experts. Every course covers real-world tools and technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {stacks.map((stack, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/2 border border-border-custom rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-border-o hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] flex flex-col"
            >
              <div className="flex items-center gap-3 p-4.5 px-4" style={{ background: stack.gradient }}>
                <div className="text-[1.8rem] shrink-0">{stack.icon}</div>
                <div>
                  <div className="text-[0.95rem] font-bold text-white leading-tight">{stack.title}</div>
                  <div className="text-[0.7rem] text-white/70 mt-0.5">{stack.sub}</div>
                </div>
              </div>
              <ul className="p-4 flex flex-col gap-2 flex-1">
                {stack.list.map((item, j) => (
                  <li key={j} className="text-[0.78rem] text-text3 flex items-start gap-2 line-height-[1.4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange mt-1.5 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="#contact" 
                className="block mx-4 mb-4 py-2.5 text-center bg-orange/10 border border-border-o rounded-lg text-orange text-[0.8rem] font-bold no-underline transition-colors hover:bg-orange hover:text-white"
              >
                Enroll Now →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
