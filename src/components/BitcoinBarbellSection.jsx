import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Users, Sun, MapPin, Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BitcoinBarbellSection = () => {
  const features = [
    {
      icon: Sun,
      title: 'Sunlight Gym',
      description: 'Train in an open-air environment designed to maximize natural light exposure, aligning your circadian rhythm while you strengthen your body.'
    },
    {
      icon: Dumbbell,
      title: 'Lift Hard',
      description: 'No junk volume or marketing fluff. We provide the highest quality barbells, plates, and racks needed for serious compound movements.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'A tribe of low-time-preference individuals. Here, you train alongside people who value long-term health and wealth creation.'
    },
    {
      icon: Heart,
      title: 'Sound Health',
      description: 'Our philosophy treats the body as the ultimate asset. Maintenance, strengthening, and fueling are investments, not expenses.'
    }
  ];

  const images = [
    '/images/gym-main.jpg', // Main Gym
    '/images/gym-outdoor.jpg', // Outdoor
    '/images/gym-weights.jpg', // Weights
    '/images/gym-equipment.jpg', // Gym
    '/images/gym-plates.jpg'  // Plates
  ];

  return (
    <section id="bitcoin-barbell" className="py-24 relative bg-slate-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Content Column */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-semibold mb-6">
                <MapPin size={16} />
                <span>First Location: Sound Health Villas, El Salvador</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                Bitcoin Barbell <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">
                  Sound Money, Sound Health
                </span>
              </h2>
              
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Bitcoin Barbell isn't just a place to sweat; it's a sanctuary for those who understand that true strength—financial or physical—is built on first principles. 
                Experience a community-focused exercise environment bathed in natural sunlight, equipped with everything you need to forge a stronger version of yourself.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-orange-500/30 transition-all duration-300 group"
                  >
                    <feature.icon className="w-8 h-8 text-orange-500 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </motion.div>
                ))}
              </div>

              <Button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-6 px-8 rounded-full shadow-lg hover:shadow-orange-500/20 transition-all duration-300 text-lg group"
              >
                Join Bitcoin Barbell
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>

          {/* Image Grid Column */}
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-4 h-[600px]">
              {/* Main Large Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden group shadow-2xl border border-white/10"
              >
                <img 
                  src={images[0]} 
                  alt="Bitcoin Barbell Main Gym" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-white/90 text-sm font-medium px-3 py-1 bg-black/30 backdrop-blur-md rounded-full border border-white/10">
                    Main Training Hall
                  </span>
                </div>
              </motion.div>

              {/* Smaller Images Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative rounded-2xl overflow-hidden h-48 group border border-white/10"
              >
                <img src={images[1]} alt="Outdoor Training" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative rounded-2xl overflow-hidden h-48 group border border-white/10"
              >
                <img src={images[2]} alt="Weights" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BitcoinBarbellSection;