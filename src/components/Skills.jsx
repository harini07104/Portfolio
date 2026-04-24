import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Code2, Database, Cpu } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 size={22} />,
      skills: ["Java", "Python", "JavaScript", "HTML", "CSS", "SQL"],
      color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
    },
    {
      title: "Data Tools & Databases",
      icon: <Database size={22} />,
      skills: ["MySQL", "Firebase", "Power BI", "Excel", "Tableau"],
      color: "bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300"
    },
    {
      title: "Frameworks & Technologies",
      icon: <Cpu size={22} />,
      skills: ["React.js", "Spring Boot", "Flask", "TensorFlow", "OpenCV", "Git/GitHub"],
      color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300"
    }
  ];

  return (
    <section id="skills" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/50 relative overflow-hidden">
      <div className="orb-1 absolute top-0 left-1/3 w-80 h-80 bg-accent-300/8 dark:bg-accent-500/8 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><Settings size={22} /></div>
          <h2 className="section-title">Technical Skills</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="card p-7 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${category.color} transition-transform group-hover:scale-110`}>
                {category.icon}
              </div>
              <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-5">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                    className="skill-badge px-3 py-1.5 bg-neutral-100 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 cursor-default transition-all duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
