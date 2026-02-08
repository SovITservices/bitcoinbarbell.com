import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Philosophy', id: 'philosophy' },
    { name: 'Villa Project', id: 'villa-project' },
    { name: 'Video', id: 'video' },
    { name: 'Education', id: 'education' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'Contact', id: 'contact' }
  ];

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', url: '#' },
    { icon: Linkedin, label: 'LinkedIn', url: '#' },
    { icon: Youtube, label: 'YouTube', url: '#' },
    { icon: Mail, label: 'Email', url: '#' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent mb-4"
            >
              Sound Health
            </motion.div>
            <p className="text-gray-400 text-sm">
              Breaking toxic food culture through aligned incentive structures and sustainable wellness
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-semibold text-white mb-4">Quick Links</p>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-white mb-4">Contact</p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>El Salvador Location</li>
              <li>info@soundhealth.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-semibold text-white mb-4">Follow Us</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-orange-400 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Sound Health. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <button className="text-gray-400 hover:text-orange-400 transition-colors">
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-orange-400 transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;