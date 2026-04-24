import React from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { Github } from './Icons';

const projects = [
  {
    title: "React Spring Expense Tracker",
    description: "Full-stack expense tracker to monitor income and expenses with detailed transaction history and real-time financial insights to help users manage finances effectively.",
    techStack: ["React.js", "Java Spring Boot", "MySQL"],
    github: "https://github.com/harini07104",
    image: "/images/project_expense.png",
  },
  {
    title: "Smart PG Finder & Management",
    description: "Web-based PG recommendation system helping students find safe accommodations based on budget, gender, location, transport access, flood risk and nearby services.",
    techStack: ["HTML", "CSS", "JavaScript", "MySQL"],
    github: "https://github.com/harini07104",
    image: "/images/project_pg.png",
  },
  {
    title: "Brain Tumor Detection Web App",
    description: "CNN model using TensorFlow for MRI-based brain tumor classification with a full-stack Flask web app for real-time image upload, AI inference, and report generation.",
    techStack: ["Python", "TensorFlow", "OpenCV", "Flask", "JavaScript"],
    github: "https://github.com/harini07104",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80",
  },
  {
    title: "Farmer to Market Supply Chain",
    description: "Secure web application for agricultural transactions using Firebase Realtime Database with cryptographic encryption to ensure data integrity and prevent tampering.",
    techStack: ["JavaScript", "Firebase", "HTML/CSS", "Cryptography"],
    github: "https://github.com/harini07104",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none"></div>
      <div className="orb-3 absolute bottom-0 right-1/4 w-72 h-72 bg-violet-300/8 dark:bg-violet-500/8 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><Layers size={22} /></div>
          <h2 className="section-title">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card group flex flex-col h-full"
            >
              {/* Project image */}
              <div className="relative h-48 overflow-hidden bg-neutral-200 dark:bg-neutral-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/20 transition-colors duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-neutral-800 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 p-2 text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors shrink-0"
                  >
                    <Github size={18} />
                  </a>
                </div>

                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-700/50">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
