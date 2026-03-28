import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, Code } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative glass-card rounded-2xl overflow-hidden flex flex-col h-full"
          >
            {/* Project Image Placeholder / Icon Header */}
            <div className="h-48 bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-500">
              <Code size={48} className="text-white/20 group-hover:text-primary transition-colors duration-500" />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-white/60 mb-6 text-sm leading-relaxed flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/50"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Projects;
