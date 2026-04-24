import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const highlights = [
    "Developed a brain tumor prediction website using machine learning.",
    "Hands-on experience in data preprocessing and model training with real medical data.",
    "Successfully deployed a full-stack Flask web app for real-time MRI analysis and report generation.",
  ];

  return (
    <section id="experience" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/50 relative overflow-hidden">
      <div className="orb-2 absolute top-1/2 left-0 w-80 h-80 bg-accent-300/6 dark:bg-accent-500/6 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><Award size={22} /></div>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="relative max-w-4xl">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 h-full w-px bg-neutral-200 dark:bg-neutral-700"></div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-16"
          >
            {/* Timeline dot */}
            <div className="absolute left-[15px] top-6 w-5 h-5 rounded-full bg-accent-500 border-4 border-white dark:border-neutral-900 shadow-md shadow-accent-500/30 z-10"></div>

            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="card p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-800 dark:text-white">Data Science Intern</h3>
                  <h4 className="text-base font-semibold text-accent-600 dark:text-accent-400 mt-1">Virtual Tech Services</h4>
                </div>
                <span className="flex items-center gap-2 px-4 py-2 bg-accent-50 dark:bg-accent-900/20 border border-accent-100 dark:border-accent-800/50 text-accent-700 dark:text-accent-300 rounded-full text-sm font-medium whitespace-nowrap">
                  <Calendar size={14} />
                  Dec 2024
                </span>
              </div>

              <ul className="space-y-3">
                {highlights.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 text-neutral-600 dark:text-neutral-300"
                  >
                    <CheckCircle2 size={17} className="text-accent-500 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
