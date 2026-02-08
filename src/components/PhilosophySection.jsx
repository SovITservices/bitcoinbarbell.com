import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Heart, Coins } from 'lucide-react';

const PhilosophySection = () => {
  const philosophies = [
    {
      icon: Coins,
      title: 'Broken Incentive Structures',
      description: 'The fiat money system creates misaligned incentives that prioritize short-term profits over long-term health, leading to toxic food industries and degraded nutrition.'
    },
    {
      icon: TrendingUp,
      title: 'Low Time Preference Mindset',
      description: 'When money loses value over time, people stop thinking long-term. Real health requires high time preference - investing in your future self.'
    },
    {
      icon: Target,
      title: 'Sound Money, Sound Health',
      description: 'Just as sound money preserves wealth, sound health practices preserve vitality. Both require rejecting corrupted systems and returning to first principles.'
    },
    {
      icon: Heart,
      title: 'Counter-Cultural Wellness',
      description: "Breaking free from mainstream narratives about health means questioning everything you've been taught and building systems that actually work."
    }
  ];

  return (
    <section id="philosophy" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Our Philosophy
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Understanding the root causes of our broken health culture is the first step
            toward building something better
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {philosophies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10"
            >
              <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <item.icon className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
              <p className="text-gray-300 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;