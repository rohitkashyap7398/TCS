import { motion } from 'motion/react';
import { Check, Linkedin, Twitter, Instagram, Mail } from 'lucide-react';

export default function About() {
  const features = [
    { icon: "🏆", title: "Industry Experts", desc: "Learn from professionals with 10+ years of experience in top tech companies" },
    { icon: "👥", title: "500+ Students", desc: "Successfully trained and placed in TCS, Infosys, Wipro and startups" },
    { icon: "💼", title: "Live Projects", desc: "Work on 2+ real-world projects during training to build your portfolio" },
    { icon: "🎯", title: "100% Placement", desc: "Dedicated placement cell with interview prep and resume building" },
    { icon: "📚", title: "Updated Curriculum", desc: "Course content aligned with latest industry trends and technologies" },
    { icon: "📈", title: "Career Growth", desc: "Continuous learning support and alumni network for career advancement" },
    { icon: "🕐", title: "Flexible Batches", desc: "Weekend and weekday batches available to suit your schedule" },
    { icon: "🛡️", title: "Certified Training", desc: "Get industry-recognized certificates upon successful completion" },
  ];

  return (
    <section id="about" className="bg-bg1 py-24">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            About Us
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            About <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">The Code Spark</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            A registered Private Limited Company in Lucknow, dedicated to transforming aspiring developers into industry-ready professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-18 items-center mb-18">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="relative group overflow-hidden rounded-xl border border-border-custom">
                <img className="w-full h-[440px] object-cover transition-transform duration-500 group-hover:scale-105" src="Team.jpg" alt="Team" />
                <div className="absolute inset-0 bg-linear-to-t from-orange/82 via-black/30 to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100 flex items-end p-5">
                  <span className="text-white text-lg font-bold drop-shadow-md translate-y-2 transition-transform duration-350 group-hover:translate-y-0">Our Team</span>
                </div>
              </div>
              <div className="absolute bottom-[-20px] right-[-20px] bg-orange p-5 lg:px-6.5 lg:py-5 rounded-xl text-center shadow-[0_12px_40px_rgba(255,92,26,0.3)]">
                <div className="font-display text-4xl font-extrabold text-white">2+</div>
                <div className="text-[12px] text-white/80 font-mono uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
            
            <div className="mt-6 relative rounded-2xl overflow-hidden border border-orange/25">
              <video className="w-full block max-h-[220px] object-cover" autoPlay muted loop playsInline>
                <source src="Team.mp4" type="video/mp4" />
              </video>
              <div className="absolute top-3 left-3.5 bg-red-600/85 text-white text-[0.72rem] font-bold px-3 py-1 rounded-full backdrop-blur-md tracking-wider">
                🔴 Live Teaching Style
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h3 className="font-display text-3xl font-extrabold mb-4.5">Why Choose The Code Spark?</h3>
            <p className="text-text3 text-[15.5px] leading-loose mb-4">
              We are not just another training institute — we are your career transformation partner. Our programs are meticulously designed by industry veterans with real-world experience.
            </p>
            <p className="text-text3 text-[15.5px] leading-loose mb-4">
              With state-of-the-art infrastructure and a proven track record of successful placements, we are Lucknow's most trusted name in IT training.
            </p>
            <ul className="flex flex-col gap-3.5 mt-7">
              {[
                "Industry-relevant curriculum updated quarterly based on market demands",
                "One-on-one mentorship sessions with industry experts & career counselors",
                "Modern labs with latest software and tools used in the industry",
                "Lifetime access to learning resources and alumni community support"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-text2 text-[14.5px]">
                  <span className="w-5 h-5 rounded bg-orange shrink-0 flex items-center justify-center mt-0.5 text-white text-[11px]">
                    <Check size={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CEO SECTION */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-18 bg-bg2 border border-border-custom rounded-2xl overflow-hidden relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-[380px_1fr] min-h-[440px]">
            <div className="relative bg-black overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-bg2/60 md:to-bg2 z-2 pointer-events-none"></div>
              <img 
                id="ceo-photo"
                src="Rohit Kashyap.png" 
                alt="Mr. Rohit Kashyap – CEO & Founder"
                className="w-full h-full object-cover object-top block grayscale-[20%] transition-all duration-400 group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-orange/90 text-white px-4.5 py-2 rounded-lg text-[12px] font-bold font-mono backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all">
                Founder & CEO
              </div>
            </div>
            <div className="p-12 lg:p-13 flex flex-col justify-center relative z-3">
              <div className="absolute -top-15 -right-15 w-50 h-50 bg-radial-[circle] from-orange/8 to-transparent rounded-full pointer-events-none"></div>
              <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-3.5 py-1.5 rounded font-bold text-[11px] tracking-[1.5px] uppercase mb-5 font-mono w-fit">
                ⚡ Meet Our Leader
              </div>
              <div className="font-display text-4xl font-extrabold leading-tight mb-1.5 bg-linear-to-br from-text to-text2 bg-clip-text text-transparent">
                Mr. Rohit Kashyap
              </div>
              <div className="text-[14px] text-orange font-semibold font-mono mb-6 tracking-wider">
                Founder & CEO — The Code Spark Pvt. Ltd.
              </div>
              <div className="relative p-5 px-6 bg-orange/5 border-l-3 border-orange rounded-r-lg mb-7">
                <div className="absolute -top-3 left-4 text-6xl text-orange opacity-40 font-serif leading-none">"</div>
                <p className="text-[15.5px] text-text2 leading-relaxed italic">
                  Our mission is simple — to bridge the gap between education and industry. Every student who walks through our doors deserves a real shot at a successful tech career, and we make sure they get it.
                </p>
              </div>
              <div className="flex gap-8 mb-7 pb-6 border-b border-border-custom">
                <div>
                  <div className="font-display text-[26px] font-extrabold text-orange">2+</div>
                  <div className="text-[12px] text-text3 font-mono mt-0.5">Years Leading</div>
                </div>
                <div>
                  <div className="font-display text-[26px] font-extrabold text-orange">500+</div>
                  <div className="text-[12px] text-text3 font-mono mt-0.5">Lives Transformed</div>
                </div>
                <div>
                  <div className="font-display text-[26px] font-extrabold text-orange">50+</div>
                  <div className="text-[12px] text-text3 font-mono mt-0.5">Industry Partners</div>
                </div>
              </div>
              <div className="flex gap-2.5 items-center">
                <span className="text-[12px] text-text3 font-mono font-semibold uppercase tracking-wider mr-1">Connect:</span>
                <a href="#" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Linkedin size={16} /></a>
                <a href="#" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Twitter size={16} /></a>
                <a href="https://www.instagram.com/thecodespark_73?igsh=Y2psaDl3azd5aGlu" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Instagram size={16} /></a>
                <a href="mailto:rohit@thecodespark.com" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Mail size={16} /></a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-bg2 border border-border-custom p-6 rounded-xl transition-all duration-350 hover:border-border-o hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] group"
            >
              <div className="text-[26px] w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center mb-3.5 border border-border-o transition-transform duration-300 group-hover:scale-110 group-hover:rotate-5">
                {feat.icon}
              </div>
              <h4 className="font-display text-[14px] font-bold mb-1.5">{feat.title}</h4>
              <p className="text-[12.5px] text-text3 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
