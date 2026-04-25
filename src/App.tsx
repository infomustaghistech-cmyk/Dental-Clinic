/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, Search, ChevronDown, MapPin, MessageCircle, PhoneCall, X } from 'lucide-react';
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
      <div className="bg-gradient-to-r from-[#00558d] to-[#004470] text-white py-3 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-[12px] md:text-[13px] gap-2 md:gap-0">
          <div className="flex items-center gap-2 text-center md:text-left">
            <MapPin size={13} className="text-[#8ec641] shrink-0" />
            <span className="font-medium leading-tight">Office No.14, Ground Floor, Hashim Plaza, F-8 Markaz, Islamabad</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-black/10 px-3 py-1 rounded-full">
              <Phone size={13} className="rotate-90 shrink-0 text-[#8ec641]" />
              <span className="font-bold tracking-widest">+92 306 5393039</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Header */}
      <header className="bg-white py-3 md:py-4 shadow-md relative z-[100]">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="https://f8.oradentdentalclinic.com/wp-content/uploads/2023/04/oradent-logo.png" 
              alt="OraDent Logo" 
              className="h-10 md:h-14"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://placehold.co/150x45?text=OraDent+Logo';
              }}
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[14px] font-medium text-slate-700 hover:text-[#00558d] flex items-center gap-1 transition-colors"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} />}
              </a>
            ))}
            <div className="ml-2 text-slate-400 cursor-pointer hover:text-blue-600">
              <Search size={20} />
            </div>
          </nav>

          {/* Appointment Button (Hidden on Mobile) */}
          <button className="hidden md:block bg-[#00558d] text-white px-6 py-2.5 rounded-sm font-bold text-[14px] hover:bg-[#004470] transition-colors">
            Appointment
          </button>

          {/* Mobile Menu Toggle (Hamburger) */}
          <button 
            className="lg:hidden p-2" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X size={32} className="text-[#00558d]" />
            ) : (
              <div className="space-y-1.5 w-9 flex flex-col items-end">
                <div className="h-1.5 w-full bg-black"></div>
                <div className="h-1.5 w-full bg-black"></div>
                <div className="h-1.5 w-full bg-black"></div>
              </div>
            )}
          </button>
        </div>

        {/* Mobile menu content remains same, just ensure it's hidden on desk */}

        {/* Mobile Sidebar/Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl z-[60] lg:hidden border-t"
          >
            <nav className="flex flex-col py-2">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-slate-50">
                  <a 
                    href={link.href} 
                    className="py-4 px-6 text-slate-800 font-bold block hover:bg-slate-50 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex justify-between items-center">
                      {link.name}
                      {link.dropdown && <ChevronDown size={18} className="text-slate-400" />}
                    </div>
                  </a>
                </div>
              ))}
              <div className="p-6">
                <button className="w-full bg-[#00558d] text-white py-4 rounded-sm font-bold text-lg shadow-md active:scale-[0.98] transition-transform">
                  BOOK APPOINTMENT
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </header>

      {/* 3. Schedule Bar (Green) with Marquee Effect */}
      <div className="bg-[#8ec641] text-white py-2 overflow-hidden border-b border-green-500/20">
        <div className="container mx-auto relative h-5">
          <motion.div 
            animate={{ x: ["100%", "-200%"] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute whitespace-nowrap text-[12px] md:text-[13px] font-medium"
          >
            Mon - Fri (11:30am - 11:30pm) — Saturday (11:30am - 11:30pm) — Sunday (02:00pm - 11:30pm) — Specialized in Modern Dental Care & Family Dentistry — Visit Oradent Clinic Islamabad F-8
          </motion.div>
        </div>
      </div>

      {/* 4. Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[85vh] flex items-center justify-center text-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://f8.oradentdentalclinic.com/wp-content/uploads/2023/04/banner-inner-1.jpg" 
            alt="Dental Clinic Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070';
            }}
          />
          <div className="absolute inset-0 bg-black/75 md:bg-black/65"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white max-w-4xl py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-2xl sm:text-5xl md:text-7xl font-extrabold mb-4 md:mb-6 leading-tight tracking-tight">
              Best Dental Clinic in <br className="md:hidden" /> Islamabad F-8
            </h1>
            <p className="text-[15px] sm:text-[18px] md:text-[20px] mb-8 md:mb-10 leading-relaxed font-medium opacity-95 max-w-2xl mx-auto px-2">
              Trusted by families across Islamabad for modern dental care and healthy smiles.
              <span className="hidden sm:inline"><br />At Oradent Dental Clinic F-8 Islamabad, our experienced dentists provide complete care...</span>
            </p>
            
            <div className="flex flex-row items-center justify-center gap-3 px-4 sm:px-0">
              <button className="flex-1 sm:flex-none bg-[#8ec641] hover:bg-[#7db137] text-white px-4 py-3 md:px-12 md:py-4 rounded-sm font-bold text-xs md:text-lg transition-all shadow-lg active:scale-95 whitespace-nowrap">
                Call Us
              </button>
              <button className="flex-1 sm:flex-none bg-[#00558d] hover:bg-[#004470] text-white px-4 py-3 md:px-12 md:py-4 rounded-sm font-bold text-xs md:text-lg transition-all shadow-lg active:scale-95 whitespace-nowrap">
                Appointment
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mobile-only spacer for top */}
      <div className="h-10 md:hidden bg-white"></div>

      {/* 5. Consultation Bar (Outside flex container for absolute/relative control) */}
      <div className="relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="md:absolute md:left-0 md:right-0 md:-top-[70px]"
        >
          <div className="container mx-auto md:px-4 max-w-6xl">
            {/* Desktop Version */}
            <div className="hidden md:flex bg-[#00558d] shadow-2xl rounded-sm items-center justify-between p-4 min-h-[140px] relative">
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

            {/* Mobile Version (Perfect Match for Reference) */}
            <div className="md:hidden bg-[#00558d] shadow-2xl overflow-hidden py-10 px-6 w-full">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <Phone size={36} className="text-[#8ec641] rotate-90 shrink-0" />
                  <h3 className="text-xl font-bold text-white leading-tight tracking-tight">
                    Call Our Dentist For A Consultation
                  </h3>
                </div>
                
                <div className="w-full">
                  <span className="text-[#8ec641] font-bold block text-[15px] uppercase tracking-[0.2em] mb-4">WORKING HOURS</span>
                  <div className="space-y-2 text-white font-semibold">
                    <div className="flex justify-center gap-2 text-base">
                      <span className="opacity-80">Mon - Sat:</span>
                      <span>11:30 AM - 11:30 PM</span>
                    </div>
                    <div className="flex justify-center gap-2 text-base">
                      <span className="opacity-80">Sunday:</span>
                      <span>02:00 PM - 11:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Spacing adjustments */}
      <div className="h-10 md:h-36 bg-white"></div>

      {/* 6. Welcome Section */}
      <section className="py-12 md:py-20 bg-white overflow-hidden">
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
              <h2 className="text-3xl md:text-4xl font-bold text-[#00558d] mb-6 md:mb-8 leading-tight">
                Welcome to Oradent Dental Clinic – Your Family Dentist in Islamabad
              </h2>
              <div className="space-y-4 md:space-y-6 text-slate-600 leading-relaxed text-sm md:text-base">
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
      <div className="fixed bottom-6 left-6 z-50">
        <div className="relative">
          <div className="absolute inset-0 bg-white rounded-full blur-sm scale-110 opacity-50"></div>
          <button className="relative bg-[#0073aa] text-white p-4 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform flex items-center justify-center border-[6px] border-white/90">
            <Phone size={28} className="rotate-90" />
          </button>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          <div className="absolute inset-0 bg-white rounded-full blur-sm scale-110 opacity-50"></div>
          <button className="relative bg-[#25D366] text-white p-4 md:p-5 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform flex items-center justify-center border-[6px] border-white/90">
            <MessageCircle size={32} fill="white" className="text-[#25D366]" />
          </button>
        </div>
      </div>
    </div>
  );
}
