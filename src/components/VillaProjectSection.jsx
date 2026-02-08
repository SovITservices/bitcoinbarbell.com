import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Dumbbell, Sparkles } from 'lucide-react';

const VillaProjectSection = () => {
  const images = [
    {
      url: '/images/villa-exterior.jpg',
      alt: 'Luxury wellness villa exterior'
    },
    {
      url: '/images/villa-pool.jpg',
      alt: 'Modern wellness retreat interior'
    }
  ];

  return (
    <section id="villa-project" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full text-orange-400 text-sm font-semibold">
              Flagship Project
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            El Salvador Wellness Villas
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Our flagship outdoor gym and wellness villa project in El Salvador represents
            the future of health-focused living - where nature, proper incentives, and
            community converge to create sustainable wellness
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: MapPin,
              title: 'Prime Location',
              description: 'Situated in beautiful El Salvador with ocean views and perfect climate year-round'
            },
            {
              icon: Dumbbell,
              title: 'Outdoor Training',
              description: 'State-of-the-art outdoor gym facilities integrated with natural surroundings'
            },
            {
              icon: Sparkles,
              title: 'Holistic Wellness',
              description: 'Complete wellness ecosystem combining fitness, nutrition, and community'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/20 mb-4">
                <feature.icon className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VillaProjectSection;