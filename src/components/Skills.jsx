import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "JavaScript"],
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Frontend",
      skills: ["React", "HTML", "CSS", "Tailwind CSS"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express"],
      color: "from-green-400 to-emerald-600"
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "Vite"],
      color: "from-orange-400 to-red-500"
    },
    {
      title: "Other",
      skills: ["MongoDB", "sql"],
      color: "from-indigo-500 to-purple-600"
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Decision Making"],
      color: "from-yellow-400 to-orange-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="neon-text">Skills</span></h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full neon-glow" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl hover:neon-border transition-all duration-300 group"
            >
              <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-4 py-2 bg-slate-800/50 rounded-lg text-slate-300 text-sm border border-slate-700/50 group-hover:border-purple-500/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
