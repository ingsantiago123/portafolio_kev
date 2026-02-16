import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projects, categoryLabels } from '../data/projects';
import {
  Monitor, Palette, Settings, FileEdit, RefreshCw,
  ExternalLink, Github,
} from 'lucide-react';

const categories = ['all', ...Object.keys(categoryLabels)] as const;

const ProjectCard: React.FC<{
  project: (typeof projects)[0];
  index: number;
}> = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
      className="group relative bg-dark-900/60 border border-dark-800 rounded-2xl overflow-hidden hover:border-primary-500/40 transition-all duration-500"
    >
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image / placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-primary-600/10 group-hover:from-primary-500/10 group-hover:to-primary-600/20 transition-all duration-500" />
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        <div className={`flex items-center justify-center ${project.image ? 'hidden' : ''}`}>
          {(() => {
            const iconClass = 'w-14 h-14 text-primary-500/30 group-hover:text-primary-500/50 transition-colors duration-500';
            switch (project.category) {
              case 'fullstack': return <Monitor className={iconClass} />;
              case 'frontend': return <Palette className={iconClass} />;
              case 'backend': return <Settings className={iconClass} />;
              case 'wordpress': return <FileEdit className={iconClass} />;
              default: return <RefreshCw className={iconClass} />;
            }
          })()}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-mono text-primary-400 bg-primary-500/10 px-2.5 py-1 rounded-full">
            {categoryLabels[project.category]}
          </span>
        </div>

        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-dark-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-dark-300 bg-dark-800 px-2.5 py-1 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.link && (
            <a
              href={project.link}
              className="text-sm text-primary-400 hover:text-primary-300 font-medium flex items-center gap-1 transition-colors"
            >
              Ver proyecto
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              className="text-sm text-dark-400 hover:text-dark-200 font-medium flex items-center gap-1 transition-colors"
            >
              Código
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-dark-900">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-transparent to-dark-950 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary-400 font-mono text-sm tracking-widest">PORTAFOLIO</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">
            Proyectos Destacados
          </h2>
          <div className="w-20 h-1 bg-primary-500 rounded mx-auto mb-8" />
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Una selección de los proyectos en los que he trabajado, abarcando
            desde aplicaciones Full Stack hasta automatizaciones y soluciones WordPress.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-800 text-dark-400 hover:text-dark-200 hover:bg-dark-700'
              }`}
            >
              {cat === 'all' ? 'Todos' : categoryLabels[cat]}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;