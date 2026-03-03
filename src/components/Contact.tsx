import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Message sent! We'll contact you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="bg-bg1 py-24">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Get In Touch
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Let's Start Your <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Coding Journey</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Have questions? Reach out and our team will get back within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 mb-12">
          {[
            { icon: <Phone size={24} />, title: "Call Us", info: "+91 7398839769", sub: "Mon–Sat, 9AM–7PM", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.2)" },
            { icon: <Mail size={24} />, title: "Email Us", info: "thecodespark3464@gmail.com", sub: "Quick Response", bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.2)" },
            { icon: <MapPin size={24} />, title: "Visit Us", info: "Gomti Nagar, Lucknow", sub: "Uttar Pradesh, India", bg: "rgba(255,92,26,0.12)", border: "var(--color-border-o)" }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-bg2 border border-border-custom p-6 rounded-xl transition-all duration-350 hover:border-border-o hover:-translate-y-1"
            >
              <div className="w-13 h-13 rounded-xl flex items-center justify-center mb-3.5" style={{ background: card.bg, border: `1px solid ${card.border}` }}>
                <span className="text-orange">{card.icon}</span>
              </div>
              <h3 className="font-display text-base font-extrabold mb-1.5">{card.title}</h3>
              <div className="text-orange font-bold text-[14px] mb-1">{card.info}</div>
              <div className="text-text3 text-[12.5px] font-mono">{card.sub}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-bg2 border border-border-custom rounded-xl p-9"
          >
            <h3 className="font-display text-2xl font-extrabold mb-7">Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4.5">
                <label className="block text-[12px] font-bold text-text3 mb-1.5 uppercase tracking-wider font-mono">Full Name *</label>
                <input type="text" required placeholder="Enter your name" className="w-full p-3 px-4 bg-bg1 border-1.5 border-border-custom rounded-md text-text text-[14.5px] outline-none transition-all focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,92,26,0.12)]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4.5">
                <div>
                  <label className="block text-[12px] font-bold text-text3 mb-1.5 uppercase tracking-wider font-mono">Email *</label>
                  <input type="email" required placeholder="your@email.com" className="w-full p-3 px-4 bg-bg1 border-1.5 border-border-custom rounded-md text-text text-[14.5px] outline-none transition-all focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,92,26,0.12)]" />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-text3 mb-1.5 uppercase tracking-wider font-mono">Phone *</label>
                  <input type="tel" required placeholder="+91 7398839769" className="w-full p-3 px-4 bg-bg1 border-1.5 border-border-custom rounded-md text-text text-[14.5px] outline-none transition-all focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,92,26,0.12)]" />
                </div>
              </div>
              <div className="mb-4.5">
                <label className="block text-[12px] font-bold text-text3 mb-1.5 uppercase tracking-wider font-mono">Interested Course *</label>
                <select required className="w-full p-3 px-4 bg-bg1 border-1.5 border-border-custom rounded-md text-text text-[14.5px] outline-none transition-all focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,92,26,0.12)]">
                  <option value="">Select a course</option>
                  <option>Dot Net Core Full Stack</option>
                  <option>Java Full Stack</option>
                  <option>MERN Stack</option>
                  <option>PHP Laravel</option>
                  <option>Python Full Stack</option>
                  <option>Data Analytics</option>
                  <option>Android App Development</option>
                  <option>Flutter</option>
                </select>
              </div>
              <div className="mb-4.5">
                <label className="block text-[12px] font-bold text-text3 mb-1.5 uppercase tracking-wider font-mono">Message</label>
                <textarea placeholder="Tell us about your goals..." className="w-full p-3 px-4 bg-bg1 border-1.5 border-border-custom rounded-md text-text text-[14.5px] outline-none transition-all focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,92,26,0.12)] resize-none h-[110px]"></textarea>
              </div>
              <button type="submit" className="w-full bg-orange text-white border-none py-3.5 rounded-md font-bold text-[15px] flex items-center justify-center gap-2 transition-all shadow-[0_6px_20px_rgba(255,92,26,0.3)] hover:bg-orange-light hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,92,26,0.3)]">
                <Send size={18} /> Send Message
              </button>
            </form>
            <div className="border-t border-border-custom mt-6 pt-5">
              <h4 className="font-bold text-text3 mb-3 text-[12px] uppercase tracking-widest font-mono">Follow Us</h4>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.instagram.com/thecodespark_73?igsh=Y2psaDl3azd5aGlu" target="_blank" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Instagram size={18} /></a>
                <a href="https://www.youtube.com/@thecodespark" target="_blank" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Youtube size={18} /></a>
                <a href="https://www.facebook.com/thecodespark" target="_blank" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Facebook size={18} /></a>
                <a href="https://www.linkedin.com/company/thecodespark" target="_blank" className="w-9.5 h-9.5 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange hover:scale-110"><Linkedin size={18} /></a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="bg-bg2 border border-border-custom rounded-xl overflow-hidden h-[340px] group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.99973753945!2d80.77769894863283!3d26.848927800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sGomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin" 
                allowFullScreen={true} 
                loading="lazy"
                className="w-full h-full border-0 grayscale brightness-[0.65] transition-all duration-500 group-hover:grayscale-0 group-hover:brightness-100"
              ></iframe>
            </div>
            <div className="bg-linear-to-br from-orange-dim via-orange to-orange rounded-xl p-6.5 text-white">
              <h3 className="font-display text-[18px] font-extrabold mb-4">Why Contact Us?</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "⚡", text: "Quick Response within 24 hours" },
                  { icon: "🏆", text: "Free Career Counseling Session" },
                  { icon: "🎧", text: "Dedicated Support Team" },
                  { icon: "📈", text: "Personalized Course Guidance" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[13.5px] font-medium">
                    <div className="w-8.5 h-8.5 bg-white/18 rounded-lg flex items-center justify-center text-[15px] shrink-0">{item.icon}</div>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
