/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook,
  Quote,
  ShieldCheck,
  Award,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Garden Design",
    description: "Meticulous design services to ensure a practical and beautiful use of your outdoor space.",
    price: "From £500",
    icon: <Award className="w-6 h-6" />
  },
  {
    title: "Landscaping",
    description: "Expert laying of turf or artificial grass, providing a crisp, maintainable surface.",
    price: "From £1,200",
    icon: <CheckCircle2 className="w-6 h-6" />
  },
  {
    title: "Paving & Patios",
    description: "Transform your pathways with luxurious Victorian tiling or modern stone paving.",
    price: "From £2,500",
    icon: <MapPin className="w-6 h-6" />
  },
  {
    title: "Timberwork",
    description: "Skilled installation of high-quality decking and fencing to enhance your privacy.",
    price: "From £800",
    icon: <ShieldCheck className="w-6 h-6" />
  }
];

const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    location: "Dulwich",
    text: "Terra Firma transformed our messy backyard into a stunning oasis. The attention to detail in the paving is incredible.",
    rating: 5
  },
  {
    name: "Mark Thompson",
    location: "Wimbledon",
    text: "Professional from start to finish. The garden design phase was thorough and they really listened to our vision.",
    rating: 5
  },
  {
    name: "Emily Rose",
    location: "Greenwich",
    text: "Highly recommend for anyone looking for high-end landscaping in London. Our new pergola is the highlight of our home.",
    rating: 5
  }
];

const NEIGHBORHOODS = [
  "Dulwich", "Wimbledon", "Greenwich", "Richmond", "Chelsea", "Hampstead", "Blackheath", "Clapham"
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#77bc1f] rounded-lg flex items-center justify-center text-white font-bold text-xl">
              TF
            </div>
            <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-[#163321]' : 'text-white'}`}>
              TERRA FIRMA
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Services', 'Process', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-semibold hover:text-[#77bc1f] transition-colors ${
                  scrolled ? 'text-slate-600' : 'text-white'
                }`}
              >
                {item}
              </a>
            ))}
            <a 
              href="tel:+442087697321" 
              className="flex items-center gap-2 bg-[#77bc1f] text-white px-5 py-2.5 rounded-full font-bold hover:bg-[#163321] transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              <Phone className="w-4 h-4" />
              020 8769 7321
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={scrolled ? 'text-slate-900' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {['Home', 'Services', 'Process', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-[#163321] border-b border-slate-100 pb-4"
                >
                  {item}
                </a>
              ))}
              <a 
                href="tel:+442087697321" 
                className="flex items-center justify-center gap-3 bg-[#77bc1f] text-white py-4 rounded-xl font-bold text-xl"
              >
                <Phone className="w-6 h-6" />
                Call 020 8769 7321
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=1920&auto=format&fit=crop" 
            alt="Luxury Back Garden with Patio and Lawn" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-white text-sm font-medium">Rated 4.9/5 by London Homeowners</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Transforming Your Garden <br />
              <span className="text-[#aad482]">Before Your Eyes</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-xl">
              Established in 1985, we bring decades of luxury landscaping expertise to London's most beautiful homes. From concept to completion, we create spaces you'll love.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#77bc1f] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#163321] transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center justify-center gap-2">
                Get Your Free Quote
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                View Our Process
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-slate-400 italic">
              <Award className="w-8 h-8" />
              <span>Which? Trusted Trader</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-400 italic">
              <ShieldCheck className="w-8 h-8" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-400 italic">
              <CheckCircle2 className="w-8 h-8" />
              <span>FSC Regulated Timber</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-400 italic">
              <Award className="w-8 h-8" />
              <span>APL Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-[#77bc1f] uppercase tracking-widest mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-[#163321] mb-6">Professional Landscaping Services</h3>
            <p className="text-lg text-slate-600">
              We pride ourselves on having the knowledge and skills to turn any design into a reality, working with each customer to achieve a bespoke end product.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-[#77bc1f]/10 text-[#77bc1f] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#77bc1f] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-[#163321] mb-4">{service.title}</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#77bc1f]">{service.price}</span>
                  <button className="text-[#163321] font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project / Image Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#77bc1f]/10 rounded-[40px] -rotate-2" />
              <img 
                src="https://images.unsplash.com/photo-1584479898061-15742e14f50d?q=80&w=1200&auto=format&fit=crop" 
                alt="Lush Garden Greenery" 
                className="relative rounded-[32px] shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#77bc1f] rounded-full flex items-center justify-center text-white">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Experience</p>
                    <p className="text-xl font-bold text-[#163321]">35+ Years</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#163321] mb-8 leading-tight">
                Sustainable Soft & Hard Landscaping
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We do everything we can to limit our environmental impact, sourcing sustainable materials such as FSC regulated timber and making thoughtful decisions for every project.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Tenacious pursuit of excellence",
                  "Compassionate and ethical service",
                  "Integrity and transparency in all we do",
                  "Solidity and lasting quality"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-6 h-6 bg-[#77bc1f] rounded-full flex items-center justify-center text-white shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="bg-[#163321] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#77bc1f] transition-all shadow-lg">
                Book Your Survey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#163321] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#77bc1f] rounded-full blur-[120px] opacity-10 -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Customers Say</h2>
            <div className="flex justify-center gap-1 text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <p className="text-white/60 text-lg">Trusted by hundreds of homeowners across London</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[32px] relative">
                <Quote className="w-12 h-12 text-[#77bc1f] opacity-20 absolute top-6 right-6" />
                <p className="text-xl italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#77bc1f] rounded-full flex items-center justify-center font-bold text-xl">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <p className="text-[#77bc1f] text-sm">{t.location}, London</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-[#163321] mb-4">Where We Work</h2>
              <p className="text-lg text-slate-600">
                We provide luxury landscaping services across South and West London. Find your neighborhood below to see our local projects.
              </p>
            </div>
            <button className="text-[#77bc1f] font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Areas <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {NEIGHBORHOODS.map((area) => (
              <a 
                key={area} 
                href="#" 
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-[#77bc1f] hover:border-[#77bc1f] transition-all"
              >
                <span className="text-lg font-bold text-[#163321] group-hover:text-white transition-colors">{area}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white p-12 md:p-20 rounded-[48px] shadow-2xl border border-slate-100">
            <h2 className="text-4xl md:text-6xl font-bold text-[#163321] mb-8">Ready to Transform Your Garden?</h2>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Request our brochure or book a free survey today. Our team is ready to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="bg-[#77bc1f] text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-[#163321] transition-all shadow-xl">
                Book Free Survey
              </button>
              <button className="bg-white border-2 border-[#163321] text-[#163321] px-12 py-5 rounded-full font-bold text-xl hover:bg-[#163321] hover:text-white transition-all">
                Request Brochure
              </button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span className="font-bold">020 8769 7321</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span className="font-bold">info@terrafirma.co.uk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#163321] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-[#77bc1f] rounded flex items-center justify-center text-white font-bold">
                  TF
                </div>
                <span className="font-bold text-xl tracking-tight">TERRA FIRMA</span>
              </div>
              <p className="text-white/60 leading-relaxed mb-8">
                Established in 1985, our team is dedicated to providing thoughtful garden designs and transforming your space.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#77bc1f] transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#77bc1f] transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                {['Home', 'Garden Design', 'Landscaping', 'Paving', 'Driveways', 'Timberwork'].map(link => (
                  <li key={link}><a href="#" className="hover:text-[#77bc1f] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Contact Us</h4>
              <ul className="space-y-6 text-white/60">
                <li className="flex gap-4">
                  <MapPin className="w-6 h-6 text-[#77bc1f] shrink-0" />
                  <span>Intrepidus House, 11A Worsley Bridge Road, London, SE26 5BE</span>
                </li>
                <li className="flex gap-4">
                  <Phone className="w-6 h-6 text-[#77bc1f] shrink-0" />
                  <span>020 8769 7321</span>
                </li>
                <li className="flex gap-4">
                  <Mail className="w-6 h-6 text-[#77bc1f] shrink-0" />
                  <span>info@terrafirmalandscapes.co.uk</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8">Opening Hours</h4>
              <ul className="space-y-4 text-white/60">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-white font-medium">08:00 - 17:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white font-medium">Closed</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white font-medium">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
            <p>© 2026 Terra Firma Landscapes London. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookies Policy</a>
              <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Mobile Call Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a 
          href="tel:+442087697321" 
          className="w-16 h-16 bg-[#77bc1f] text-white rounded-full flex items-center justify-center shadow-2xl animate-bounce"
        >
          <Phone className="w-8 h-8" />
        </a>
      </div>
    </div>
  );
}
