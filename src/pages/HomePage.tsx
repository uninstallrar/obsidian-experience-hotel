import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Room, Service } from '@shared/types';
import { api } from '@/lib/api-client';
import { HeroSection } from '@/components/ui/hero-section';
import { SectionHeading } from '@/components/ui/section-heading';
import { RoomCard } from '@/components/ui/room-card';
import { RoomModal } from '@/components/ui/room-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Toaster, toast } from 'sonner';
import {
  Sparkles,
  Utensils,
  Waves,
  ConciergeBell,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter
} from 'lucide-react';
// Icon mapping for dynamic service icons
const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-8 h-8" />,
  Utensils: <Utensils className="w-8 h-8" />,
  Waves: <Waves className="w-8 h-8" />,
  ConciergeBell: <ConciergeBell className="w-8 h-8" />,
};
export function HomePage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsData, servicesData] = await Promise.all([
          api<{ items: Room[] }>('/api/rooms'),
          api<{ items: Service[] }>('/api/services')
        ]);
        setRooms(roomsData.items || []);
        setServices(servicesData.items || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        toast.error('Could not load hotel data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);
  const handleRoomSelect = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };
  const handleBookNow = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setContactForm(prev => ({
          ...prev,
          subject: `Booking Inquiry: ${selectedRoom?.name}`
        }));
      }
    }, 300);
  };
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api('/api/contact', {
        method: 'POST',
        body: JSON.stringify(contactForm)
      });
      toast.success('Message sent successfully! We will contact you shortly.');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
        <Helmet>
          <title>Aurum Stay | Luxury Hotel Experience</title>
          <meta name="description" content="Experience the ultimate in luxury living at Aurum Stay. Book your exclusive suite today." />
        </Helmet>
        {/* Navigation (Transparent Sticky) */}
        <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black/20 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
                  <span className="text-white font-serif font-bold text-xl">A</span>
                </div>
                <span className="text-white font-serif font-bold text-xl tracking-widest">AURUM</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <button onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-gold transition-colors text-sm uppercase tracking-wider">Suites</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-gold transition-colors text-sm uppercase tracking-wider">Services</button>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-gold transition-colors text-sm uppercase tracking-wider">Contact</button>
                <Button className="btn-gold h-10 px-6">Book Now</Button>
              </div>
            </div>
          </div>
        </nav>
        {/* Hero Section */}
        <HeroSection />
        {/* Rooms Section */}
        <section id="rooms" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Exquisite Accommodations"
              subtitle="Choose from our collection of meticulously designed suites, each offering a unique blend of comfort and luxury."
            />
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-[500px] bg-gray-100 animate-pulse rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rooms.map((room, index) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    index={index}
                    onSelect={handleRoomSelect}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
        {/* Services Section */}
        <section id="services" className="py-24 bg-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeading
              title="World-Class Amenities"
              subtitle="Indulge in a range of premium services designed to elevate your stay to new heights of relaxation."
              light
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="shrink-0 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    {iconMap[service.icon] || <Sparkles />}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-gold transition-colors">{service.name}</h3>
                    <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Pricing / Packages Section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Exclusive Packages"
              subtitle="Curated experiences for special occasions."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                { title: "Romantic Getaway", price: "$1,500", features: ["2 Nights in Ocean Suite", "Couples Spa Treatment", "Candlelit Dinner", "Champagne on Arrival"] },
                { title: "Executive Stay", price: "$2,200", features: ["3 Nights in Executive Suite", "Airport Transfer", "Daily Breakfast", "Meeting Room Access"], featured: true },
                { title: "Family Fun", price: "$1,800", features: ["2 Nights in Family Retreat", "Kids Club Access", "Family Dinner", "City Tour Tickets"] }
              ].map((pkg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative p-8 rounded-lg border ${pkg.featured ? 'bg-white border-gold shadow-glow' : 'bg-white border-border shadow-sm'} flex flex-col`}
                >
                  {pkg.featured && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-serif font-bold text-center mb-2 text-dark">{pkg.title}</h3>
                  <div className="text-center mb-8">
                    <span className="text-4xl font-bold text-gold">{pkg.price}</span>
                    <span className="text-gray-600 text-sm"> / package</span>
                  </div>
                  <ul className="space-y-4 mb-8 flex-1">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button className={pkg.featured ? "btn-gold w-full" : "w-full variant-outline border-gold text-gold hover:bg-gold hover:text-white"}>
                    Book Package
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-dark">Get in Touch</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Whether you're planning a stay or have a special request, our dedicated concierge team is here to assist you 24/7.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gold shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1">Location</h4>
                      <p className="text-gray-600">123 Luxury Avenue, Golden District<br/>Metropolis, NY 10012</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gold shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1">Phone</h4>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gold shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-1">Email</h4>
                      <p className="text-gray-600">concierge@aurumstay.com</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 md:p-10 rounded-lg border border-border"
              >
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-dark">Name</label>
                      <Input
                        required
                        placeholder="John Doe"
                        className="bg-white text-dark border-gray-300"
                        value={contactForm.name}
                        onChange={e => setContactForm({...contactForm, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-dark">Email</label>
                      <Input
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="bg-white text-dark border-gray-300"
                        value={contactForm.email}
                        onChange={e => setContactForm({...contactForm, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-dark">Subject</label>
                    <Input
                      placeholder="Inquiry about..."
                      className="bg-white text-dark border-gray-300"
                      value={contactForm.subject}
                      onChange={e => setContactForm({...contactForm, subject: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-dark">Message</label>
                    <Textarea
                      required
                      placeholder="How can we help you?"
                      className="bg-white min-h-[150px] text-dark border-gray-300"
                      value={contactForm.message}
                      onChange={e => setContactForm({...contactForm, message: e.target.value})}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full btn-gold h-12 text-base"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="bg-dark text-white py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
                    <span className="text-white font-serif font-bold text-xl">A</span>
                  </div>
                  <span className="text-white font-serif font-bold text-xl tracking-widest">AURUM</span>
                </div>
                <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
                  Redefining luxury hospitality with timeless elegance and personalized service. Your sanctuary in the city.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg mb-6 text-gold">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#rooms" className="hover:text-white transition-colors">Suites</a></li>
                  <li><a href="#services" className="hover:text-white transition-colors">Dining & Spa</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg mb-6 text-gold">Newsletter</h4>
                <p className="text-gray-400 mb-4 text-sm">Subscribe for exclusive offers and updates.</p>
                <div className="flex gap-2">
                  <Input placeholder="Email address" className="bg-white/5 border-white/10 text-white placeholder:text-gray-500" />
                  <Button className="bg-gold hover:bg-gold-600 text-white">Join</Button>
                </div>
              </div>
            </div>
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <p>&copy; 2024 Aurum Stay. All rights reserved.</p>
              <p>Built with ❤️ by Aurelia | Your AI Co-founder</p>
            </div>
          </div>
        </footer>
        <RoomModal
          room={selectedRoom}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onBook={handleBookNow}
        />
        <Toaster richColors position="top-center" />
      </div>
    </HelmetProvider>
  );
}