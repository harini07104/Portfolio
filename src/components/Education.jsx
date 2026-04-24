import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

const educationData = [
  {
    degree: "B.Tech — Information Technology",
    institution: "Velammal Engineering College",
    duration: "2022 – 2026",
    score: "CGPA: 8.41",
    type: "University",
    icon: "🎓"
  },
  {
    degree: "Higher Secondary (HSC)",
    institution: "Velankanni Matric. Hr. Sec. School",
    duration: "Graduated May 2022",
    score: "87.33%",
    type: "Higher Secondary",
    icon: "📖"
  },
  {
    degree: "Secondary (SSLC)",
    institution: "Velankanni Matric. Hr. Sec. School",
    duration: "Graduated May 2020",
    score: "81.20%",
    type: "Secondary",
    icon: "📝"
  }
];

const certs = [
  { name: "Google AI Essentials", org: "Coursera", date: "Jan 2025" },
  { name: "Data Science Tools", org: "IBM", date: "Apr 2024" },
  { name: "Oracle Cloud Infrastructure", org: "Oracle University", date: "Jan 2025" },
  { name: "Computer Organization & Architecture", org: "Udemy", date: "Nov 2023" },
];

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none"></div>
      <div className="orb-1 absolute bottom-0 right-0 w-72 h-72 bg-accent-300/8 dark:bg-accent-500/8 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><GraduationCap size={22} /></div>
          <h2 className="section-title">Education</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="card p-7 group text-center"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{edu.icon}</div>
              <p className="text-xs font-semibold text-accent-500 dark:text-accent-400 uppercase tracking-wider mb-2">{edu.type}</p>
              <h3 className="font-bold text-neutral-800 dark:text-white text-base mb-1 leading-snug">{edu.degree}</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">{edu.institution}</p>
              <div className="flex justify-between items-center pt-4 border-t border-neutral-100 dark:border-neutral-700/50">
                <span className="text-xs text-neutral-400">{edu.duration}</span>
                <span className="text-xs font-bold px-3 py-1 bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-300 rounded-full border border-accent-100 dark:border-accent-800/50">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="section-icon"><Award size={22} /></div>
          <h2 className="section-title text-2xl md:text-3xl">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 6 }}
              className="card p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">🏆</div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-neutral-800 dark:text-white text-sm truncate">{cert.name}</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{cert.org} · {cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
