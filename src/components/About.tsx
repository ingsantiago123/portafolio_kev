import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills, skillCategoryLabels, personalInfo } from '../data/projects';
import {
  Atom, Braces, Paintbrush, LayoutGrid, Globe, FileType,
  Code, Layers, Plug, Database, Zap, Building,
  Workflow, Bot, Webhook, BarChart3, ScrollText, Container,
  GitBranch, Terminal, CircleDot,
  FileEdit, GraduationCap, ShoppingCart, Plug2,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Atom, Braces, Paintbrush, LayoutGrid, Globe, FileType,
  Code, Layers, Plug, Database, Zap, Building,
  Workflow, Bot, Webhook, BarChart3, ScrollText, Container,
  GitBranch, Terminal, CircleDot,
  FileEdit, GraduationCap, ShoppingCart, Plug2,
};

const SkillBar: React.FC<{ name: string; icon: string; level: number; index: number }> = ({
  name,
  icon,
  level,
  index,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const IconComponent = iconMap[icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-dark-200 text-sm font-medium flex items-center gap-2">
          {IconComponent && <IconComponent className="w-4 h-4 text-primary-400" />}
          {name}
        </span>
        <span className="text-dark-400 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay: index * 0.05 + 0.3, duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
};

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const groupedSkills = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="about" className="relative py-24 md:py-32 bg-dark-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-widest">SOBRE MÍ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">
            Desarrollador Full-Stack
          </h2>
          <div className="w-20 h-1 bg-primary-500 rounded mx-auto mb-8" />
          <p className="text-dark-300 text-lg max-w-3xl mx-auto leading-relaxed">
            {personalInfo.summary}
          </p>
          <p className="text-dark-400 text-base max-w-3xl mx-auto mt-4 leading-relaxed">
            En el área de <span className="text-primary-400">automatización e IA</span>,
            trabajo con <span className="text-primary-400">n8n</span> para construir flujos
            completos que integran <span className="text-primary-400">OpenAI API</span>{' '}
            (procesamiento de texto, embeddings, clasificación automática), webhooks,
            validaciones avanzadas y trazabilidad de operaciones. También integro
            <span className="text-primary-400"> Google Workspace APIs</span> (Drive, Gmail,
            Sheets) y <span className="text-primary-400">Apps Script</span> para
            automatizar procesos corporativos de punta a punta.
          </p>
          <p className="text-dark-400 text-base max-w-3xl mx-auto mt-4 leading-relaxed">
            En <span className="text-primary-400">WordPress y Moodle</span> trabajo tanto
            a nivel técnico como de diseño: desarrollo plugins personalizados en PHP nativo,
            administro plataformas LMS, configuro roles/permisos e implemento integraciones
            avanzadas con WooCommerce y APIs externas.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                {skillCategoryLabels[category]}
              </h3>
              <div className="space-y-4">
                {categorySkills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    level={skill.level}
                    index={i}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {[
            { number: '5+', label: 'Años de experiencia' },
            { number: '50+', label: 'Proyectos completados' },
            { number: '30+', label: 'Clientes satisfechos' },
            { number: '10+', label: 'Tecnologías dominadas' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center p-6 rounded-xl bg-dark-900/50 border border-dark-800"
            >
              <span className="text-3xl md:text-4xl font-bold text-primary-400 block">
                {stat.number}
              </span>
              <span className="text-dark-400 text-sm mt-2 block">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;