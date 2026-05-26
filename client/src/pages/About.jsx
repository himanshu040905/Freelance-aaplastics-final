import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, Eye, Award, CheckCircle, 
  MapPin, ShieldCheck, Factory, Calendar
} from 'lucide-react';

const About = () => {
  const milestones = [
    {
      year: "2012",
      title: "Company Inception",
      desc: "Founded in Noida, Uttar Pradesh, starting with a single manual extrusion machine for LDPE sheeting."
    },
    {
      year: "2015",
      title: "ISO Certification & Multi-Layer Shift",
      desc: "Acquired ISO 9001:2015 status. Upgraded to fully automatic co-extrusion plants for stretch & shrink films."
    },
    {
      year: "2019",
      title: "Capacity Expansion & Exports",
      desc: "Scaled up production to 8,000 tons annually. Commenced supplying packaging rolls to overseas cargo handlers."
    },
    {
      year: "2022",
      title: "Solar Integration & Green Resin Rollout",
      desc: "Integrated a massive rooftop solar plant to fully power Noida units. Introduced certified CPCB biodegradable packaging lines."
    },
    {
      year: "2025",
      title: "NABL Certification & ZED Rating",
      desc: "Established an advanced in-house QC laboratory, securing NABL testing approvals and achieving ZED Bronze status."
    }
  ];

  const certifications = [
    {
      title: "ISO 9001:2015 Certified",
      org: "Quality Management Standard",
      description: "Validates that our manufacturing workflows, raw material checks, and operational tracking meet rigorous international guidelines.",
      status: "Active & Audited"
    },
    {
      title: "CPCB Biodegradable Registry",
      org: "Central Pollution Control Board, India",
      description: "Certified to process plant-based compostable granules (IS/ISO 17088). Our green plastics completely dissolve with zero synthetic residues.",
      status: "Approved Manufacturer"
    },
    {
      title: "NABL Accredited Testing",
      org: "National Accreditation Board for Laboratories",
      description: "Our testing apparatus measures film thickness, tensile strength, dart impact test, and elongation rates under high-standard lab controls.",
      status: "Certified Lab Operations"
    },
    {
      title: "ZED Bronze Rating",
      org: "Ministry of MSME, Govt of India",
      description: "Acknowledges our sustainable commitment toward Zero Defect in product batches and Zero Effect on the surrounding ecology during synthesis.",
      status: "Certified Bronze Status"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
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
            About AA Plastics
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto font-medium"
          >
            A technology-driven packaging manufacturer operating clean, solar-powered plants in Noida, India.
          </motion.p>
        </div>
      </section>

      {/* CORE PROFILE */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Visual Block */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-slate-100 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80" 
                  alt="Polymer production line" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                
                {/* Location Overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 text-white p-4 rounded-xl border border-white/10 flex items-center space-x-3">
                  <MapPin className="h-6 w-6 text-brand-green shrink-0" />
                  <div className="text-left">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Manufacturing Hub</p>
                    <p className="text-sm font-bold">Noida, Uttar Pradesh, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h2 className="text-xs font-bold tracking-widest text-brand-blue uppercase">Corporate Overview</h2>
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                An Industry Standard for Polymers & Woven Packaging
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Incorporated in Noida, India, **AA Plastics Private Limited** has evolved into a key industrial player in flexible polymer sheet and bag extrusion. We pride ourselves on custom tailoring packaging requirements for a broad spectrum of commercial needs.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By maintaining vertical integration—from material compounding to extrusion, customized slitting, printing, and lab testing—we assure our partners of uniform thickness metrics, excellent elongation indices, and swift dispatch times.
              </p>
              
              {/* Mission / Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-3">
                  <div className="inline-flex p-2.5 rounded-lg bg-brand-blue/10 text-brand-blue">
                    <Compass className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Our Mission</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    To deliver zero-defect polymer films that safeguard industrial logistics and keep food freshness intact, while continuously scaling down energy expenditure.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-3">
                  <div className="inline-flex p-2.5 rounded-lg bg-brand-green/10 text-brand-green">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Our Vision</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    To lead India's transition to fully sustainable, plant-based compostable flexible packaging, proving that heavy manufacturing can thrive on green metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE / MILESTONES */}
      <section className="py-24 bg-slate-50 border-y border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-green uppercase">Our History</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">Milestones of Growth</h3>
            <p className="text-slate-500">
              Tracing our path from a local Noida startup to a highly accredited manufacturing powerhouse.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Center spine */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-0.5 bg-slate-200 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex flex-col md:flex-row items-center md:justify-between gap-8 relative ${
                    index % 2 === 0 ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline point */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-slate-950 border-4 border-brand-green hidden md:flex items-center justify-center text-white z-10 shadow-lg" />

                  {/* Content panel */}
                  <div className="w-full md:w-[45%] text-left bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative group hover:shadow-md transition-shadow">
                    <div className="inline-flex items-center space-x-2 text-brand-blue mb-2">
                      <Calendar className="h-4 w-4" />
                      <span className="font-extrabold text-lg text-brand-blue tracking-wide">{milestone.year}</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{milestone.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{milestone.desc}</p>
                  </div>

                  {/* Empty side for layout */}
                  <div className="w-[45%] hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACCREDITATIONS & CERTIFICATIONS */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-blue uppercase">Quality Assurance</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">Certified Excellence</h3>
            <p className="text-slate-500">
              Our packaging is tested and accredited under strict national and international guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left space-y-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex p-3 rounded-xl bg-white text-brand-green border border-slate-100 shadow-sm">
                    <Award className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-green/10 text-brand-green-dark">
                    {cert.status}
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold text-slate-900">{cert.title}</h4>
                  <p className="text-xs text-brand-blue font-semibold uppercase tracking-wider">{cert.org}</p>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
