import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
export function HeroSection() {
  const scrollToRooms = () => {
    const element = document.getElementById('rooms');
    element?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Hotel Lobby" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      </div>
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 max-w-4xl"
        >
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm md:text-base">
            Welcome to Aurum Stay
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight">
            Experience <span className="text-gold italic">Luxury</span> <br />
            Redefined
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            A sanctuary of elegance and tranquility in the heart of the city. 
            Discover a world where every detail is crafted for your comfort.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={scrollToRooms}
              className="btn-gold h-14 px-8 text-base"
            >
              Explore Suites
            </Button>
            <Button 
              variant="outline" 
              className="btn-outline-gold h-14 px-8 text-base border-white text-white hover:bg-white hover:text-dark"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Concierge
            </Button>
          </div>
        </motion.div>
      </div>
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        onClick={scrollToRooms}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-white/70 hover:text-gold transition-colors" />
        </motion.div>
      </motion.div>
    </div>
  );
}