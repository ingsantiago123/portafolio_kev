import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/projects';
import { ArrowDown, FolderKanban, Send, Linkedin } from 'lucide-react';
import { useRef, useCallback, useEffect } from 'react';

const FloatingShape: React.FC<{ className?: string; delay?: number; duration?: number }> = ({
  className = '',
  delay = 0,
  duration = 6,
}) => (
  <motion.div
    className={`absolute rounded-full opacity-10 ${className}`}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  />
);

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rafId = useRef<number>(0);

  const updateSpotlight = useCallback((x: number, y: number) => {
    if (!sectionRef.current) return;
    sectionRef.current.style.setProperty('--mx', `${x}px`);
    sectionRef.current.style.setProperty('--my', `${y}px`);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const rect = sectionRef.current!.getBoundingClientRect();
      updateSpotlight(e.clientX - rect.left, e.clientY - rect.top);
    });
  }, [updateSpotlight]);

  const handleMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafId.current);
    updateSpotlight(-300, -300);
  }, [updateSpotlight]);

  useEffect(() => {
    // Initialize off-screen
    updateSpotlight(-300, -300);
    return () => cancelAnimationFrame(rafId.current);
  }, [updateSpotlight]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-950"
      style={{ '--mx': '-300px', '--my': '-300px' } as React.CSSProperties}
    >
      {/* Background gradient (base) */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-950" />

      {/* Backend Image — revealed by spotlight circle */}
      <div
        className="absolute inset-0 z-[1] will-change-[clip-path]"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/backend.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          clipPath: `circle(120px at var(--mx) var(--my))`,
        }}
      />

      {/* Spotlight circle border */}
      <div
        className="absolute border-2 border-primary-400/40 rounded-full pointer-events-none z-[2]"
        style={{
          width: 240,
          height: 240,
          left: 'var(--mx)',
          top: 'var(--my)',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 60px rgba(96, 165, 250, 0.3), inset 0 0 60px rgba(96, 165, 250, 0.1)',
        }}
      />

      {/* Spotlight inner glow */}
      <div
        className="absolute bg-primary-400/20 rounded-full blur-2xl pointer-events-none z-[2]"
        style={{
          width: 160,
          height: 160,
          left: 'var(--mx)',
          top: 'var(--my)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating shapes */}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 md:pt-0">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Profile Photo (original) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
            className="relative flex-shrink-0 order-first lg:order-none"
          >
            <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary-500/30 shadow-2xl shadow-primary-500/20">
              <img
                src={personalInfo.profilePhoto}
                alt={personalInfo.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML =
                    '<div class="w-full h-full bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-5xl font-bold text-white">KS</div>';
                }}
              />
            </div>
            <motion.div
              className="absolute -bottom-2 -right-2 bg-primary-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              3+ años exp.
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.span
              className="inline-block text-primary-400 font-mono text-sm md:text-base mb-4 tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {'< Full-Stack Developer />'}
            </motion.span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
              Hola, soy{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Kevin Santiago
              </span>
            </h1>

            <p className="text-dark-400 font-mono text-xs md:text-sm mb-6 tracking-wide">
              {personalInfo.subtitle}
            </p>

            <motion.p
              className="text-dark-300 text-base md:text-lg max-w-2xl mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Desarrollo soluciones web completas — desde plataformas con{' '}
              <span className="text-primary-400 font-medium">Laravel</span> y{' '}
              <span className="text-primary-400 font-medium">React</span>, hasta
              automatizaciones con{' '}
              <span className="text-primary-400 font-medium">n8n + OpenAI</span>, plugins de{' '}
              <span className="text-primary-400 font-medium">WordPress/Moodle</span> e
              integraciones con{' '}
              <span className="text-primary-400 font-medium">Google Workspace APIs</span>.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <a
                href="#projects"
                className="bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3.5 rounded-lg transition-all hover:shadow-lg hover:shadow-primary-500/25 inline-flex items-center gap-2"
              >
                <FolderKanban className="w-4 h-4" />
                Ver Proyectos
              </a>
              <a
                href="#contact"
                className="border border-dark-600 hover:border-primary-500 text-dark-200 hover:text-primary-400 font-semibold px-8 py-3.5 rounded-lg transition-all inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Contactar
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-dark-600 hover:border-primary-500 text-dark-200 hover:text-primary-400 font-semibold px-8 py-3.5 rounded-lg transition-all inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;