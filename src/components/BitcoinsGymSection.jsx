import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Scale, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BitcoinsGymSection = () => {
  const differentiators = [
    {
      title: 'Real Strength Training',
      description: 'We strip away the gimmicks. No fancy machines designed solely to sell memberships. Just barbells, plates, and the proven methods that build actual functional strength and longevity.',
      icon: Dumbbell
    },
    {
      title: 'Proper Incentive Alignment',
      description: 'Most gyms profit when you sign up and don\'t show up. We flip the model. Our success is tied to your consistency and results, aligning our incentives with your health.',
      icon: Scale
    },
    {
      title: 'Community-Focused',
      description: 'Join a tribe of high-time-preference individuals building wealth in health together. A culture where mutual accountability replaces judgment.',
      icon: Users
    },
    {
      title: 'No Toxic Marketing',
      description: 'We reject the industry standard of preying on insecurities or promising "6-minute abs". We sell hard work, honest results, and sustainable lifestyle changes.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="bitcoins-gym" className="py-20 relative bg-slate-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 rounded-full text-orange-400 text-sm font-semibold">
              The Sound Health Flagship
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Bitcoin's Gym
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Bitcoin's Gym is a future project by Sound Health. It is a gym that will compete and win with sound principles over all other high-end commercial gyms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Cards Column */}
          <div className="grid gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex gap-5 p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-lg hover:shadow-orange-500/10 hover:border-orange-500/30 transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-orange-500/30 group-hover:to-pink-500/30 transition-colors">
                    <item.icon className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Images Column */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <img
                src="/images/bitcoins-gym-1.jpg"
                alt="Gym weights and equipment"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8">
                 <p className="text-white text-lg font-medium italic border-l-4 border-orange-500 pl-4">
                  "The iron never lies to you. You can walk outside and listen to all kinds of talk... but the iron will always give you the real deal."
                </p>
              </div>
            </motion.div>
            
            {/* Secondary Image Offset */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 -right-10 w-2/3 h-64 rounded-xl overflow-hidden shadow-2xl border-4 border-slate-900 hidden md:block z-20"
            >
               <img
                src="/images/bitcoins-gym-2.jpg"
                alt="Gym atmosphere"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <Button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="h-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-full font-bold text-lg shadow-xl hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300"
          >
            Learn More About Bitcoin's Gym
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BitcoinsGymSection;