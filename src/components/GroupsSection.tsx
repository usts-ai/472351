import React from 'react';
import { motion } from 'framer-motion';

interface Group {
  id: number;
  name: string;
  members: number;
  topic: string;
  image: string;
  color: string;
}

const groups: Group[] = [
  {
    id: 1,
    name: 'Échanges Lyon',
    members: 24,
    topic: 'Garde partagée',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
    color: 'from-[#87CEEB] to-[#228B22]'
  },
  {
    id: 2,
    name: 'Parents Solos',
    members: 18,
    topic: 'Conseils quotidiens',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop',
    color: 'from-[#E2725B] to-[#D2B48C]'
  },
  {
    id: 3,
    name: 'Activités Enfants',
    members: 32,
    topic: 'Sorties & loisirs',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop',
    color: 'from-[#228B22] to-[#87CEEB]'
  }
];

const GroupsSection: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="px-4 py-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Mes groupes</h2>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="text-[#228B22] text-sm font-semibold"
        >
          Voir tout
        </motion.button>
      </div>
      <div className="space-y-4">
        {groups.map((group, index) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="relative h-32">
              <img
                src={group.image}
                alt={group.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-60`} />
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
                  {group.members} membres
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-1">{group.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{group.topic}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full bg-gradient-to-r ${group.color} text-white py-2 rounded-lg font-semibold shadow-md`}
              >
                Rejoindre la discussion
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default GroupsSection;
