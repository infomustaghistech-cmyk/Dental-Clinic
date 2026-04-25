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

      {/* 3. Schedule Bar (Green) with Marquee Effect */}
      <div className="bg-[#8ec641] text-white py-2 overflow-hidden hidden md:block">
        <div className="container mx-auto relative h-5">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute whitespace-nowrap text-[13px] font-medium"
          >
            Mon - Fri (11:30am - 11:30pm) — Saturday (11:30am - 11:30pm) — Sunday (02:00pm - 11:30pm) — Specialized in Modern Dental Care & Family Dentistry — Visit Oradent Clinic Islamabad F-8
          </motion.div>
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
          initial={{ opacity: 0, y: "100%" }}
          whileInView={{ opacity: 1, y: "50%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0 z-20 hidden md:block"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="bg-[#00558d] shadow-2xl rounded-sm flex items-center justify-between p-4 min-h-[140px] relative">
              {/* Left Side: Call Info */}
              <div className="flex items-center gap-6 pl-10">
                <div className="text-[#8ec641]">
                  <PhoneCall size={38} />
                </div>
                <h3 className="text-white text-3xl font-extrabold tracking-tight">
                  Call Our Dentist For A Consultation
                </h3>
              </div>

              {/* Right Side: Working Hours Box */}
              <div className="bg-white p-6 rounded-sm shadow-xl min-w-[340px] flex flex-col items-center justify-center mr-6 border-b-4 border-[#8ec641]">
                <span className="text-[#8ec641] font-bold block text-[15px] uppercase tracking-[0.15em] mb-3 leading-none">WORKING HOURS</span>
                <div className="text-center space-y-1">
                  <p className="font-bold text-[#00558d] text-[17px]">Mon - Sat: 11:30 AM - 11:30 PM</p>
                  <p className="font-bold text-[#00558d] text-[17px]">Sunday: 02:00 PM - 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Spacing for the overlap bar on mobile/desktop */}
      <div className="h-28 md:h-36 bg-white"></div>

      {/* 6. Welcome Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl md:text-[50px] font-bold text-[#00558d] mb-8 leading-[1.1]">
                Welcome to Oradent Dental Clinic – Your Family Dentist in Islamabad
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-[17px]">
                <p>
                  <span className="text-[#00558d] font-semibold">Oradent Dental Clinic</span> is a trusted destination for modern and patient-focused dental care in Islamabad. Since 2018, our experienced dentists have helped families maintain healthy teeth and confident smiles through safe and gentle treatments.
                </p>
                <p>
                  We serve patients from two convenient locations: F-8 Markaz Islamabad and I-8 Markaz Islamabad, making professional dental care easy to access no matter where you are.
                </p>
                <p>
                  From routine checkups and teeth cleaning to advanced procedures like dental implants and root canal therapy, our team provides personalized care using modern dental technology. At Oradent Dental Clinic, you're not just a patient—you're part of our dental family, and every visit is designed to be comfortable and stress-free.
                </p>
              </div>
            </motion.div>

            {/* Image Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative p-2 border-2 border-[#8ec641] rounded-[2rem]">
                <div className="overflow-hidden rounded-[1.8rem] shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
                    alt="Oradent Clinic"
                    className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              {/* Decorative background element */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-50 opacity-30 blur-3xl rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </section>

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
