import React from 'react';
import { motion } from 'framer-motion';

const VideoShowcase = () => {
  // Update with a valid YouTube video ID for your El Salvador villa project
  // Current video ID: sBmaYKG_NBw
  const videoId = "sBmaYKG_NBw";

  return (
    <section id="video" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl transform -translate-y-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Experience the Vision
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Take a virtual tour of our El Salvador wellness villas and outdoor gym facilities
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-2">
            
            {/* Responsive Video Container */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="El Salvador Villa Project"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Video description */}
            <div className="mt-6 text-center px-4 pb-2">
              <p className="text-gray-300">
                Discover how our outdoor gym and wellness villas in El Salvador combine
                breathtaking natural beauty with cutting-edge health infrastructure
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoShowcase;