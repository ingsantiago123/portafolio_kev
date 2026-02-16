import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo } from '../data/projects';
import { Mail, MapPin, Clock, AlertCircle } from 'lucide-react';

// Formspree configurado
const FORMSPREE_ID = 'mnjbvdbv';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (FORMSPREE_ID === 'YOUR_FORM_ID') {
      setStatus('error');
      return;
    }

    setIsLoading(true);
    
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-dark-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 font-mono text-sm tracking-widest">CONTACTO</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">
            Trabajemos Juntos
          </h2>
          <div className="w-20 h-1 bg-primary-500 rounded mx-auto mb-8" />
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría saber más sobre él.
            Escríbeme y hablemos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-6"
          >
            {[
              {
                icon: <Mail className="w-6 h-6" />,
                title: 'Email',
                detail: personalInfo.email,
              },
              {
                icon: <MapPin className="w-6 h-6" />,
                title: 'Ubicación',
                detail: personalInfo.location,
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Disponibilidad',
                detail: 'Freelance & Proyectos',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-colors"
              >
                <span className="text-primary-400 mt-0.5">{item.icon}</span>
                <div>
                  <h4 className="text-white font-medium text-sm">{item.title}</h4>
                  <p className="text-dark-400 text-sm mt-1">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-5"
          >
            {/* Alert si no está configurado Formspree */}
            {FORMSPREE_ID === 'YOUR_FORM_ID' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-4 rounded-lg bg-amber-500/10 border border-amber-500/30"
              >
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-200">
                  <p className="font-medium">Formulario no configurado</p>
                  <p className="text-xs mt-1">
                    Ve a <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="underline">formspree.io</a>, crea un formulario y reemplaza <code className="bg-dark-900 px-1.5 py-0.5 rounded">YOUR_FORM_ID</code> en Contact.tsx
                  </p>
                </div>
              </motion.div>
            )}

            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2" htmlFor="name">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white text-sm placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                placeholder="Tu nombre"
                required
              />
            </div>
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2" htmlFor="email">
                Correo Electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white text-sm placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                placeholder="tu@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-dark-300 text-sm font-medium mb-2" htmlFor="message">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-dark-900 border border-dark-700 rounded-lg px-4 py-3 text-white text-sm placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                rows={5}
                placeholder="Cuéntame sobre tu proyecto..."
                required
              />
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-200 text-sm text-center font-medium"
              >
                ✓ ¡Mensaje enviado! Gracias por contactarme.
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm text-center font-medium"
              >
                ✗ Error enviando mensaje. Intenta de nuevo.
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={isLoading || FORMSPREE_ID === 'YOUR_FORM_ID'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary-600 hover:bg-primary-500 disabled:bg-dark-700 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg transition-all hover:shadow-lg hover:shadow-primary-500/25"
            >
              {isLoading ? '⏳ Enviando...' : status === 'success' ? '✓ Mensaje Enviado' : 'Enviar Mensaje'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;