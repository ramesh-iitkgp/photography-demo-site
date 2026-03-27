import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Camera, Calendar, Heart, Users, Star, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Menu, X, ChevronRight } from 'lucide-react';
import { useDynamicParams } from './hooks/useDynamicParams';

// --- DYNAMIC PLACEHOLDERS ---
// You can replace this object with data fetched from an API or CMS
const SITE_DATA = {
  companyName: "Hello Click Production",
  tagline: "Preserving every emotion, smile, and moment from your special occasions.",
  heroImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
  about: {
    title: "Capturing Life's Best Moments",
    description: "Be it an engagement, mehendi, sangeet, birthday party, or corporate event — we cover it with equal passion and professionalism. Our event photography is about preserving every emotion, smile, and moment from your special occasions.",
    image: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=2070&auto=format&fit=crop"
  },
  services: [
    {
      id: 1,
      title: "Wedding Photography",
      description: "Telling your unique love story through timeless, romantic, and candid imagery.",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Event Coverage",
      description: "From corporate galas to private parties, we capture the energy and essence of your event.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Portrait Sessions",
      description: "Professional headshots, family portraits, and creative individual sessions.",
      icon: Camera,
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop"
    }
  ],
  portfolio: [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop"
  ],
  testimonials: [
    {
      id: 1,
      name: "Sarah & James",
      event: "Wedding",
      text: "They captured our wedding day perfectly. Every time we look at the photos, we are transported back to those magical moments.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      event: "Corporate Event",
      text: "Professional, unobtrusive, and delivered stunning results for our annual gala. Highly recommended.",
      rating: 5
    },
    {
      id: 3,
      name: "Priya Sharma",
      event: "Engagement",
      text: "The photos are absolutely breathtaking. They made us feel so comfortable and natural during the shoot.",
      rating: 5
    }
  ],
  contact: {
    address: "123 Photography Studio, Creative District, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "hello@helloclickproduction.com"
  },
  social: {
    instagram: "#",
    facebook: "#",
    twitter: "#"
  }
};
// ----------------------------

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function App() {
  const params = useDynamicParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-stone-200">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection('home')}>
              <h1 className={`text-2xl font-serif font-bold tracking-tighter ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
                {params.businessName || SITE_DATA.companyName}
              </h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-stone-400 ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className={`px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-all ${isScrolled ? 'bg-stone-900 text-white hover:bg-stone-800' : 'bg-white text-stone-900 hover:bg-stone-100'}`}
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={isScrolled ? 'text-stone-900' : 'text-white'}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left py-2 text-stone-600 font-medium uppercase tracking-wide text-sm"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full py-3 mt-2 bg-stone-900 text-white rounded-md font-medium uppercase tracking-wide text-sm"
            >
              Book Now
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={SITE_DATA.heroImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tighter mb-6"
          >
            {SITE_DATA.companyName}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-stone-200 font-light max-w-2xl mx-auto mb-10"
          >
            {SITE_DATA.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="px-8 py-4 bg-white text-stone-900 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-stone-100 transition-colors inline-flex items-center group"
            >
              View Portfolio
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="order-2 lg:order-1"
            >
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                  <img 
                    src={SITE_DATA.about.image} 
                    alt="About Us" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-stone-100 p-8 rounded-2xl hidden md:block">
                  <p className="text-4xl font-bold text-stone-900 mb-2">10+</p>
                  <p className="text-sm font-medium text-stone-500 uppercase tracking-wider">Years of<br/>Experience</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="order-1 lg:order-2"
            >
              <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">About Us</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight mb-6 leading-tight">
                {SITE_DATA.about.title}
              </h3>
              <p className="text-lg text-stone-600 leading-relaxed mb-8">
                {SITE_DATA.about.description}
              </p>
              <button 
                onClick={() => scrollToSection('contact')}
                className="pb-2 border-b-2 border-stone-900 text-stone-900 font-medium uppercase tracking-wider hover:text-stone-600 hover:border-stone-600 transition-colors inline-flex items-center group"
              >
                Let's Work Together
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">Photography Services</h3>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {SITE_DATA.services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.id} variants={fadeInUp} className="group cursor-pointer">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm mr-4">
                      <Icon className="w-5 h-5 text-stone-900" />
                    </div>
                    <h4 className="text-xl font-serif font-bold text-stone-900">{service.title}</h4>
                  </div>
                  <p className="text-stone-600 leading-relaxed pl-14">
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16"
          >
            <div className="max-w-2xl mb-6 md:mb-0">
              <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Selected Works</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">Our Portfolio</h3>
            </div>
            <button className="hidden md:inline-flex pb-2 border-b-2 border-stone-900 text-stone-900 font-medium uppercase tracking-wider hover:text-stone-600 hover:border-stone-600 transition-colors items-center group">
              View All Work
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {SITE_DATA.portfolio.map((image, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp} 
                className={`relative overflow-hidden rounded-xl group ${index === 0 || index === 3 ? 'sm:col-span-2 lg:col-span-1 aspect-[4/3] lg:aspect-[3/4]' : 'aspect-[4/3] lg:aspect-[3/4]'}`}
              >
                <img 
                  src={image} 
                  alt={`Portfolio item ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-colors duration-500"></div>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-10 text-center md:hidden">
            <button className="pb-2 border-b-2 border-stone-900 text-stone-900 font-medium uppercase tracking-wider hover:text-stone-600 hover:border-stone-600 transition-colors inline-flex items-center group">
              View All Work
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Kind Words</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">Client Testimonials</h3>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {SITE_DATA.testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={fadeInUp} className="bg-stone-800 p-8 rounded-2xl">
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-stone-300 text-lg leading-relaxed mb-8 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-stone-400">{testimonial.event}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Get In Touch</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight mb-6">Ready to capture your moment?</h3>
              <p className="text-lg text-stone-600 mb-10 max-w-md">
                We'd love to hear about your upcoming event or project. Fill out the form and we'll get back to you shortly.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0 mr-4">
                    <MapPin className="w-5 h-5 text-stone-900" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 mb-1">Studio Location</p>
                    <p className="text-stone-600">{SITE_DATA.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0 mr-4">
                    <Phone className="w-5 h-5 text-stone-900" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 mb-1">Phone</p>
                    <p className="text-stone-600">{SITE_DATA.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0 mr-4">
                    <Mail className="w-5 h-5 text-stone-900" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900 mb-1">Email</p>
                    <p className="text-stone-600">{SITE_DATA.contact.email}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-stone-100"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-stone-700 mb-2">Service Interested In</label>
                  <select id="service" className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow bg-white">
                    <option value="">Select a service...</option>
                    {SITE_DATA.services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                  <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow resize-none" placeholder="Tell us about your event..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-stone-900 text-white rounded-lg font-medium uppercase tracking-wide hover:bg-stone-800 transition-colors">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-serif font-bold text-white tracking-tighter mb-2">{SITE_DATA.companyName}</h2>
              <p className="text-sm">Capturing moments, creating memories.</p>
            </div>
            
            <div className="flex space-x-6 mb-6 md:mb-0">
              <a href={SITE_DATA.social.instagram} className="hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href={SITE_DATA.social.facebook} className="hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href={SITE_DATA.social.twitter} className="hover:text-white transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-stone-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} {SITE_DATA.companyName}. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
