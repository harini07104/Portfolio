import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, Phone, Mail } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'CGPA', value: '8.41' },
    { label: 'Projects', value: '4+' },
    { label: 'Internship', value: '1' },
    { label: 'Certifications', value: '4' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none"></div>
      <div className="orb-2 absolute -top-20 right-0 w-72 h-72 bg-accent-300/8 dark:bg-accent-500/8 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><User size={22} /></div>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              I'm a Final Year B.Tech Information Technology student at Velammal Engineering College, Chennai, with hands-on experience in academic projects and a strong foundation in full-stack development.
            </p>
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
              My passion lies in <span className="font-semibold text-accent-600 dark:text-accent-400">Data Science & Analytics</span> — transforming raw datasets into meaningful insights that drive decisions. I'm focused on problem-solving, continuously learning, and building solutions with real-world impact.
            </p>

            <div className="flex items-start gap-3 p-4 bg-accent-50 dark:bg-accent-900/20 border border-accent-100 dark:border-accent-800/50 rounded-xl">
              <Target size={20} className="text-accent-600 dark:text-accent-400 mt-0.5 shrink-0" />
              <p className="text-sm text-accent-700 dark:text-accent-300 font-medium">
                Career goal: Break into Data Science / Analytics and leverage ML to solve impactful, real-world problems.
              </p>
            </div>

            <div className="flex gap-4 pt-2">
              <a href="mailto:harinisriraja@gmail.com" className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                <Mail size={15} /> harinisriraja@gmail.com
              </a>
              <a href="tel:9360651637" className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                <Phone size={15} /> 9360651637
              </a>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="card p-7 text-center group"
              >
                <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-accent-500 to-violet-500 mb-2 group-hover:scale-110 inline-block transition-transform">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
