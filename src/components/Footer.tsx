import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const navItems = [
    { icon: '🏠', label: 'Accueil', active: true },
    { icon: '👥', label: 'Groupes' },
    { icon: '📍', label: 'Carte' },
    { icon: '💬', label: 'Messages' },
    { icon: '👤', label: 'Profil' }
  ];

  return (
    <motion.footer
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl"
    >
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-xl transition-all ${
                item.active
                  ? 'bg-gradient-to-br from-[#87CEEB] to-[#228B22] text-white'
                  : 'text-gray-600 hover:text-[#228B22]'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs font-semibold">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
