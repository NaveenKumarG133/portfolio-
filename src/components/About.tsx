import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../constants';

const About = () => {
  return (
    <section id="about" className="py-24 container mx-auto px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden glass p-2 border border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center text-8xl font-bold text-white/10">
                NK
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">Who I Am</h3>
            <p className="text-white/70 leading-relaxed mb-6 text-lg">
              {PROFILE.summary}
            </p>
            <p className="text-white/60 leading-relaxed italic border-l-2 border-primary/40 pl-4">
              "Building the future, one line of code at a time."
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass p-4 rounded-xl border border-white/5">
                <p className="text-sm text-white/40 mb-1">Status</p>
                <p className="font-semibold">CS Engineering Student</p>
              </div>
              <div className="glass p-4 rounded-xl border border-white/5">
                <p className="text-sm text-white/40 mb-1">Focus</p>
                <p className="font-semibold">Full Stack Web Dev</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
