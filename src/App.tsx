/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, Search, ChevronDown, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#', dropdown: false },
    { name: 'Our Locations', href: '#', dropdown: true },
    { name: 'Services', href: '#', dropdown: true },
    { name: 'More', href: '#', dropdown: true },
    { name: 'Contact', href: '#', dropdown: false },
    { name: 'Blogs', href: '#', dropdown: false },
    { name: 'About', href: '#', dropdown: false },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      {/* 1. Top Bar (Blue) */}
      <div className="bg-[#00558d] text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-[13px]">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-white" />
            <span>Office No.14, Ground Floor, Hashim Plaza, F-8 Markaz, Islamabad</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone size={14} className="rotate-90" />
              <span>+92 306 5393039</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Header */}
      <header className="bg-white py-4 shadow-sm relative z-40">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="https://f8.oradentdentalclinic.com/wp-content/uploads/2023/04/oradent-logo.png" 
              alt="OraDent Logo" 
              className="h-14"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback if the direct link fails
                (e.target as HTMLImageElement).src = 'https://placehold.co/200x60?text=OraDent+Logo';
              }}
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[15px] font-medium text-slate-700 hover:text-[#00558d] flex items-center gap-1 transition-colors"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} />}
              </a>
            ))}
            <div className="ml-2 text-slate-400 cursor-pointer hover:text-blue-600">
              <Search size={20} />
            </div>
          </nav>

          {/* Appointment Button */}
          <button className="hidden md:block bg-[#00558d] text-white px-6 py-2.5 rounded-sm font-bold text-[14px] hover:bg-[#004470] transition-colors">
            Appointment
          </button>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Search size={24} className="text-slate-700" />
          </button>
        </div>
      </header>

      {/* 3. Schedule Bar (Green) */}
      <div className="bg-[#8ec641] text-white py-2 text-center text-[13px] font-medium hidden md:block">
        <div className="container mx-auto">
          Mon - Fri (11:30am - 11:30pm) — Saturday (11:30am - 11:30pm) — Sunday (02:00pm - 11:30pm)
        </div>
      </div>

      {/* 4. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070"
            alt="Dental Clinic Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/65"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white max-w-4xl py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">
              Best Dental Clinic in Islamabad F-8
            </h1>
            <p className="text-[18px] md:text-[20px] mb-8 leading-relaxed font-light opacity-90">
              Trusted by families across Islamabad for modern dental care and healthy smiles.
              <br className="hidden md:block" />
              At Oradent Dental Clinic F-8 Islamabad, our experienced dentists provide complete 
              dental care in a clean and comfortable clinic ...
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-[#8ec641] hover:bg-[#7db137] text-white px-12 py-3.5 rounded-sm font-bold text-lg min-w-[200px] transition-colors">
                Call Us
              </button>
              <button className="w-full sm:w-auto bg-[#00558d] hover:bg-[#004470] text-white px-12 py-3.5 rounded-sm font-bold text-lg min-w-[200px] transition-colors">
                Appointment
              </button>
            </div>
          </motion.div>
        </div>

        {/* 5. Bottom Consultation Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: "50%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 hidden md:block"
        >
          <div className="container mx-auto max-w-5xl">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-[#00558d] text-white flex items-stretch shadow-2xl overflow-hidden rounded-sm cursor-pointer transition-shadow hover:shadow-blue-900/20"
            >
              <div className="flex-[2] py-8 px-12 flex items-center gap-6">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/10 p-3 rounded-full"
                >
                  <PhoneCall size={32} />
                </motion.div>
                <h3 className="text-2xl md:text-3xl font-bold">Call Our Dentist For A Consultation</h3>
              </div>
              <div className="bg-white text-slate-800 py-8 px-12 flex flex-col justify-center min-w-[320px] border-l-4 border-[#8ec641]">
                <span className="text-[#8ec641] font-extrabold block text-sm uppercase tracking-widest mb-2 font-sans">WORKING HOURS</span>
                <span className="font-bold text-slate-700 text-lg">Mon - Sat: 11:30 AM - 11:30 PM</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Spacing for the overlap bar on mobile/desktop */}
      <div className="h-32 md:h-48 bg-white"></div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 left-8 z-50">
        <button className="bg-[#1e73be] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group relative">
          <Phone size={28} className="rotate-90" />
          <span className="absolute left-full ml-4 bg-white text-[#1e73be] px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold pointer-events-none">
            Call Now: +92 306 5393039
          </span>
        </button>
      </div>

      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center">
          <MessageCircle size={32} fill="white" className="text-[#25D366]" />
        </button>
      </div>
    </div>
  );
}
