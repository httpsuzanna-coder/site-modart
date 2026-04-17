import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_BRANDS } from '../data';

export const BrandList = () => {
  return (
    <main className="pt-32 pb-40">
      <section className="container mx-auto px-6">
        <div className="max-w-4xl mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[12vw] md:text-[8vw] leading-[0.85] font-serif italic tracking-tighter mb-8"
          >
            The <br /> Houses.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm md:text-base text-black/60 max-w-md leading-relaxed uppercase tracking-widest"
          >
            Découvrez l'histoire et l'univers des plus grandes maisons de couture.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_BRANDS.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/brand/${brand.id}`} className="block">
                <div className="aspect-square bg-neutral-50 mb-8 overflow-hidden relative border border-black/5 flex items-center justify-center p-12">
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                </div>
                <h3 className="text-3xl font-serif italic mb-2">{brand.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold">
                  Fondée en {brand.founded} • {brand.headquarters}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};
