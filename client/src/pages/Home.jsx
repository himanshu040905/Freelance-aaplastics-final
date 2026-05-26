import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, ShieldCheck, Sun, Recycle, 
  Award, FlaskConical, CheckCircle2, ChevronRight,
  TrendingUp, Users, Factory, Zap 
} from 'lucide-react';
import { productsData } from '../data/productsData';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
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

const Home = () => {
  // Select top 3 products for preview
  const featuredProducts = productsData.slice(0, 3);

  const stats = [
    { value: "15k+", label: "Tons Annual Output", icon: Factory },
    { value: "500+", label: "Enterprise Clients", icon: Users },
    { value: "100%", label: "Solar-Powered Plant", icon: Sun },
    { value: "10+", label: "NABL Quality Tests", icon: FlaskConical }
  ];

  const valueProps = [
    {
      title: "Solar-Powered Manufacturing",
      description: "Our Noida manufacturing plant runs 100% on renewable solar energy, offsetting carbon footprints.",
      icon: Sun,
      color: "text-amber-500 bg-amber-500/10"
    },
    {
      title: "CPCB & NABL Compliant",
      description: "Fully registered under Central Pollution Control Board guidelines with in-house NABL certified testing.",
      icon: ShieldCheck,
      color: "text-emerald-500 bg-emerald-500/10"
    },
    {
      title: "Sustainable Products",
      description: "Offering certified 100% compostable and biodegradable packaging to promote green corporate practices.",
      icon: Recycle,
      color: "text-teal-500 bg-teal-500/10"
    },
    {
      title: "Premium Tensile Strength",
      description: "Multi-layer co-extrusion technology yields thin films with extreme durability and load-bearing strength.",
      icon: Zap,
      color: "text-blue-500 bg-blue-500/10"
    }
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 py-24 text-white overflow-hidden">
        {/* Animated grid pattern overlay */}
        <div className="absolute inset-0 grid-pattern-dark pointer-events-none opacity-30" />
        
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-brand-green/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text block */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-brand-green">
                <span className="flex h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                <span>Noida-based Global Manufacturing Unit</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Reliable Packaging Solutions for <br />
                <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
                  Modern Industries
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-xl">
                AA Plastics Private Limited manufactures high-strength industrial and food-grade packaging rolls, bags, and compostable films custom-engineered for global brands.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-bold rounded-xl bg-brand-green text-brand-dark hover:bg-brand-green-dark hover:text-white transition-all duration-300 shadow-lg shadow-brand-green/15 hover:scale-[1.02]"
                >
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-bold rounded-xl bg-slate-900 text-white border border-slate-800 hover:bg-slate-800 hover:border-slate-700 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>

            {/* Graphic card side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-slate-900 to-slate-950 p-8 rounded-2xl border border-white/10 shadow-2xl overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-green/20 rounded-full blur-2xl group-hover:bg-brand-green/30 transition-all" />
                
                <h3 className="text-xl font-bold mb-4 text-white">Quality Certifications</h3>
                <div className="space-y-4">
                  {[
                    { title: "ISO 9001:2015 Certified", desc: "International standard for Quality Management Systems." },
                    { title: "CPCB Eco-Registration", desc: "Certified compostable packaging manufacturers." },
                    { title: "NABL Laboratory Tested", desc: "Rigorous checking for tear & elongation parameters." },
                    { title: "ZED Bronze Rating", desc: "Zero Defect Zero Effect environmental production." }
                  ].map((cert, index) => (
                    <div key={index} className="flex items-start space-x-3 bg-white/5 p-3 rounded-lg border border-white/5">
                      <Award className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">{cert.title}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{cert.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-slate-900 text-white py-12 border-y border-slate-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="inline-flex p-2.5 rounded-lg bg-white/5 text-brand-green mb-1">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{stat.value}</div>
                <div className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-slate-50 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Image mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square bg-slate-200 border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80" 
                  alt="Industrial extrusion machine" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/20" />
              </div>
              {/* Badge overlay */}
              <div className="absolute -bottom-6 -right-6 bg-slate-950 text-white p-6 rounded-2xl border border-white/10 shadow-2xl max-w-xs hidden sm:block">
                <p className="text-2xl font-black text-brand-green">15+</p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">Years of Manufacturing Excellence</p>
              </div>
            </div>

            {/* Content text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h2 className="text-xs font-bold tracking-widest text-brand-blue uppercase">Who We Are</h2>
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Engineering High-Performance Polymers & Sustainable Packing Solutions
              </h3>
              <p className="text-slate-600 leading-relaxed">
                AA Plastics Private Limited has built a stellar reputation as a dedicated manufacturer of flexible industrial and food-grade plastic films. Based in Noida, Uttar Pradesh, our modern extrusion units synthesize advanced polymer configurations to serve warehouse logistics, food packaging, and consumer merchandise sectors.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Extrusion up to 3-Layer structures",
                  "Biodegradable plant-based resin synthesis",
                  "Dedicated in-house NABL certified QC lab",
                  "Customized dimension & thickness slit rolls"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-2.5">
                    <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0" />
                    <span className="text-sm font-semibold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center text-brand-blue font-bold hover:text-blue-700 group text-base"
                >
                  Learn More About Our Journey
                  <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / VALUE PROPS */}
      <section className="py-24 bg-white relative z-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-green uppercase">Why Partner With Us</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">
              State-of-the-Art Technology Meets Sustainable Operations
            </h3>
            <p className="text-slate-500">
              We align our manufacturing scale with active ecological responsibility. Every roll we extrude is backed by stringent testing and green energy power.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, index) => (
              <div key={index} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
                <div className={`inline-flex p-3 rounded-xl ${prop.color} group-hover:scale-110 transition-transform duration-200`}>
                  <prop.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{prop.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SHOWCASE */}
      <section className="py-24 bg-slate-900 text-white relative z-20 overflow-hidden">
        {/* Subtle decorative shapes */}
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-4 text-left">
              <h2 className="text-xs font-bold tracking-widest text-brand-green uppercase">Product Categories</h2>
              <h3 className="text-3xl sm:text-4xl font-black text-white">Engineered for Demanding Applications</h3>
            </div>
            <div>
              <Link
                to="/products"
                className="inline-flex items-center text-brand-green font-bold hover:text-emerald-400 group text-sm sm:text-base border border-brand-green/20 bg-slate-950 px-5 py-2.5 rounded-xl hover:border-brand-green transition-all"
              >
                View Full Product Catalog
                <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-green/30 hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
              >
                <div className="h-56 relative overflow-hidden bg-slate-850">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-brand-green transition-colors">{product.name}</h4>
                    <p className="text-slate-400 text-xs font-semibold">{product.tagline}</p>
                    <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">{product.description}</p>
                  </div>
                  
                  <div className="pt-2 border-t border-slate-800">
                    <Link
                      to={`/products#${product.id}`}
                      className="inline-flex items-center text-brand-green font-semibold hover:text-white text-xs group"
                    >
                      Specifications
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY CALLOUT */}
      <section className="py-20 bg-gradient-to-r from-emerald-950 to-slate-950 text-white relative z-20 border-t border-emerald-900/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-brand-green mb-2">
            <Recycle className="h-10 w-10 animate-spin-slow" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Our Green Initiative: Solar-Powered Production</h2>
          <p className="text-base sm:text-lg text-emerald-200/80 max-w-3xl mx-auto leading-relaxed">
            At AA Plastics, we believe manufacturing volume should not come at the expense of our environment. Our state-of-the-art Noida facility harnesses clean solar energy, drastically reducing ecological damage. Combined with our CPCB-compliant biodegradable resins, we help our partners hit their strict sustainability guidelines.
          </p>
          <div className="pt-4">
            <Link
              to="/infrastructure"
              className="inline-flex items-center px-6 py-3 text-sm font-bold rounded-xl bg-brand-green text-brand-dark hover:bg-emerald-400 transition-colors"
            >
              Tour Our Green Facility
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
