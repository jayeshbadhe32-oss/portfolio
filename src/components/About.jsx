import { motion } from 'framer-motion';
import { BookOpen, MapPin, GraduationCap, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="neon-text">Me</span></h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full neon-glow" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full" />
            <h3 className="text-2xl font-bold mb-6 text-white">Who I am</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              I am a motivated second-year B.Tech student with a strong interest in software development and emerging technologies. I am deeply passionate about problem-solving and continuous learning.
            </p>
            <p className="text-slate-300 leading-relaxed">
              My focus is on full-stack development and building scalable, user-friendly applications. I enjoy exploring new tools and frameworks to turn creative ideas into functional digital experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-purple-500 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">B.Tech in Computer Engineering</h4>
                  <p className="text-slate-400 mb-2">SES’s R. C. Patel Institute of Technology</p>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                    <span className="flex items-center gap-1"><Award size={16} className="text-blue-400"/> CGPA: 8.0</span>
                    <span className="flex items-center gap-1"><MapPin size={16} className="text-blue-400"/> Shirpur, Maharashtra</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-blue-500 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Continuous Learner</h4>
                  <p className="text-slate-400">
                    Always expanding my knowledge base, currently focusing on modern web frameworks and AI integration (Computer Vision).
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
