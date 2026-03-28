import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white/2 backdrop-blur-sm">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Journey</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative pl-12"
                >
                  <div className="absolute left-3.5 top-0 w-3 h-3 bg-primary rounded-full ring-4 ring-primary/20" />
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3">
                      <Calendar size={14} /> {item.period}
                    </div>
                    <h4 className="text-lg font-bold mb-1">{item.degree}</h4>
                    <p className="text-white/60 text-sm mb-4 font-medium">{item.institution}</p>
                    <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 inline-block text-sm font-bold text-secondary">
                      {item.score}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-accent/10 rounded-xl text-accent">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>

            <div className="space-y-6">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 rounded-2xl border-l-4 border-l-accent"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold">{cert.title}</h4>
                    <span className="text-xs font-bold text-accent px-2 py-1 bg-accent/10 rounded uppercase">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm mb-1">{cert.issuer}</p>
                  <p className="text-white/40 text-xs italic">{cert.details}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
