import React, { useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';
import VillaProjectSection from '@/components/VillaProjectSection';
import BitcoinsGymSection from '@/components/BitcoinsGymSection';
import BitcoinBarbellSection from '@/components/BitcoinBarbellSection';
import VideoShowcase from '@/components/VideoShowcase';
import ComparisonSection from '@/components/ComparisonSection';
import IncentiveSection from '@/components/IncentiveSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <main>
        <HeroSection />
        <PhilosophySection />
        <VillaProjectSection />
        <BitcoinBarbellSection />
        <VideoShowcase />
        <ComparisonSection />
        <IncentiveSection />
        <BitcoinsGymSection /> {/* Moved BitcoinsGymSection here */}
        <CTASection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;