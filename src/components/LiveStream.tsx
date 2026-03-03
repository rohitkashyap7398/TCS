import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function LiveStream() {
  const [currentVideo, setCurrentVideo] = useState({
    src: "Python.mp4",
    title: "Python Full Stack – Introduction & Setup",
    tag: "🐍 Python Full Stack",
    desc: "Learn the basics of Python, environment setup, and your first program in this beginner-friendly session.",
    duration: "Class Recording"
  });

  const videoRef = useRef<HTMLVideoElement>(null);

  const videos = [
    {
      src: "Python.mp4",
      title: "Python Full Stack – Introduction & Setup",
      tag: "🐍 Python Full Stack",
      desc: "Learn the basics of Python, environment setup, and your first program in this beginner-friendly session.",
      duration: "Class Recording",
      icon: "🐍",
      meta: "Lecture 1 • Recording"
    },
    {
      src: "Python.mp4",
      title: "Python Full Stack – Variables, Data Types & Operators",
      tag: "🐍 Python Full Stack",
      desc: "Deep dive into Python variables, all data types, and operators with live coding examples.",
      duration: "Lecture 2",
      icon: "📦",
      meta: "Lecture 2 • Recording"
    },
    {
      src: "Marn.mp4",
      title: "MERN Stack – React Fundamentals & JSX",
      tag: "⚛️ MERN Stack",
      desc: "Introduction to React, understanding JSX, components, and rendering in a modern web app.",
      duration: "Lecture 1",
      icon: "⚛️",
      meta: "Lecture 1 • Recording"
    },
    {
      src: "Java.mp4",
      title: "Java Full Stack – Spring Boot REST API",
      tag: "☕ Java Full Stack",
      desc: "Build a complete REST API using Spring Boot with CRUD operations and Postman testing.",
      duration: "Lecture 3",
      icon: "☕",
      meta: "Lecture 3 • Recording"
    },
    {
      src: "Java.mp4",
      title: "Flutter – Navigation, Routing & State",
      tag: "📱 Flutter Dev",
      desc: "Learn Flutter navigation patterns, routing between screens and state management basics.",
      duration: "Lecture 2",
      icon: "📱",
      meta: "Lecture 2 • Recording"
    }
  ];

  const handlePlayVideo = (vid: any) => {
    setCurrentVideo(vid);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = vid.src;
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  };

  const schedule = [
    { day: "MON", time: "6:00 PM – 8:00 PM", title: "Python – Functions & OOP", tag: "🐍 Python Full Stack", today: true },
    { day: "TUE", time: "6:00 PM – 8:00 PM", title: "React – Hooks & State Management", tag: "⚛️ MERN Stack" },
    { day: "WED", time: "5:00 PM – 7:00 PM", title: "Java – Spring Boot REST API", tag: "☕ Java Full Stack" },
    { day: "THU", time: "6:00 PM – 8:00 PM", title: "Flutter – Navigation & State", tag: "📱 Flutter Dev" },
    { day: "FRI", time: "6:00 PM – 9:00 PM", title: "Full Stack Project – Live Build", tag: "🚀 Full Stack" },
    { day: "SAT", time: "10:00 AM – 1:00 PM", title: "Data Science – ML Model Training", tag: "🤖 Data Science" },
  ];

  return (
    <section id="livestream" className="bg-bg py-20 relative">
      <div className="absolute inset-0 bg-radial-[ellipse_at_20%_50%] from-orange/5 to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 bg-radial-[ellipse_at_80%_20%] from-indigo-500/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            🔴 Live & Recorded Classes
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Watch Our <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Video Classes</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Watch our recorded lectures and join live sessions directly from our website. Enroll to get full access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-7 mt-10">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="w-full aspect-video bg-[#070d1a] rounded-2xl border border-orange/25 overflow-hidden relative">
              <video 
                ref={videoRef}
                controls 
                controlsList="nodownload" 
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full object-contain block"
                src={currentVideo.src}
              >
                Your browser does not support the video tag.
              </video>
              <div className="hidden absolute top-3.5 left-3.5 z-10 bg-red-600/90 text-white text-[0.72rem] font-bold tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-ls-pulse"></span> LIVE NOW
              </div>
            </div>
            <div className="mt-4 p-4.5 lg:p-5 bg-white/2 border border-border-custom rounded-xl">
              <div className="flex items-center justify-between mb-2.5 flex-wrap gap-2">
                <span className="text-[0.75rem] font-bold text-orange bg-orange/10 px-2.5 py-1 rounded-full">{currentVideo.tag}</span>
                <span className="text-[0.75rem] text-text3">{currentVideo.duration}</span>
              </div>
              <h3 className="text-[1.05rem] font-bold text-text mb-2 leading-tight">{currentVideo.title}</h3>
              <p className="text-[0.82rem] text-text3 leading-relaxed">{currentVideo.desc}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/2 border border-border-custom rounded-2xl p-5 sticky top-24"
          >
            <div className="text-[0.88rem] font-bold text-text mb-4 pb-3 border-b border-border-custom">📚 Class Recordings</div>
            <div className="flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-border-o">
              {videos.map((vid, i) => (
                <div 
                  key={i} 
                  onClick={() => handlePlayVideo(vid)}
                  className={`flex gap-3 items-center p-2.5 rounded-xl border transition-all duration-200 cursor-pointer hover:border-border-o hover:bg-orange/4 hover:translate-x-1 ${currentVideo.title === vid.title ? 'border-orange bg-orange/8' : 'border-border-custom'}`}
                >
                  <div className="w-14 h-10.5 rounded-lg bg-orange/12 border border-orange/20 shrink-0 flex items-center justify-center relative text-xl overflow-hidden">
                    <span className="text-[1.4rem]">{vid.icon}</span>
                    <div className={`absolute bottom-0.5 right-1 text-[0.55rem] px-1 py-0.5 rounded-sm ${currentVideo.title === vid.title ? 'bg-orange text-white' : 'bg-black/70 text-white'}`}>
                      <Play size={8} fill="currentColor" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.62rem] font-bold text-orange mb-0.5 uppercase tracking-wider">{vid.tag.split(' ')[1]}</div>
                    <div className={`text-[0.8rem] font-semibold leading-tight mb-1 truncate ${currentVideo.title === vid.title ? 'text-orange' : 'text-text'}`}>{vid.title}</div>
                    <div className="text-[0.68rem] text-text3">{vid.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-14 p-10 bg-white/1 border border-border-custom rounded-3xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-3.5 py-1.5 rounded font-bold text-[11px] tracking-[1.5px] uppercase mb-4 font-mono">
              🔴 Live Classes
            </div>
            <h3 className="text-center text-[1.4rem] font-bold mb-3">Join Our <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Live Sessions</span></h3>
            <p className="text-center text-text3 mb-8">Enroll in a course and get the live class link directly via WhatsApp/Email</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {schedule.map((item, i) => (
              <div 
                key={i} 
                className={`p-3.5 px-4.5 rounded-xl border transition-all duration-200 hover:border-border-o bg-white/2 ${item.today ? 'border-red-500/40 bg-red-500/5' : 'border-border-custom'}`}
              >
                <div className={`text-[0.65rem] font-bold tracking-wider mb-1 ${item.today ? 'text-red-500' : 'text-orange'}`}>{item.day}</div>
                <div className="text-[0.78rem] text-text3 mb-1.5">{item.time}</div>
                <div className="text-[0.85rem] font-semibold text-text mb-1.5">{item.title}</div>
                <div className="text-[0.7rem] bg-orange/12 text-orange px-2 py-0.5 rounded-full inline-block">{item.tag}</div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-7">
            <a href="#contact" className="inline-flex items-center gap-2 bg-orange text-white px-8 py-3.5 rounded-md font-semibold text-[15px] shadow-[0_6px_24px_rgba(255,92,26,0.3)] transition-all hover:bg-orange-light hover:-translate-y-0.5">
              📝 Register to Join Live Classes →
            </a>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="text-center text-[1.5rem] font-bold mb-10">How to Access <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Class Videos?</span></h3>
          <div className="flex flex-wrap justify-center items-start gap-4 lg:gap-0">
            {[
              { num: "01", icon: "📝", title: "Register", desc: "Enroll in your desired course using the registration form on this website" },
              { num: "02", icon: "📧", title: "Get Access", desc: "Receive your class access link and schedule via email/WhatsApp after enrollment" },
              { num: "03", icon: "▶️", title: "Watch Videos", desc: "Watch recorded lectures anytime on our website — no download needed" },
              { num: "04", icon: "🔴", title: "Join Live", desc: "Attend live sessions and interact with the instructor in real time" }
            ].map((step, i) => (
              <div key={i} className="flex items-center group">
                <div className="text-center p-7 px-6 bg-white/2 border border-border-custom rounded-2xl flex-1 min-w-[160px] max-w-[220px] transition-all duration-300 hover:border-border-o hover:-translate-y-1">
                  <div className="text-[0.7rem] font-bold text-orange tracking-widest mb-2.5 font-mono">{step.num}</div>
                  <div className="text-[2.2rem] mb-3">{step.icon}</div>
                  <h4 className="text-base font-bold text-text mb-2">{step.title}</h4>
                  <p className="text-[0.8rem] text-text3 leading-relaxed">{step.desc}</p>
                </div>
                {i < 3 && <div className="hidden lg:block text-2xl text-orange opacity-50 mx-1 shrink-0">→</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
