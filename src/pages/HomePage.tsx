import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import MapSection from '../components/MapSection';
import GroupsSection from '../components/GroupsSection';
import ServicesSection from '../components/ServicesSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F5F5] to-white pb-20">
      <Header />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto"
      >
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="px-4 py-6"
        >
          <div className="bg-gradient-to-br from-[#87CEEB] via-[#228B22] to-[#E2725B] rounded-3xl p-6 shadow-2xl mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10" />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="relative z-10"
            >
              <h2 className="text-2xl font-bold text-white mb-2">
                Bienvenue sur Monoparent Connect
              </h2>
              <p className="text-white/90 text-sm mb-4">
                Rejoignez une communauté solidaire et trouvez le soutien dont vous avez besoin
              </p>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#228B22] px-6 py-3 rounded-xl font-bold shadow-lg"
              >
                Découvrir
              </motion.button>
            </motion.div>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"
            />
          </div>
        </motion.section>

        <MapSection />
        <GroupsSection />
        <ServicesSection />

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="px-4 py-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">Dernières activités</h2>
          <div className="space-y-3">
            {[
              { name: 'Sophie M.', action: 'a rejoint le groupe', group: 'Échanges Lyon', time: 'Il y a 2h', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
              { name: 'Marc L.', action: 'a partagé un article', group: 'Conseils quotidiens', time: 'Il y a 5h', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
              { name: 'Julie K.', action: 'organise une sortie', group: 'Activités Enfants', time: 'Il y a 1 jour', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' }
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white rounded-xl p-4 shadow-md flex items-center space-x-3"
              >
                <motion.img
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  src={activity.avatar}
                  alt={activity.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#87CEEB]"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">{activity.name}</span> {activity.action}
                  </p>
                  <p className="text-xs text-[#228B22] font-medium">{activity.group}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </motion.div>

      <Footer />
    </div>
  );
};

export default HomePage;
