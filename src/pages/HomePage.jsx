
import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import PlansSection from '@/components/home/PlansSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ClientLogosSection from '@/components/home/ClientLogosSection';
import CTASection from '@/components/home/CTASection';

const HomePage = () => {
  return (
    <div className="space-y-20 md:space-y-28">
      <HeroSection />
      <ServicesSection />
      <PlansSection />
      <TestimonialsSection />
      <ClientLogosSection />
      <CTASection />
    </div>
  );
};

export default HomePage;
