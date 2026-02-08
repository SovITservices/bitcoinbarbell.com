import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const ComparisonSection = () => {
  const comparisons = [
    {
      conventional: 'Focus on calorie counting and restriction',
      soundHealth: 'Focus on nutrient density and food quality',
      conventional_icon: X,
      soundHealth_icon: Check
    },
    {
      conventional: 'Exercise as punishment for eating',
      soundHealth: 'Movement as celebration of what your body can do',
      conventional_icon: X,
      soundHealth_icon: Check
    },
    {
      conventional: 'Follow the food pyramid and processed guidelines',
      soundHealth: 'Return to ancestral eating patterns and whole foods',
      conventional_icon: X,
      soundHealth_icon: Check
    },
    {
      conventional: 'Quick fixes and short-term diets',
      soundHealth: 'Long-term lifestyle and sustainable habits',
      conventional_icon: X,
      soundHealth_icon: Check
    },
    {
      conventional: 'Health driven by corporate food interests',
      soundHealth: 'Health driven by aligned incentive structures',
      conventional_icon: X,
      soundHealth_icon: Check
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10">
        <img
          src="/images/comparison-image.jpg"
          alt="Healthy food"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Real Health vs Conventional Approach
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            What you've been taught about health is designed to keep you sick, dependent, and consuming
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="grid md:grid-cols-2 gap-4"
            >
              {/* Conventional approach */}
              <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/20 rounded-xl p-6 hover:bg-red-500/15 transition-all">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center mt-1">
                    <X className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1 font-semibold">Conventional School Teaching</p>
                    <p className="text-gray-200">{item.conventional}</p>
                  </div>
                </div>
              </div>

              {/* Sound Health approach */}
              <div className="bg-green-500/10 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 hover:bg-green-500/15 transition-all">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mt-1">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1 font-semibold">Sound Health Approach</p>
                    <p className="text-gray-200">{item.soundHealth}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/images/comparison-image.jpg"
              alt="Nutrient-dense whole foods"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex items-end">
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-white">Real Nutrition</h3>
                <p className="text-gray-200">Whole foods, nutrient density, and ancestral wisdom - not corporate guidelines</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;