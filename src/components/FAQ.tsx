import { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What are the prerequisites for joining a training program?",
      a: "Most of our programs are designed for beginners to intermediate learners. Basic computer knowledge is sufficient. For advanced courses like Full Stack Development or Data Science, some programming fundamentals are recommended but not mandatory."
    },
    {
      q: "Do you provide placement assistance after course completion?",
      a: "Yes! We offer comprehensive placement assistance including resume building, mock interviews, soft skills training, and direct connections with our 100+ hiring partners. Our placement team works closely with students until they secure their desired position."
    },
    {
      q: "What is the duration and timing of the training programs?",
      a: "Program durations vary from 6 weeks to 6 months. We offer flexible timings including weekday batches (9 AM–5 PM), weekend batches (Saturday–Sunday), and evening batches (6 PM–9 PM)."
    },
    {
      q: "Are the training programs online or offline?",
      a: "We provide both online and offline training options. Our offline classes are conducted at our Gomti Nagar, Lucknow center. Online classes are conducted via live interactive sessions with recorded lectures available for revision."
    },
    {
      q: "Will I receive a certificate after completing the course?",
      a: "Yes, upon successful completion you'll receive an industry-recognized certificate from The Code Spark, plus additional certifications from our technology partners for specific courses."
    },
    {
      q: "What is the fee structure and payment options?",
      a: "Our fee structure varies by program. We offer flexible payment options including one-time payment with discounts, EMI options, and installment plans. Early bird and group discounts are also available."
    },
    {
      q: "Do you provide hands-on project experience?",
      a: "Absolutely! Every program includes multiple hands-on projects, live industry projects, and a capstone project. Students work on real-world applications and build portfolios that employers value."
    },
    {
      q: "What is the batch size and student-teacher ratio?",
      a: "We maintain small batch sizes of 15–20 students to ensure personalized attention. Each batch has a dedicated instructor and teaching assistants, maintaining an optimal student-teacher ratio for effective learning."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-bg py-24">
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="text-center mb-18">
          <div className="inline-flex items-center gap-2 bg-orange/10 border border-border-o text-orange px-4 py-1.5 rounded font-bold text-[11.5px] tracking-[1.5px] uppercase mb-5 font-mono">
            Got Questions?
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,56px)] font-extrabold leading-tight mb-4">
            Frequently Asked <span className="bg-linear-to-br from-orange to-gold bg-clip-text text-transparent">Questions</span>
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto mb-4.5 rounded-sm"></div>
          <p className="text-[16.5px] text-text3 max-w-[560px] mx-auto leading-relaxed">
            Find answers to common questions about our training programs, certifications, and more
          </p>
        </div>

        <div className="max-w-[760px] mx-auto flex flex-col gap-2.5">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`bg-bg1 border rounded-lg overflow-hidden transition-colors duration-250 ${openIndex === i ? 'border-orange/25' : 'border-border-custom'}`}
            >
              <button 
                onClick={() => toggleFaq(i)}
                className="w-full p-4.5 px-5.5 bg-transparent border-none flex items-center gap-3.5 text-left transition-colors hover:bg-orange/4"
              >
                <div className={`w-8.5 h-8.5 rounded-lg shrink-0 flex items-center justify-center text-sm transition-all duration-250 ${openIndex === i ? 'bg-orange text-white scale-105' : 'bg-orange/8 text-orange'}`}>
                  <HelpCircle size={16} />
                </div>
                <span className={`font-semibold text-[15px] flex-1 transition-colors duration-250 ${openIndex === i ? 'text-orange' : 'text-text2'}`}>{faq.q}</span>
                <ChevronDown size={18} className={`text-text3 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-orange' : ''}`} />
              </button>
              <div 
                className="overflow-hidden transition-all duration-350 ease-in-out"
                style={{ maxHeight: openIndex === i ? '500px' : '0' }}
              >
                <div className="p-0 px-5.5 pb-4.5 ml-12 text-text3 text-[14.5px] leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] rounded-xl p-14 text-center relative overflow-hidden mt-14">
          <div className="absolute -top-20 -right-20 w-70 h-70 bg-white/6 rounded-full"></div>
          <h3 className="font-display text-[34px] font-extrabold text-white mb-3 relative z-1">Still Have Questions?</h3>
          <p className="text-white/85 text-base mb-7 max-w-[520px] mx-auto relative z-1">
            Our team is here to help! Get in touch and we'll answer all your queries.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-orange-dim px-9 py-3.5 rounded-md font-bold text-[15px] border-none transition-all cursor-pointer relative z-1 hover:scale-105 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
          >
            Contact Us Now 👋
          </button>
        </div>
      </div>
    </section>
  );
}
