import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/projects';
import { Github, Linkedin } from 'lucide-react';

const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.github,
    icon: <Github className="w-5 h-5" />,
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedin,
    icon: <Linkedin className="w-5 h-5" />,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="text-xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white">&lt;</span>
            <span className="text-primary-400">Santiago</span>
            <span className="text-white"> /&gt;</span>
          </motion.a>

          {/* Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="text-dark-400 hover:text-primary-400 transition-colors p-2"
                aria-label={link.name}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-800 text-center">
          <p className="text-dark-500 text-sm">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Todos los derechos reservados.
          </p>
          <p className="text-dark-600 text-xs mt-2">
            Diseñado y desarrollado con React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;