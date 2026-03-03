import { Instagram, Youtube, Facebook, Linkedin, MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg border-t border-border-custom pt-18 pb-8">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
          <div className="flex flex-col gap-3.5">
            <div className="font-display text-[22px] font-extrabold mb-3.5 flex items-center gap-2 text-text">
              <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center text-base">⚡</div>
              The Code<span className="text-orange"> Spark</span>
            </div>
            <p className="text-text3 text-[13.5px] leading-relaxed mb-5">
              Empowering future developers with industry-focused training and real-world project experience. Your success is our mission.
            </p>
            <div className="flex gap-2">
              {[
                { icon: <Instagram size={14} />, href: "https://www.instagram.com/thecodespark_73?igsh=Y2psaDl3azd5aGlu" },
                { icon: <Youtube size={14} />, href: "https://www.youtube.com/@thecodespark" },
                { icon: <Facebook size={14} />, href: "https://www.facebook.com/thecodespark" },
                { icon: <Linkedin size={14} />, href: "https://www.linkedin.com/company/thecodespark" }
              ].map((soc, i) => (
                <a key={i} href={soc.href} target="_blank" className="w-9 h-9 bg-bg1 border border-border-custom rounded-lg flex items-center justify-center text-text3 transition-all hover:bg-orange hover:text-white hover:border-orange">
                  {soc.icon}
                </a>
              ))}
            </div>
            <a href="https://share.google/Xnoq1WmTZOpDNN8Tv" target="_blank" className="inline-block mt-3.5 px-4.5 py-2 bg-[#4285F4]/12 border border-[#4285F4]/30 rounded-lg text-[#7ab3f7] text-[0.82rem] font-semibold no-underline transition-all hover:bg-[#4285F4]/22 hover:text-white hover:border-[#4285F4]">
              ⭐ View on Google
            </a>
          </div>

          <div>
            <h4 className="font-display text-[14px] font-bold text-text mb-4.5">Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {['Home', 'About Us', 'Courses', 'Syllabus', 'Fee Structure', 'Gallery', 'Contact'].map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-text3 text-[13.5px] transition-colors hover:text-orange flex items-center gap-1.5">
                    › {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[14px] font-bold text-text mb-4.5">Popular Courses</h4>
            <ul className="flex flex-col gap-2.5">
              {['Summer Training', 'Winter Training', 'Full Stack Dev', 'Data Science', 'Mobile App Dev'].map((link, i) => (
                <li key={i}>
                  <a href="#programs" className="text-text3 text-[13.5px] transition-colors hover:text-orange flex items-center gap-1.5">
                    › {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[14px] font-bold text-text mb-4.5">Contact Us</h4>
            <div className="flex items-start gap-2.5 text-text3 text-[13px] mb-3">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              <span>Gomti Nagar, Lucknow<br/>Uttar Pradesh, India</span>
            </div>
            <div className="flex items-start gap-2.5 text-text3 text-[13px] mb-3">
              <Phone size={14} className="mt-0.5 shrink-0" />
              <a href="tel:+91 7398839769" className="hover:text-orange">+91 73988 39769</a>
            </div>
            <div className="flex items-start gap-2.5 text-text3 text-[13px] mb-3">
              <Mail size={14} className="mt-0.5 shrink-0" />
              <a href="mailto:thecodespark3464@gmail.com" className="hover:text-orange">thecodespark3464@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border-custom py-8 text-center">
          <div className="text-text3 text-[11px] tracking-[1.5px] uppercase font-bold mb-5 font-mono">✨ Our Journey So Far</div>
          <div className="flex justify-center items-center gap-10 flex-wrap">
            {[
              { n: "500+", l: "Students Trained" },
              { n: "95%", l: "Placement Rate" },
              { n: "20+", l: "Courses Offered" },
              { n: "2+", l: "Years of Excellence" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-[28px] font-extrabold bg-linear-to-br from-orange to-[#ef4444] bg-clip-text text-transparent font-display">{stat.n}</span>
                <span className="text-[12px] text-text3 font-semibold uppercase tracking-wider font-mono">{stat.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border-custom pt-5 flex flex-wrap justify-between items-center gap-3">
          <p className="text-text3 text-[12.5px] font-mono">© 2024 TheCodeSpark Technologies  Pvt. Ltd. </p>
          <p className="text-text3 text-[12.5px] font-mono flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 animate-heart" fill="currentColor" /> in India
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-text3 text-[12.5px] font-mono hover:text-orange transition-colors">Privacy Policy</a>
            <a href="#" className="text-text3 text-[12.5px] font-mono hover:text-orange transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
