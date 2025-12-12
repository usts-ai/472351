import React from 'react';
import { motion } from 'framer-motion';

const MapSection: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="px-4 py-6"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-4">Services à proximité</h2>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative h-64 rounded-2xl overflow-hidden shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop"
          alt="Carte interactive"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/95 backdrop-blur-sm rounded-xl p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-800">3 services trouvés</h3>
                <p className="text-sm text-gray-600">Dans un rayon de 2 km</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#87CEEB] to-[#228B22] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg"
              >
                Explorer
              </motion.button>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-4 right-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 90 }}
            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
          >
            <svg className="w-6 h-6 text-[#228B22]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default MapSection;
