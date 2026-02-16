import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { professionalProjects, education } from '../data/projects';
import {
  GraduationCap,
  ChevronDown,
  X,
  Zap,
  TrendingUp,
} from 'lucide-react';

interface TimelineGroup {
  year: string;
  company: string;
  location: string;
  projects: (typeof professionalProjects)[0][];
}

interface ExpandedProject {
  id: string;
  title: string;
  company: string;
  period: string;
  fullDescription: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  color: string;
}

// Agrupar proyectos por año y empresa
const groupProjectsByYearAndCompany = (): TimelineGroup[] => {
  return [
    {
      year: '2024-2025',
      company: 'Fundación Alberto Merani',
      location: 'Bogotá, Colombia',
      projects: professionalProjects.filter(
        (p) => p.company === 'Fundación Alberto Merani'
      ),
    },
    {
      year: '2023-2024',
      company: 'Campbell Group',
      location: 'Bogotá, Colombia',
      projects: professionalProjects.filter((p) => p.company === 'Campbell Group'),
    },
  ];
};

const ProjectCard: React.FC<{
  project: (typeof professionalProjects)[0];
  onExpand: (proj: ExpandedProject) => void;
  index: number;
}> = ({ project, onExpand, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="ml-12 md:ml-0"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full text-left transition-all duration-300 group relative`}
      >
        {/* Connecting line */}
        <div
          className={`absolute -left-8 top-5 w-8 h-0.5 bg-gradient-to-r ${project.color} opacity-60`}
        />

        <div
          className={`bg-dark-900/50 border-l-4 rounded-r-xl p-5 hover:bg-dark-900/80 transition-all duration-300 backdrop-blur ${
            isExpanded ? `border-l-8 bg-dark-800/60` : 'border-l-2'
          }`}
          style={{
            borderLeftColor: project.color.includes('blue')
              ? '#3b82f6'
              : project.color.includes('green')
              ? '#10b981'
              : project.color.includes('amber')
              ? '#f59e0b'
              : project.color.includes('indigo')
              ? '#6366f1'
              : '#a855f7',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-grow">
              <h4 className="text-white font-bold text-sm md:text-base group-hover:text-primary-400 transition-colors">
                {project.title}
              </h4>
              <p className="text-dark-400 text-xs mt-1">{project.period}</p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-1 rounded text-xs font-mono font-bold text-white ${
                  project.type === 'fullstack'
                    ? 'bg-blue-600'
                    : project.type === 'automation'
                    ? 'bg-green-600'
                    : project.type === 'wordpress'
                    ? 'bg-amber-600'
                    : 'bg-purple-600'
                }`}
              >
                {project.type === 'fullstack'
                  ? 'Full Stack'
                  : project.type === 'automation'
                  ? 'IA/Auto'
                  : project.type === 'wordpress'
                  ? 'WP'
                  : 'Backend'}
              </span>

              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-primary-400"
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </div>
          </div>

          {/* Short description */}
          <p className="text-dark-400 text-xs mt-2 line-clamp-2">
            {project.shortDescription}
          </p>
        </div>
      </button>

      {/* Expandable details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-2 ml-0 md:ml-6 space-y-3 overflow-hidden"
          >
            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 pl-5">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`bg-gradient-to-r ${project.color} bg-opacity-10 border border-opacity-30 rounded-lg p-2 text-center`}
                  style={{
                    borderColor: project.color.includes('blue')
                      ? '#3b82f6'
                      : project.color.includes('green')
                      ? '#10b981'
                      : project.color.includes('amber')
                      ? '#f59e0b'
                      : project.color.includes('indigo')
                      ? '#6366f1'
                      : '#a855f7',
                  }}
                >
                  <div className="text-xs md:text-sm font-bold text-primary-300">
                    {metric.value}
                  </div>
                  <div className="text-xs text-dark-400 mt-0.5">{metric.label}</div>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="pl-5">
              <p className="text-dark-400 text-xs uppercase font-mono mb-2">Tech</p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-dark-800 text-dark-300 px-2 py-1 rounded border border-dark-700 hover:border-primary-500/50 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* View More Button */}
            <div className="pl-5 pt-2">
              <button
                onClick={() =>
                  onExpand({
                    id: project.id,
                    title: project.title,
                    company: project.company,
                    period: project.period,
                    fullDescription: project.fullDescription,
                    metrics: project.metrics,
                    technologies: project.technologies,
                    color: project.color,
                  })
                }
                className={`text-xs font-medium py-1.5 px-3 rounded flex items-center gap-1.5 hover:bg-dark-800 transition-colors text-primary-400`}
              >
                <Zap className="w-3.5 h-3.5" />
                Ver descripción completa
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Experience: React.FC = () => {
  const [expandedProject, setExpandedProject] = useState<ExpandedProject | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timelineGroups = groupProjectsByYearAndCompany();

  return (
    <section id="experience" className="relative py-24 md:py-32 bg-dark-900">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-transparent to-dark-950 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-widest">
            TIMELINE
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">
            Mi Trayectoria Profesional
          </h2>
          <div className="w-20 h-1 bg-primary-500 rounded mx-auto mb-8" />
          <p className="text-dark-400 max-w-2xl mx-auto">
            Evolución profesional con proyectos destacados, desde plataformas
            complejas hasta automatización con IA. Cada hito representa impacto real.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 via-primary-400 to-transparent opacity-40" />

          {/* Timeline groups */}
          <div className="space-y-16">
            {timelineGroups.map((group, groupIdx) => (
              <motion.div
                key={group.year}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: groupIdx * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute left-0 md:left-6 -translate-x-2 md:-translate-x-3 top-1 w-7 h-7 md:w-10 md:h-10 rounded-full bg-dark-950 border-4 border-primary-500 flex items-center justify-center z-10">
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-primary-400" />
                </div>

                {/* Group header */}
                <div className="ml-12 md:ml-0 md:pl-24 mb-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: groupIdx * 0.2 + 0.1 }}
                    className="bg-gradient-to-r from-primary-600/10 to-primary-500/5 border border-primary-500/20 rounded-xl p-5 backdrop-blur"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-grow">
                        <h3 className="text-lg md:text-xl font-bold text-white">
                          {group.year}
                        </h3>
                        <p className="text-primary-400 font-semibold text-sm mt-1">
                          {group.company}
                        </p>
                        <p className="text-dark-400 text-xs mt-1 flex items-center gap-1.5">
                          <span>📍</span>
                          {group.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1.5 bg-primary-500/20 text-primary-300 rounded-full text-xs font-mono font-bold border border-primary-500/40">
                          {group.projects.length} proyectos
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Projects list */}
                <div className="space-y-2">
                  {group.projects.map((project, projIdx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onExpand={setExpandedProject}
                      index={projIdx}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Educación */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <span className="text-primary-400 font-mono text-sm tracking-widest">FORMACIÓN</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">Educación</h2>
            <div className="w-20 h-1 bg-primary-500 rounded mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative bg-dark-900/70 border border-dark-800 rounded-2xl p-6 hover:border-primary-500/30 transition-all group"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="text-3xl mb-4">
                  <GraduationCap className="w-8 h-8 text-primary-400" />
                </div>
                <h3 className="text-white font-bold text-base mb-1">{edu.degree}</h3>
                <p className="text-primary-400 text-sm font-medium mb-3">{edu.institution}</p>
                <span
                  className={`inline-block text-xs font-mono px-3 py-1 rounded-full ${
                    edu.status === 'Graduado'
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}
                >
                  {edu.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal para detalles */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setExpandedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-dark-900 border border-dark-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setExpandedProject(null)}
                className="absolute top-4 right-4 p-2 hover:bg-dark-800 rounded-lg transition-colors z-10"
              >
                <X className="w-5 h-5 text-dark-400 hover:text-white" />
              </button>

              {/* Content */}
              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                        {expandedProject.title}
                      </h2>
                      <p className="text-primary-400 font-medium">{expandedProject.company}</p>
                    </div>
                  </div>
                  <p className="text-dark-400 text-sm">{expandedProject.period}</p>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-white font-semibold mb-3">Descripción</h3>
                  <p className="text-dark-300 text-sm leading-relaxed whitespace-pre-line">
                    {expandedProject.fullDescription}
                  </p>
                </div>

                {/* Metrics */}
                <div className="mb-8">
                  <h3 className="text-white font-semibold mb-3">Impacto & Métricas</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {expandedProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-dark-800/50 border border-primary-500/20 rounded-lg p-4 text-center"
                      >
                        <div className="text-xl md:text-2xl font-bold text-primary-400">
                          {metric.value}
                        </div>
                        <div className="text-xs text-dark-400 mt-1">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Tecnologías Utilizadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {expandedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-primary-500/10 text-primary-300 px-3 py-1.5 rounded-full text-sm border border-primary-500/30 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
