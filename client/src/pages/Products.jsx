import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { productsData } from '../data/productsData';
import { Check, Info, ArrowRight, ListChecks, Table } from 'lucide-react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }
  }, [location]);

  const categories = [
    'All',
    'Industrial Packaging',
    'Industrial Sheeting',
    'Food-Grade & Retail Packaging',
    'Sustainable Solutions'
  ];

  const filteredProducts =
    selectedCategory === 'All'
      ? productsData
      : productsData.filter(
          (p) =>
            p.category === selectedCategory ||
            (selectedCategory === 'Industrial Sheeting' &&
              p.category === 'Industrial Lining & Sheeting')
        );

  // 🔥 GROUPING LOGIC
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HEADER */}
      <section className="relative bg-slate-950 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20" />
        <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold"
          >
            Our Product Catalog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg text-slate-300"
          >
            Custom-engineered packaging solutions for modern industries.
          </motion.p>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="sticky top-[70px] z-40 bg-white border-b py-4">
        <div className="max-w-7xl mx-auto flex space-x-2 overflow-x-auto px-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto space-y-20 px-4">

          <AnimatePresence>
            {Object.entries(groupedProducts).map(([category, items]) => (
              <div key={category} className="space-y-10">

                {/* CATEGORY HEADER */}
                <div>
                  <h2 className="text-3xl font-bold">{category}</h2>
                  <div className="h-1 w-16 bg-blue-600 mt-2 rounded"></div>
                </div>

                {/* PRODUCTS */}
                {items.map((product) => (
                  <motion.div
                    key={product.id}
                    id={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow grid lg:grid-cols-12"
                  >
                    
                    {/* IMAGE */}
                    <div className="lg:col-span-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="lg:col-span-7 p-6 space-y-6">

                      <div>
                        <h3 className="text-2xl font-bold">{product.name}</h3>
                        <p className="text-green-600 text-sm font-semibold">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-gray-600">{product.description}</p>

                      {/* FEATURES */}
                      <div>
                        <h4 className="font-semibold mb-2">Key Advantages</h4>
                        {product.features.map((f, i) => (
                          <p key={i} className="text-sm">✔ {f}</p>
                        ))}
                      </div>

                      {/* APPLICATIONS */}
                      <div>
                        <h4 className="font-semibold mb-2">Applications</h4>
                        {product.applications.map((a, i) => (
                          <p key={i} className="text-sm">• {a}</p>
                        ))}
                      </div>

                      {/* SPECS */}
                      <div>
                        <h4 className="font-semibold mb-2">Specifications</h4>
                        {Object.entries(product.specifications).map(([k, v]) => (
                          <p key={k} className="text-sm">
                            <b>{k}</b>: {v}
                          </p>
                        ))}
                      </div>

                      <Link
                        to={`/contact?product=${product.id}`}
                        className="inline-block bg-black text-white px-5 py-2 rounded"
                      >
                        Get Quote →
                      </Link>

                    </div>
                  </motion.div>
                ))}

              </div>
            ))}
          </AnimatePresence>

        </div>
      </section>
    </div>
  );
};

export default Products;