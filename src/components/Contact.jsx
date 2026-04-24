import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    // Web3Forms API Submission
    // You MUST put your access key below to make it work!
    const accessKey = "6ca827a4-b88f-40a1-bfba-586a6427bf0f"; 

    const data = {
      access_key: accessKey,
      name: formData.name,
      email: formData.email,
      message: `${formData.subject ? `Subject: ${formData.subject}\n\n` : ''}${formData.message}`,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (result.success) {
        setStatus("Success!");
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 4000);
      } else {
        setStatus("Error sending message.");
      }
    } catch (error) {
      setStatus("Error sending message.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-neutral-50 dark:bg-neutral-900/50 relative overflow-hidden">
      <div className="orb-1 absolute top-1/2 left-0 w-80 h-80 bg-accent-300/8 dark:bg-accent-500/8 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="orb-2 absolute top-1/4 right-0 w-80 h-80 bg-violet-300/8 dark:bg-violet-500/8 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="section-icon"><Mail size={22} /></div>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 max-w-5xl">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-neutral-800 dark:text-white mb-2">Let's Connect!</h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                I'm actively looking for opportunities in Data Science and Analytics. Feel free to reach out — I'll reply as soon as possible!
              </p>
            </div>

            <div className="space-y-3">
              {[
                { icon: <Mail size={18} />, label: "Email", value: "harinisriraja@gmail.com", href: "mailto:harinisriraja@gmail.com", color: "accent" },
                { icon: <Linkedin size={18} />, label: "LinkedIn", value: "harini-sri-314h34777", href: "https://www.linkedin.com/in/harini-sri-314h34777/", color: "blue" },
                { icon: <Github size={18} />, label: "GitHub", value: "harini07104", href: "https://github.com/harini07104", color: "neutral" },
              ].map(({ icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 hover:border-accent-200 dark:hover:border-accent-700 transition-all group hover:-translate-y-0.5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-accent-100 dark:group-hover:bg-accent-900/30 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-400 font-medium">{label}</p>
                    <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-200 truncate">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-3 card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    onChange={handleChange}
                    value={formData.name}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all text-neutral-800 dark:text-white placeholder-neutral-400 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    onChange={handleChange}
                    value={formData.email}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all text-neutral-800 dark:text-white placeholder-neutral-400 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Subject</label>
                <input
                  type="text"
                  name="subject"
                  onChange={handleChange}
                  value={formData.subject}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all text-neutral-800 dark:text-white placeholder-neutral-400 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  required
                  onChange={handleChange}
                  value={formData.message}
                  placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all text-neutral-800 dark:text-white placeholder-neutral-400 text-sm resize-none"
                ></textarea>
              </div>
              
              {status === 'Success!' && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-600 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400 rounded-xl text-sm flex items-center gap-2">
                  <CheckCircle2 size={16} /> Message sent successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'Sending...'}
                className="flex items-center gap-2 px-7 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all hover:-translate-y-0.5 shadow-sm disabled:opacity-70 disabled:hover:translate-y-0"
              >
                <Send size={16} /> {status === 'Sending...' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
