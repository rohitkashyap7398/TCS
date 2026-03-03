import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Akash Warade",
      role: "MERN Stack Student",
      text: "I am a student of MERN-15 batch and I am giving this review after spending 3 months here currently. The teachers are very supportive and explain every topic step by step.",
      rating: 4.0,
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
    },
    {
      name: "Pragati Nayak",
      role: "Junior Web Developer",
      text: "This school is not just a school but a full of memories. I am gathering here full of knowledge. The environment is very positive and encouraging.",
      rating: 4.5,
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
    },
    {
      name: "Mohd Siraj",
      role: "Python Developer",
      text: "I had a great experience here. The mentors are highly supportive and the curriculum is very industry-focused. Best place to learn coding in Lucknow.",
      rating: 5.0,
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
    },
    {
      name: "Parth Gupta",
      role: "Frontend Developer",
      text: "Learning at The Code Spark has been an amazing experience! The mentors explain everything clearly and the projects are very helpful.",
      rating: 4.0,
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-bg2 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Testimonials
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            What Our <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Students Say</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-10 -left-10 text-orange/10">
            <Quote size={120} fill="currentColor" />
          </div>
          
          <div className="relative z-10 min-h-[300px] flex items-center">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: activeIndex === i ? 1 : 0,
                  x: activeIndex === i ? 0 : 50,
                  display: activeIndex === i ? 'block' : 'none'
                }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="bg-bg1 border border-border-custom p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange/5 rounded-bl-full"></div>
                  
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="shrink-0">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-orange/30 p-1 bg-bg2">
                        <img src={t.img} alt={t.name} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex gap-1 mb-3 justify-center md:justify-start text-gold">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} size={16} fill={j < Math.floor(t.rating) ? "currentColor" : "none"} />
                        ))}
                        <span className="ml-2 text-text3 text-sm font-bold">{t.rating}.0</span>
                      </div>
                      <p className="text-lg md:text-xl text-text2 leading-relaxed italic mb-6">
                        "{t.text}"
                      </p>
                      <div>
                        <h4 className="font-display text-xl font-bold text-text">{t.name}</h4>
                        <p className="text-orange font-semibold text-sm font-mono">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === i ? 'bg-orange w-8' : 'bg-white/20 hover:bg-orange/50'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
