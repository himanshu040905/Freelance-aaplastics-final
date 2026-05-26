import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Zap, Sun, ShieldCheck, 
  ChevronRight, Cog, Settings, Package, Sliders
} from 'lucide-react';

const Infrastructure = () => {
  const [activeStep, setActiveStep] = useState(0);

  const machinery = [
    {
      name: "High-Speed Blow Extrusion Lines",
      count: "4 Fully-Automated Lines",
      specs: "Equipped with internal bubble cooling (IBC) systems ensuring absolute gauge thickness consistency down to +/- 1 micron variance.",
      purpose: "Synthesizes multi-layer stretch, shrink, and LDPE tube films."
    },
    {
      name: "Heavy-Duty Slitter Rewinders",
      count: "3 High-Speed Units",
      specs: "Applies razor/shear-cut slitting for customizable widths ranging from 75mm up to 2.5 meters. Tension control systems prevent roll telescoping.",
      purpose: "Converts parent rolls into precise customer spool sizes."
    },
    {
      name: "Rotogravure & Flexographic Printers",
      count: "Multi-color capabilities",
      specs: "Applies crisp, non-smudge hazard labeling, branding text, or recycling symbols using eco-friendly water/soy-based inks.",
      purpose: "Custom company branding on merchandise HM and BOPP packs."
    },
    {
      name: "NABL QC Laboratory Setup",
      count: "In-house checking suite",
      specs: "Features universal tensile strength testers, digital micrometer gauges, dart drop test towers, and digital moisture balances.",
      purpose: "Ensures batches match ISO standards before dispatch."
    }
  ];

  const steps = [
    {
      title: "Material Formulation",
      subtitle: "Compounding",
      desc: "Blending premium LLDPE granules, tackifiers, anti-static agents, or plant-based cornstarch compostable resins under precise formulation sheets."
    },
    {
      title: "Blown Film Extrusion",
      subtitle: "Multi-Layer Synthesis",
      desc: "Raw granules are heated, melted, and forced through a circular die. Air is injected to inflate a huge bubble column, cooling it uniformly to form uniform films."
    },
    {
      title: "Corona Treatment",
      subtitle: "Surface Activation",
      desc: "Passing the film through high-voltage electrical discharge. This raises surface energy to ensure long-lasting bonding for packaging inks and adhesives."
    },
    {
      title: "Slitting & Rewinding",
      subtitle: "Custom Roll Spooling",
      desc: "Parent film sheets are slit using micro-position knives and spooled onto cardboard cores under automated digital tension control."
    },
    {
      title: "NABL Laboratory Tests",
      desc: "Random sample testing checking dart impact thresholds, elongation at break, standard gauge thickness metrics, and seam sealing strength."
    },
    {
      title: "Packing & Dispatch",
      desc: "Finished spools are bubble wrapped, labeled with tracking barcodes, box-bundled, and palletized for domestic transport or export container dispatch."
    }
  ];

  const photos = [
    { url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80", caption: "Finished stretch spools ready for shipping" },
    { url: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80", caption: "Precision slitting and winding shafts" },
    { url: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80", caption: "High bubble blown extrusion bubble tower" },
    { url: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80", caption: "Automated warehouse dispatch bay" }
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
            Manufacturing Infrastructure
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto font-medium"
          >
            Our clean-energy Noida facility utilizes automated co-extrusion technology to deliver precision packing solutions.
          </motion.p>
        </div>
      </section>

      {/* PLANT STATISTICS */}
      <section className="py-16 bg-slate-50 border-b border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Noida Industrial Unit", desc: "Spanning a massive production yard equipped with multi-tier bubble towers, material siloes, and loading bays.", icon: Cpu },
              { title: "100% Solar-Powered", desc: "Powered entirely by green solar panels, reducing the grid load and saving metric tons of emissions annually.", icon: Sun },
              { title: "15,000 Tons Capacity", desc: "Operating on 24/7 rotational shifts to fulfill massive bulk orders with consistency and speed.", icon: Zap }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm flex items-start space-x-4 text-left">
                <div className="p-3 rounded-xl bg-brand-blue/10 text-brand-blue shrink-0">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{stat.title}</h4>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINERY LIST */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-blue uppercase">Technology & Apparatus</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">Advanced Production Machinery</h3>
            <p className="text-slate-500">
              Investing in high-end machinery allows us to secure tight tolerances and high production speeds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {machinery.map((mach, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-100 p-8 rounded-2xl space-y-4 hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100/50 rounded-bl-full flex items-center justify-center translate-x-2 -translate-y-2 group-hover:bg-brand-blue/5 transition-colors">
                  <Settings className="h-8 w-8 text-slate-300 group-hover:spin-slow" />
                </div>
                
                <div>
                  <span className="text-xs font-bold text-brand-blue uppercase tracking-wider block">{mach.count}</span>
                  <h4 className="text-xl font-bold text-slate-900 mt-1">{mach.name}</h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{mach.specs}</p>
                <div className="flex items-center space-x-2 pt-2 text-xs font-bold text-slate-500 border-t border-slate-200/50">
                  <Package className="h-4 w-4 text-brand-green shrink-0" />
                  <span>Purpose: {mach.purpose}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PROCESS FLOW */}
      <section className="py-24 bg-slate-50 border-y border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-green uppercase">Process Integrity</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">Step-by-Step Production Flow</h3>
            <p className="text-slate-500">
              Click through our manufacturing sequence to see how raw resins are structured into quality products.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Steps Left Selector */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible space-x-2 lg:space-x-0 lg:space-y-2 pb-4 lg:pb-0 scrollbar-none">
              {steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left px-5 py-4 rounded-xl flex items-center justify-between transition-all font-semibold whitespace-nowrap lg:whitespace-normal cursor-pointer ${
                    activeStep === idx
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-sm flex items-center">
                    <span className={`h-6 w-6 rounded-full text-xs font-bold flex items-center justify-center mr-3 ${
                      activeStep === idx ? 'bg-brand-green text-brand-dark' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {idx + 1}
                    </span>
                    {step.title}
                  </span>
                  <ChevronRight className={`h-4 w-4 hidden lg:block ${
                    activeStep === idx ? 'text-brand-green' : 'text-slate-300'
                  }`} />
                </button>
              ))}
            </div>

            {/* Steps Detail Content */}
            <div className="lg:col-span-8 bg-white border border-slate-100 p-8 sm:p-10 rounded-3xl shadow-lg min-h-[250px] flex flex-col justify-between text-left">
              <div className="space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-green-dark">
                  Stage {activeStep + 1} of {steps.length}
                </span>
                <h4 className="text-2xl font-black text-slate-900">{steps[activeStep].title}</h4>
                <p className="text-slate-600 text-base leading-relaxed leading-7">
                  {steps[activeStep].desc}
                </p>
              </div>

              <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 mt-8 pt-4 border-t border-slate-100">
                <ShieldCheck className="h-5 w-5 text-brand-green shrink-0" />
                <span>NABL Accredited and ISO 9001:2015 Quality checkpoints monitored at this stage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SHOWCASE */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-brand-blue uppercase">Visual Gallery</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900">Our Shop Floor</h3>
            <p className="text-slate-500">
              A visual glimpse inside the extrusion bays, winding systems, and quality dispatch area.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {photos.map((photo, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-md aspect-square bg-slate-100 border border-slate-150">
                <img 
                  src={photo.url} 
                  alt={photo.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left" />
                <span className="absolute bottom-4 left-4 right-4 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-snug">
                  {photo.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Infrastructure;
