import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  ExternalLink, 
  FileText, 
  SlidersHorizontal,
  Zap,
  CheckCircle2,
  Info
} from "lucide-react";

// Curated 20+ realistic industrial packaging items matching AA Plastics' core product catalog
const photos = [
  // Stretch Films (Industrial Packaging)
  {
    id: "manual-stretch-wrap",
    productId: "stretch-films",
    title: "Manual Stretch Wrap Roll",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    description: "High-cling manual stretch film designed for manual pallet wrapping, offering excellent puncture resistance and standard load stability during transit.",
    tags: ["High Cling", "Manual Grade", "100% Recyclable"],
    specs: {
      Thickness: "12 - 23 Microns",
      Width: "450mm / 500mm",
      Material: "Virgin LLDPE",
      CoreSize: "3 inch Paper Core"
    }
  },
  {
    id: "machine-stretch-film",
    productId: "stretch-films",
    title: "Machine Grade Stretch Film",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    description: "High-performance power-stretch film designed for automatic pallet wrapping machinery, offering extreme elongation rates and superior containment force.",
    tags: ["300% Elongation", "Machine Grade", "Puncture Resistant"],
    specs: {
      Thickness: "23 - 29 Microns",
      Width: "500mm to 1000mm",
      Material: "Cast LLDPE",
      CoreSize: "3 inch Heavy Duty Core"
    }
  },
  {
    id: "black-stretch-film",
    productId: "stretch-films",
    title: "Colored Stretch Film (Opaque Black)",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    description: "Opaque colored stretch wrap offering UV protection and product security, hiding high-value cargo from plain view during logistics operations.",
    tags: ["UV Resistant", "Tamper Evident", "Opaque Barrier"],
    specs: {
      Thickness: "20 - 25 Microns",
      Width: "500mm",
      Color: "Opaque Black / Blue",
      Application: "Concealment wrapping"
    }
  },
  {
    id: "mini-stretch-wrap",
    productId: "stretch-films",
    title: "Mini Stretch Film Bundler",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    description: "Compact stretch film rolls suited for quick bundling of pipes, rods, electrical conduits, and small cardboard boxes.",
    tags: ["Easy Bundling", "Handheld Use", "Coreless Available"],
    specs: {
      Thickness: "15 - 20 Microns",
      Width: "75mm / 100mm / 250mm",
      Material: "High Cling LLDPE",
      CoreSize: "1.5 inch Paper Core"
    }
  },

  // Shrink Films (Industrial Packaging)
  {
    id: "pof-shrink-film",
    productId: "shrink-films",
    title: "POF Polyolefin Shrink Film",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    description: "Premium, food-grade polyolefin shrink film that offers high gloss, crystal-clear transparency, and rapid heat response for retail-ready shelf displays.",
    tags: ["Food Contact Safe", "High Gloss", "BPA Free"],
    specs: {
      Thickness: "15 - 25 Microns",
      Type: "Center-folded / Single-wound",
      Shrinkage: "60% - 70% MD/TD",
      Standards: "FDA Compliant"
    }
  },
  {
    id: "ldpe-shrink-hoods",
    productId: "shrink-films",
    title: "LDPE Industrial Shrink Hoods",
    category: "Industrial Packaging",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    description: "Heavy-duty LDPE shrink hoods engineered to stabilize heavy industrial pallet loads, such as glass bottles, bricks, and construction cement bags.",
    tags: ["Heavy Duty", "Weatherproof", "High Force"],
    specs: {
      Thickness: "80 - 150 Microns",
      Width: "Up to 2 meters",
      Material: "LDPE Blend",
      ShrinkTemp: "140°C - 160°C"
    }
  },

  // LDPE / LLDPE Rolls (Industrial Lining & Sheeting)
  {
    id: "ldpe-lining-roll",
    productId: "ldpe-lldpe-rolls",
    title: "LDPE Transparent Lining Roll",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
    description: "Extremely flexible, chemical-resistant Low Density Polyethylene sheeting rolls used as raw material liners or protective overlays in factories.",
    tags: ["Chemical Resistant", "Dustproof", "Waterproof"],
    specs: {
      Thickness: "100 - 250 Microns",
      Width: "Up to 2.5 meters",
      Grade: "100% Virgin Grade",
      Finish: "Smooth Gloss"
    }
  },
  {
    id: "black-construction-sheeting",
    productId: "ldpe-lldpe-rolls",
    title: "Black Construction Underlayment",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
    description: "Heavy-gauge black recycled polyethylene sheeting utilized as concrete floor waterproofing liners, agricultural covers, and general site covers.",
    tags: ["Waterproofing", "Concrete Grade", "Cost Effective"],
    specs: {
      Thickness: "150 - 250 Microns",
      Width: "Up to 4 meters",
      Material: "Recycled PE Compound",
      Color: "Jet Black"
    }
  },
  {
    id: "blue-surface-protect",
    productId: "ldpe-lldpe-rolls",
    title: "Blue Surface Protection Roll",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80",
    description: "Temporary protection sheets for acrylics, glass sheets, and stainless steel surfaces to prevent scratches during assembly and installation.",
    tags: ["Scratch Guard", "Low Tack", "Surface Shield"],
    specs: {
      Thickness: "50 - 120 Microns",
      Width: "1000mm - 1200mm",
      Material: "LLDPE film",
      Color: "Transparent Blue"
    }
  },

  // HM Rolls (Industrial Lining & Sheeting)
  {
    id: "high-tensile-hm",
    productId: "hm-rolls",
    title: "High-Tensile HM-HDPE Roll",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80",
    description: "High Molecular HDPE film rolls offering high structural rigidity and load capacity at incredibly low micron thickness, making it ideal for cost-saving wrapping.",
    tags: ["Paper-Like Stiffness", "High Tensile", "Thin Gauge"],
    specs: {
      Thickness: "8 - 25 Microns",
      Width: "150mm to 1200mm",
      Material: "HM-HDPE",
      CoreSize: "3 inch Paper Core"
    }
  },
  {
    id: "embossed-hm-sheets",
    productId: "hm-rolls",
    title: "Embossed HM Interleaving Sheets",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80",
    description: "Textured non-slip HM film rolls and sheets, custom designed as separator sheets for rubber compounds, metal sheets, and engineering plastics.",
    tags: ["Non-Slip", "Anti-Static", "Interleaving"],
    specs: {
      Thickness: "10 - 20 Microns",
      Width: "200mm to 800mm",
      Finish: "Diamond Embossed",
      Material: "HM-HDPE Compound"
    }
  },

  // BOPP Packaging (Food-Grade & Retail Packaging)
  {
    id: "high-clarity-bopp",
    productId: "bopp-packaging",
    title: "High Clarity BOPP Retail Roll",
    category: "Food-Grade & Retail Packaging",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
    description: "Glasslike transparency BOPP film ideal for premium retail display packaging, confectionery wraps, flowers, and clothing envelope shields.",
    tags: ["Glasslike Clarity", "Moisture Barrier", "Retail Grade"],
    specs: {
      Thickness: "12 - 50 Microns",
      Width: "200mm to 1200mm",
      Material: "Biaxially Oriented PP",
      Treatment: "Corona Treated (One side)"
    }
  },
  {
    id: "pearlized-bopp-roll",
    productId: "bopp-packaging",
    title: "Pearlized BOPP Confectionery Film",
    category: "Food-Grade & Retail Packaging",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
    description: "Opaque pearl-white BOPP film displaying exceptional pearlescent gloss, commonly used as a lamination layer for chocolate wrappers and ice cream tubes.",
    tags: ["Pearlized Finish", "High Gloss", "Excellent Printing"],
    specs: {
      Thickness: "25 - 40 Microns",
      Width: "150mm to 1000mm",
      Material: "Pearlized PP Blend",
      Density: "0.72 g/cm³"
    }
  },
  {
    id: "printed-laminated-pouch",
    productId: "bopp-packaging",
    title: "Multilayer Printed Laminated Roll",
    category: "Food-Grade & Retail Packaging",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
    description: "Printed laminates customized for automated Form-Fill-Seal (FFS) packaging machines, with bright rotogravure colors and high barriers for chips and snacks.",
    tags: ["Multilayer", "Oxygen Barrier", "FFS Compatible"],
    specs: {
      Thickness: "30 - 75 Microns",
      Printing: "Up to 8-color Rotogravure",
      Structure: "BOPP / MET-BOPP / LDPE",
      Application: "Snacks & Dry Fruits"
    }
  },

  // Vacuum Bags (Food-Grade & Retail Packaging)
  {
    id: "pa-pe-vacuum-pouches",
    productId: "vacuum-bags",
    title: "PA/PE Multi-Layer Vacuum Pouch",
    category: "Food-Grade & Retail Packaging",
    image: "https://images.unsplash.com/photo-1547638375-ebf04735d742?auto=format&fit=crop&w=800&q=80",
    description: "High-barrier co-extruded nylon (PA) and polyethylene (PE) vacuum bags engineered to keep frozen meat, seafood, and cheese fresh over long shipping routes.",
    tags: ["Nylon Layer", "Oxygen Seal", "BPA Free"],
    specs: {
      Thickness: "80 - 150 Microns",
      Structure: "PA/PE Co-extrusion",
      Temperature: "-40°C to +100°C",
      Sealability: "Excellent Hermetic Seal"
    }
  },
  {
    id: "anti-static-vacuum-bag",
    productId: "vacuum-bags",
    title: "ESD Anti-Static Vacuum Shielding",
    category: "Food-Grade & Retail Packaging",
    image: "https://images.unsplash.com/photo-1547638375-ebf04735d742?auto=format&fit=crop&w=800&q=80",
    description: "Nylon-reinforced electrostatic discharge (ESD) vacuum bags designed for the moisture-proof, dust-free packaging of sensitive silicon wafers and circuit board assemblies.",
    tags: ["ESD Protection", "Moisture Barrier", "PCB Safe"],
    specs: {
      Thickness: "100 Microns",
      Resistance: "10⁹ to 10¹¹ ohms",
      Material: "PET/PA/PE/Metalized layer",
      Application: "Semiconductor transit"
    }
  },

  // Tarpaulins (Industrial Lining & Sheeting)
  {
    id: "hdpe-woven-tarpaulin",
    productId: "tarpaulins",
    title: "Heavy-Duty Woven HDPE Tarpaulin",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1501707315850-fa07217a5699?auto=format&fit=crop&w=800&q=80",
    description: "Durable, cross-laminated HDPE tarpaulins built to protect freight containers, machinery warehouses, and farm harvests from monsoon rain and wind tears.",
    tags: ["100% Waterproof", "UV Stabilized", "Brass Eyelets"],
    specs: {
      Weight: "250 - 450 GSM",
      Color: "Blue / Orange / Black",
      Eyelets: "Reinforced brass (every 3 ft)",
      Durability: "Heavy-duty outdoor grade"
    }
  },
  {
    id: "light-agri-tarp",
    productId: "tarpaulins",
    title: "Agricultural Poly Tarpaulin",
    category: "Industrial Lining & Sheeting",
    image: "https://images.unsplash.com/photo-1501707315850-fa07217a5699?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight, easy-to-handle tarpaulins designed for covering haystacks, agricultural fertilizer storage, and temporary canopy shades.",
    tags: ["Lightweight", "Water Resistant", "Sun Protection"],
    specs: {
      Weight: "90 - 150 GSM",
      Color: "Silver / Dark Green",
      Material: "HDPE Woven Fabric + LDPE Laminate",
      FlameRetardancy: "Optional grade"
    }
  },

  // Biodegradable Packaging (Sustainable Solutions)
  {
    id: "cpcb-compostable-carry-bags",
    productId: "biodegradable-packaging",
    title: "CPCB Compostable Carry Bag",
    category: "Sustainable Solutions",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=800&q=80",
    description: "100% compostable retail and supermarket vest bags certified by CPCB India. Degrades completely into water, CO₂, and biomass in composting environments.",
    tags: ["CPCB Certified", "ISO 17088 Compliant", "PLA Blend"],
    specs: {
      Thickness: "25 - 50 Microns",
      DegradationTime: "Under 180 days",
      Printability: "Water-based soy inks",
      LoadCapacity: "Up to 10 kg"
    }
  },
  {
    id: "compostable-courier-mailer",
    productId: "biodegradable-packaging",
    title: "Biodegradable E-Commerce Mailer",
    category: "Sustainable Solutions",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=800&q=80",
    description: "Certified bio-based mailing envelopes with robust self-adhesive tamper strips, providing an eco-friendly shipping alternative for e-commerce brands.",
    tags: ["Bio-Based", "Self-Adhesive", "Waterproof"],
    specs: {
      Thickness: "45 - 60 Microns",
      Color: "Eco-Green / Matte Black",
      Material: "PBAT + PLA Compounds",
      Certifications: "OK Compost / CPCB"
    }
  }
];

const categories = [
  "All",
  "Industrial Packaging",
  "Industrial Sheeting",
  "Food-Grade & Retail Packaging",
  "Sustainable Solutions"
];

// Matches categories with specific data structure
const matchesCategory = (itemCategory, selectedCat) => {
  if (selectedCat === "All") return true;
  if (selectedCat === "Industrial Sheeting") {
    return itemCategory === "Industrial Lining & Sheeting" || itemCategory === "Industrial Sheeting";
  }
  return itemCategory === selectedCat;
};

const PhotoGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState(null); // Holds item object for Lightbox modal

  // Reset page position when opening/closing lightbox
  useEffect(() => {
    if (activeItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeItem]);

  // Handle keyboard events inside the lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeItem) return;
      if (e.key === "Escape") {
        setActiveItem(null);
      } else if (e.key === "ArrowRight") {
        handleNextItem();
      } else if (e.key === "ArrowLeft") {
        handlePrevItem();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, selectedCategory, searchQuery]);

  // Memoized filter logic based on Search and Selected Category
  const filteredPhotos = useMemo(() => {
    return photos.filter((item) => {
      const matchCat = matchesCategory(item.category, selectedCategory);
      const matchSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Index of active item in current filtered selection
  const activeIndex = useMemo(() => {
    if (!activeItem) return -1;
    return filteredPhotos.findIndex((item) => item.id === activeItem.id);
  }, [activeItem, filteredPhotos]);

  // Navigate to previous item in lightbox
  const handlePrevItem = () => {
    if (filteredPhotos.length <= 1 || activeIndex === -1) return;
    const prevIndex = (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setActiveItem(filteredPhotos[prevIndex]);
  };

  // Navigate to next item in lightbox
  const handleNextItem = () => {
    if (filteredPhotos.length <= 1 || activeIndex === -1) return;
    const nextIndex = (activeIndex + 1) % filteredPhotos.length;
    setActiveItem(filteredPhotos[nextIndex]);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen relative text-slate-800 pb-20">
      
      {/* Background visual elements */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-40 z-0" />
      <div className="absolute top-[30vh] left-1/4 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[60vh] right-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* PREMIUM HERO HEADER */}
      <section className="relative bg-slate-950 text-white py-36 overflow-hidden z-10">
        <div className="absolute inset-0 grid-pattern-dark pointer-events-none opacity-25" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-slate-800/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700/60 shadow-sm"
          >
            <Zap className="h-3.5 w-3.5 text-blue-400" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-300">
              AA Plastics Quality Showcase
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              Our Visual Portfolio
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Explore our state-of-the-art packaging roll extrusions, high-cling films, and certified compostable solutions engineered for modern manufacturing and global logistics.
          </motion.p>
        </div>
      </section>

      {/* FILTER & SEARCH CONTROL BLOCK */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-xl rounded-2xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          
          {/* Category Tabs (Framer Motion sliding capsule indicator) */}
          <div className="lg:col-span-8 overflow-x-auto flex space-x-1.5 pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    // Clear search focus if switching
                  }}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    isActive ? "text-white" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryHighlight"
                      className="absolute inset-0 bg-slate-900 rounded-xl"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="lg:col-span-4 relative flex items-center">
            <div className="absolute left-4 text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              placeholder="Search roll specs, grades, materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm rounded-xl border border-slate-200/80 bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-slate-400 hover:text-slate-600 transition-colors"
                title="Clear Search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* DYNAMIC PHOTO GRID */}
      <section className="relative z-10 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Results Counter / Filter State */}
        <div className="flex justify-between items-center mb-8 border-b border-slate-200/50 pb-4">
          <div className="flex items-center space-x-2 text-slate-500 text-xs sm:text-sm font-semibold">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <span>
              Showing {filteredPhotos.length} of {photos.length} products
            </span>
          </div>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Clear Search Filter
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white border border-slate-100 rounded-3xl shadow-sm max-w-xl mx-auto space-y-4"
          >
            <div className="h-16 w-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No Portfolio Items Match Your Search</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto">
              Try adjusting your spelling or selecting another category filter above.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
            >
              Reset Filters
            </button>
          </motion.div>
        )}

        {/* Grid Container */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group bg-white rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container with Inner Zoom */}
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transform transition-transform duration-500 ease-out group-hover:scale-108"
                    loading="lazy"
                  />
                  
                  {/* Subtle Lightbox Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-white/95 backdrop-blur px-4 py-2.5 rounded-full flex items-center space-x-2 text-slate-900 text-xs font-extrabold shadow-lg scale-90 group-hover:scale-100 transition-all duration-300">
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Expand Specs</span>
                    </div>
                  </div>

                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-white text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-1.5 rounded-lg">
                    {item.category === "Industrial Lining & Sheeting" ? "Sheeting" : item.category.replace(" Packaging", "")}
                  </div>
                </div>

                {/* Card Content details */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-slate-800 text-sm leading-snug group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag, idx) => (
                      <span 
                        key={idx}
                        className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Action */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                      <Info className="h-3.5 w-3.5 text-slate-300" />
                      <span>Specs Available</span>
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid opening lightbox twice
                        window.location.href = `/contact?product=${item.productId}`;
                      }}
                      className="text-xs font-bold text-slate-800 hover:text-blue-600 flex items-center space-x-1 group/btn"
                    >
                      <span>Quote</span>
                      <ChevronRight className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* PREMIUM DETAILS MODAL / LIGHTBOX */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              transition={{ type: "spring", duration: 0.45 }}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative border border-slate-100 grid grid-cols-1 md:grid-cols-12 h-auto max-h-[92vh] md:max-h-[80vh]"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal content
            >
              
              {/* LEFT COLUMN: Gallery image viewer */}
              <div className="md:col-span-6 relative bg-slate-950 flex items-center justify-center h-72 md:h-full overflow-hidden select-none">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="h-full w-full object-cover object-center max-h-72 md:max-h-full"
                />
                
                {/* Gradient shade on bottom of image */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/70 to-transparent pointer-events-none" />

                {/* Left navigation arrow */}
                {filteredPhotos.length > 1 && (
                  <button
                    onClick={handlePrevItem}
                    className="absolute left-4 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full transition shadow backdrop-blur-sm cursor-pointer z-20 group"
                    title="Previous Product"
                  >
                    <ChevronLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
                  </button>
                )}

                {/* Right navigation arrow */}
                {filteredPhotos.length > 1 && (
                  <button
                    onClick={handleNextItem}
                    className="absolute right-4 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full transition shadow backdrop-blur-sm cursor-pointer z-20 group"
                    title="Next Product"
                  >
                    <ChevronRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                )}

                {/* Bottom index indicator */}
                <div className="absolute bottom-4 left-4 bg-slate-900/60 backdrop-blur-sm text-slate-300 text-xs px-3 py-1.5 rounded-lg z-20">
                  {activeIndex + 1} / {filteredPhotos.length}
                </div>
              </div>

              {/* RIGHT COLUMN: Product detailed technical specs */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[80vh] text-left">
                
                {/* Header Close button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-full transition cursor-pointer z-30"
                  title="Close Lightbox"
                >
                  <X className="h-4.5 w-4.5" />
                </button>

                <div className="space-y-6">
                  {/* Category and Title */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                      {activeItem.category}
                    </span>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-snug">
                      {activeItem.title}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {activeItem.description}
                  </p>

                  {/* Technical Specifications Table */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 flex items-center space-x-1.5">
                      <FileText className="h-3.5 w-3.5 text-slate-300" />
                      <span>Technical Specifications</span>
                    </h4>

                    <div className="bg-slate-50 border border-slate-200/50 rounded-xl overflow-hidden shadow-inner">
                      {Object.entries(activeItem.specs).map(([key, val], idx) => (
                        <div 
                          key={key} 
                          className={`grid grid-cols-12 text-xs py-2.5 px-4 font-semibold ${
                            idx % 2 === 0 ? "bg-white/40" : "bg-transparent"
                          } border-b border-slate-100 last:border-0`}
                        >
                          <div className="col-span-5 text-slate-400 font-bold">{key}</div>
                          <div className="col-span-7 text-slate-700">{val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlight Features Tags */}
                  <div className="flex flex-wrap gap-2">
                    {activeItem.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold px-3 py-1 rounded-lg flex items-center space-x-1"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Quote / Detail Link buttons */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      window.location.href = `/contact?product=${activeItem.productId}`;
                    }}
                    className="flex-grow bg-slate-900 hover:bg-blue-600 text-white font-bold py-3.5 px-6 rounded-xl transition text-xs flex items-center justify-center space-x-2 shadow cursor-pointer"
                  >
                    <span>Request Quotation</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      window.location.href = `/products#${activeItem.productId}`;
                    }}
                    className="sm:px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Catalog Sheet</span>
                  </button>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default PhotoGallery;