import React from 'react';
import { motion } from 'framer-motion';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

const services: Service[] = [
  {
    id: 1,
    title: 'Articles & Conseils',
    description: 'Retrouvez des articles pratiques pour votre quotidien',
    icon: '📚',
    color: 'bg-[#87CEEB]'
  },
  {
    id: 2,
    title: 'Agenda Partagé',
    description: 'Organisez vos disponibilités avec d\'autres parents',
    icon: '📅',
    color: 'bg-[#228B22]'
  },
  {
    id: 3,
    title: 'Ressources Utiles',
    description: 'Outils et guides pour faciliter votre organisation',
    icon: '🛠️',
    color: 'bg-[#E2725B]'
  },
  {
    id: 4,
    title: 'Événements',
    description: 'Découvrez les activités organisées près de chez vous',
    icon: '🎉',
    color: 'bg-[#D2B48C]'
  }
];

const ServicesSection: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="px-4 py-6"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-4">Services disponibles</h2>
      <div className="grid grid-cols-2 gap-4">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`${service.color} rounded-2xl p-5 shadow-lg cursor-pointer`}
          >
            <div className="text-4xl mb-3">{service.icon}</div>
            <h3 className="font-bold text-white mb-2 text-sm">{service.title}</h3>
            <p className="text-white/90 text-xs leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ServicesSection;
