import { motion } from 'framer-motion';
import { ExternalLink, GitBranch } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "AgroKart",
      category: "E-commerce Platform",
      description: "An agriculture shopping website built with the MERN stack. Features comprehensive admin inventory and order management systems.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/jayeshbadhe32-oss/Agricom.git",
      link: "#",
      color: "from-green-500/20 to-emerald-900/20",
      border: "hover:border-green-500/50"
    },
    {
      title: "Airbnb Clone",
      category: "Full-Stack Web App",
      description: "A complete booking platform with user authentication, property listing management, and a seamless booking system.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      github: "#",
      link: "#",
      color: "from-red-500/20 to-rose-900/20",
      border: "hover:border-red-500/50"
    },
    {
      title: "Crowd Monitoring System",
      category: "AI / Computer Vision",
      description: "An AI-powered real-time crowd counting system providing entry/exit tracking and proactive overcrowding alerts.",
      tech: ["Python Flask", "OpenCV", "YOLO", "HTML/CSS/JS"],
      github: "https://github.com/jayeshbadhe32-oss/Crowdmonit.git",
      link: "#",
      color: "from-blue-500/20 to-indigo-900/20",
      border: "hover:border-blue-500/50"
    },
    {
      title: "Akatsuki Draft",
      category: "Frontend Application",
      description: "A highly interactive frontend application focused on exceptional UI/UX design and optimal performance.",
      tech: ["React", "Vite", "Tailwind CSS"],
      github: "#",
      link: "#",
      color: "from-purple-500/20 to-fuchsia-900/20",
      border: "hover:border-purple-500/50"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="neon-text">Projects</span></h2>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full neon-glow" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass-card rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-800 ${project.border}`}
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 w-full bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center`}>
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.github !== "#" && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-purple-600 hover:text-white transition-colors">
                      <GitBranch size={20} />
                    </a>
                  )}
                  <a href={project.link} className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
                <h3 className="text-2xl font-bold text-white/50 group-hover:scale-110 transition-transform duration-500">{project.title}</h3>
              </div>
              
              <div className="p-6">
                <span className="text-purple-400 text-sm font-medium mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                      {tech}
                    </span>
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
