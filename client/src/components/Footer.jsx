import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, Layers, Award } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute top-0 right-0 -transtion-x-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Brief */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-green flex items-center justify-center">
                <Layers className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-wider block text-white leading-none">
                  AA PLASTICS
                </span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-0.5 block">
                  Pvt. Ltd.
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pt-2">
              Leading manufacturers of premium industrial-grade and food-grade packaging solutions. 
              Committed to engineering high-strength, sustainable, and custom-tailored polymer packaging since inception.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-900 text-brand-green border border-brand-green/20">
                ISO 9001:2015
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-900 text-brand-green border border-brand-green/20">
                CPCB Compliant
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-900 text-brand-green border border-brand-green/20">
                NABL Lab
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-brand-green">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Packaging Products
                </Link>
              </li>
              <li>
                <Link to="/infrastructure" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Manufacturing Facility
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Products List */}
          <div>
            <h3 className="text-white font-bold text-base tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-brand-green">
              Our Products
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Stretch Films</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Shrink Films</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">LDPE / LLDPE Rolls</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Vacuum Bags</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Biodegradable Packaging</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Tarpaulins & HM Rolls</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wider uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-brand-green">
              Head Office
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-brand-green mr-3 mt-0.5 shrink-0" />
                <span>Sector 63, Noida, Uttar Pradesh, 201301, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-brand-green mr-3 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-brand-green mr-3 shrink-0" />
                <a href="mailto:info@aaplastics.in" className="hover:text-white transition-colors">
                  info@aaplastics.in
                </a>
              </li>
              <li className="flex items-center">
                <Clock className="h-5 w-5 text-brand-green mr-3 shrink-0" />
                <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-900 my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {currentYear} AA Plastics Private Limited. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link to="/about" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
            <span className="text-slate-600">CPCB Registration No: CPCB/B-29016/Plastic/2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
