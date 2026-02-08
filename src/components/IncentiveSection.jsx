import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Target, Zap } from 'lucide-react';

const IncentiveSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Align Financial Incentives',
      description: 'When your financial system rewards long-term thinking (sound money), you naturally prioritize long-term health',
      icon: TrendingUp
    },
    {
      number: '02',
      title: 'Build Community Accountability',
      description: 'Surround yourself with people who share your values and hold you accountable to high standards',
      icon: Users
    },
    {
      number: '03',
      title: 'Create Environmental Design',
      description: 'Make healthy choices the default by structuring your environment for success (like our El Salvador villas)',
      icon: Target
    },
    {
      number: '04',
      title: 'Achieve Sustainable Results',
      description: 'When incentives align with outcomes, health becomes effortless and sustainable instead of a constant struggle',
      icon: Zap
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-l from-orange-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
      
      <div className="absolute inset-0 opacity-10">
        <img
          src="/images/incentive-image.jpg"
          alt="Background gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-900"></div>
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
            How Incentive Structures Create Real Health
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            It's not about willpower. It's about designing systems where the healthy choice is the obvious choice
          </p>
        </motion.div>

        {/* Process flow */}
        <div className="max-w-4xl mx-auto space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="flex flex-col md:flex-row items-start gap-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all group">
                {/* Step number */}
                <div className="flex-shrink-0">
                  <div className="text-6xl font-bold bg-gradient-to-br from-orange-400 to-pink-500 bg-clip-text text-transparent opacity-30 group-hover:opacity-50 transition-opacity">
                    {step.number}
                  </div>
                </div>

                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500/20 to-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8 text-orange-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-orange-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector (except last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-orange-400/50 rotate-90" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-gray-300 mb-6">
            Ready to experience a system designed for your success?
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Join the Movement
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default IncentiveSection;