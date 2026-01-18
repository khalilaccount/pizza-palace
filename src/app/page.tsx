'use client';

import HeroSection from './components/home/hero';
import AboutSection from './components/home/AboutSection';
import BestSellers from './components/home/BestSellers';
import ContactSection from './components/home/ContactSection';
export default function Home() {


  return (
    <div>
      {/* Hero Section */}
      <HeroSection />
      {/* Best Sellers Section */}
      <BestSellers />
      {/* About Section */}
      <AboutSection />
      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}