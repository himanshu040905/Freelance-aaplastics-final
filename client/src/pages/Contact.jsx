import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { productsData } from '../data/productsData';

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Pre-select product if specified in URL params
  useEffect(() => {
    const productParam = searchParams.get('product');
    if (productParam) {
      const match = productsData.find(
        p => p.id === productParam || p.name === productParam
      );
      if (match) {
        setFormData(prev => ({
          ...prev,
          product: match.name,
          message: `Hello, I would like to request a price quotation and product specifications brochure for the ${match.name}.`
        }));
      }
    }
  }, [searchParams]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      newErrors.phone = 'Phone number should be at least 8 digits';
    }

    if (!formData.message.trim()) newErrors.message = 'Please input your requirements or enquiry details';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API call since database backend was skipped
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        product: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* HEADER SECTION */}
      <section className="relative bg-slate-950 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 grid-pattern-dark pointer-events-none opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-blue/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          >
            Contact Our Sales Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto font-medium"
          >
            Get customized volume pricing quotes, NABL test certificates, and sample film cuts.
          </motion.p>
        </div>
      </section>

      {/* CORE INFORMATION AND FORM */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Cards Side (4 Cols) */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Corporate Details</h3>
              
              {[
                { title: "Physical Plant", value: "Sector 63, Noida, Uttar Pradesh, 201301, India", icon: MapPin },
                { title: "Direct Lines", value: "+91 98765 43210 / +91 120 456789", icon: Phone },
                { title: "Electronic Mail", value: "info@aaplastics.in / sales@aaplastics.in", icon: Mail },
                { title: "Operational Hours", value: "Mon - Sat: 9:00 AM - 6:00 PM (Closed Sundays)", icon: Clock }
              ].map((info, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-brand-blue/10 text-brand-blue shrink-0">
                    <info.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{info.title}</h4>
                    <p className="text-slate-800 text-sm font-bold mt-1 leading-relaxed">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form & Map Side (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl text-left relative overflow-hidden">
                
                <AnimatePresence mode="wait">
                  {!submitSuccess ? (
                    <motion.form 
                      id="contact-form"
                      key="contact-form"
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h3 className="text-2xl font-black text-slate-900 mb-2">Request quotation</h3>
                      <p className="text-slate-500 text-sm mb-6">Submit your packaging dimensions, micron thickness requirements, and monthly volume.</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Name Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Contact Person Name</label>
                          <input 
                            type="text" 
                            name="name"
                            placeholder="e.g. Rahul Sharma"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                              errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                            }`}
                          />
                          {errors.name && (
                            <p className="flex items-center text-xs text-red-500 font-semibold mt-1">
                              <AlertCircle className="h-3.5 w-3.5 mr-1" />
                              {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                          <input 
                            type="email" 
                            name="email"
                            placeholder="e.g. business@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                              errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                            }`}
                          />
                          {errors.email && (
                            <p className="flex items-center text-xs text-red-500 font-semibold mt-1">
                              <AlertCircle className="h-3.5 w-3.5 mr-1" />
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Phone Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Contact Number</label>
                          <input 
                            type="tel" 
                            name="phone"
                            placeholder="e.g. +91 99887 76655"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                              errors.phone ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                            }`}
                          />
                          {errors.phone && (
                            <p className="flex items-center text-xs text-red-500 font-semibold mt-1">
                              <AlertCircle className="h-3.5 w-3.5 mr-1" />
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        {/* Product Dropdown */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Selected Product (Optional)</label>
                          <select 
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                          >
                            <option value="">Select a Product</option>
                            {productsData.map(p => (
                              <option key={p.id} value={p.name}>{p.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message Input */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Detailed Message / Enquiry Specifications</label>
                        <textarea 
                          name="message"
                          rows="4"
                          placeholder="Please mention details like width (mm), thickness (micron), quantity, and application..."
                          value={formData.message}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                            errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-brand-blue'
                          }`}
                        />
                        {errors.message && (
                          <p className="flex items-center text-xs text-red-500 font-semibold mt-1">
                            <AlertCircle className="h-3.5 w-3.5 mr-1" />
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Submit Trigger */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center px-6 py-4 font-bold rounded-xl bg-slate-900 hover:bg-brand-blue text-white disabled:bg-slate-400 transition-colors cursor-pointer group"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center">
                            <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Sending Enquiry...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center">
                            Send Enquiry
                            <Send className="h-4 w-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success-card"
                      className="text-center py-10 space-y-6 flex flex-col items-center justify-center"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shadow-inner">
                        <CheckCircle2 className="h-12 w-12" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-slate-900">Enquiry Received Successfully!</h3>
                        <p className="text-slate-500 text-sm max-w-md">
                          Thank you for contacting AA Plastics. Our Noida sales representative will review your custom specifications and reply via email or call within 2-4 business hours.
                        </p>
                      </div>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:text-slate-900 transition-colors text-sm"
                      >
                        Submit Another Requirement
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Map block */}
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg h-96 relative">
                <iframe 
                  title="AA Plastics Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.20456102196!2d77.3789498!3d28.6282229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce54ab23631bb%3A0xe54e6dfcc6f5ba5d!2sSector%2063%2C%20Noida%2C%20Uttar%20Pradesh%2C%20India!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125 brightness-95 opacity-90"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
