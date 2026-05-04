import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const StatCounter = ({ end, duration = 2, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const endNum = parseInt(end);
      const increment = endNum / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= endNum) {
          setCount(endNum);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsSection = () => {
  const stats = [
    { label: "Projects Delivered", value: "100", suffix: "+" },
    { label: "Global Clients", value: "50", suffix: "+" },
    { label: "Success Rate", value: "99", suffix: "%" },
    { label: "Support Ready", value: "24", suffix: "/7" },
  ];

  return (
    <section className="py-20 bg-nexov-soft-dark/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-6xl font-bold font-outfit mb-2">
                <StatCounter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-[0.3em] font-black">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
