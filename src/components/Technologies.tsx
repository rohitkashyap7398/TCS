import { motion } from 'motion/react';

export default function Technologies() {
  const techRow1 = [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  ];

  const techRow2 = [
    { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
    { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
    { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg" },
    { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  ];

  const companiesRow1 = [
    { name: "Google", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
    { name: "Amazon", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazon/amazon-original.svg" },
    { name: "Microsoft", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoft/microsoft-original.svg" },
    { name: "Apple", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" },
    { name: "Wipro", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Meta", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" },
    { name: "Salesforce", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg" },
    { name: "Netflix", icon: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  ];

  const companiesRow2 = [
    { name: "TCS", icon: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" },
    { name: "Infosys", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1200px-Infosys_logo.svg.png" },
    { name: "Wipro", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/1200px-Wipro_Primary_Logo_Color_RGB.svg.png" },
    { name: "LinkedIn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" },
    { name: "HCL Tech", icon: "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg" },
    { name: "Accenture", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
    { name: "Paytm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg" },
    { name: "Slack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" },
  ];

  return (
    <section id="tech" className="bg-bg py-24 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-8 mb-14">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Tech Stack
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Technologies <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">We Teach</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Master the most in-demand technologies and frameworks used by top companies worldwide
          </p>
        </div>
      </div>

      <div className="mb-5 overflow-hidden">
        <div className="flex gap-4 w-max animate-ticker hover:[animation-play-state:paused]">
          {[...techRow1, ...techRow1].map((tech, i) => (
            <div key={i} className="shrink-0 w-[148px] h-[148px] bg-bg1 border border-border-custom rounded-xl flex flex-col items-center justify-center gap-2.5 transition-all duration-300 hover:border-border-o hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(255,92,26,0.1)] group">
              <img src={tech.icon} alt={tech.name} className="w-15 h-15 object-contain transition-transform duration-300 group-hover:scale-115" referrerPolicy="no-referrer" />
              <span className="text-text3 font-semibold text-[12px] font-mono">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20 overflow-hidden">
        <div className="flex gap-4 w-max animate-ticker [animation-direction:reverse] hover:[animation-play-state:paused]">
          {[...techRow2, ...techRow2].map((tech, i) => (
            <div key={i} className="shrink-0 w-[148px] h-[148px] bg-bg1 border border-border-custom rounded-xl flex flex-col items-center justify-center gap-2.5 transition-all duration-300 hover:border-border-o hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(255,92,26,0.1)] group">
              <img src={tech.icon} alt={tech.name} className="w-15 h-15 object-contain transition-transform duration-300 group-hover:scale-115" referrerPolicy="no-referrer" />
              <span className="text-text3 font-semibold text-[12px] font-mono">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div id="companies" className="pt-15 pb-5">
        <div className="max-w-[1300px] mx-auto px-8 mb-14">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
              🏢 Top Recruiters
            </div>
            <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
              Companies <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Hiring Our Students</span>
            </h2>
            <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
            <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
              Our students are placed in the world's leading tech companies
            </p>
          </div>
        </div>

        <div className="mb-5 overflow-hidden">
          <div className="flex gap-4 w-max animate-ticker hover:[animation-play-state:paused]">
            {[...companiesRow1, ...companiesRow1].map((comp, i) => (
              <div key={i} className="shrink-0 bg-bg2 border border-border-custom px-7 py-3.5 rounded-xl flex items-center gap-3 transition-all duration-300 hover:border-border-o hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(255,92,26,0.1)] group min-w-[150px]">
                <img src={comp.icon} alt={comp.name} className="w-9 h-9 object-contain brightness-0 invert opacity-80 transition-all duration-300 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100 group-hover:scale-115" referrerPolicy="no-referrer" />
                <span className="text-text2 font-bold text-[14px] whitespace-nowrap group-hover:text-orange">{comp.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex gap-4 w-max animate-ticker [animation-direction:reverse] hover:[animation-play-state:paused]">
            {[...companiesRow2, ...companiesRow2].map((comp, i) => (
              <div key={i} className="shrink-0 bg-bg2 border border-border-custom px-7 py-3.5 rounded-xl flex items-center gap-3 transition-all duration-300 hover:border-border-o hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(255,92,26,0.1)] group min-w-[150px]">
                <img src={comp.icon} alt={comp.name} className="w-9 h-9 object-contain brightness-0 invert opacity-80 transition-all duration-300 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100 group-hover:scale-115" referrerPolicy="no-referrer" />
                <span className="text-text2 font-bold text-[14px] whitespace-nowrap group-hover:text-orange">{comp.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
