import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface CounterProps {
  target: number;
  label: string;
  suffix?: string;
}

function Counter({ target, label, suffix = '+' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-white px-4 py-2 border-l border-white/20 first:border-l-0 text-center">
      <span className="font-display text-5xl lg:text-6xl font-extrabold leading-none block">
        {count}{suffix}
      </span>
      <div className="text-[13px] opacity-85 mt-1.5 font-medium">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="bg-linear-to-br from-orange-dim via-orange to-[#E67300] py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2740%27 height=%2740%27 viewBox=%270 0 40 40%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Ccircle cx=%2720%27 cy=%2720%27 r=%271%27 fill=%27white%27 fill-opacity=%270.07%27/%3E%3C/svg%3E')]"></div>
      <div className="max-w-[900px] mx-auto px-8 relative z-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          <Counter target={500} label="Students Trained" />
          <Counter target={50} label="Projects Delivered" />
          <Counter target={95} label="Placement Rate" suffix="%" />
          <Counter target={2} label="Years Experience" />
        </div>
      </div>
    </section>
  );
}
