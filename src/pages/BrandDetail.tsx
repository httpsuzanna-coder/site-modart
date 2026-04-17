import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_BRANDS, MOCK_SHOWS } from '../data';

export const BrandDetail = () => {
  const { id } = useParams();
  const brand = MOCK_BRANDS.find(b => b.id === id);
  
  const brandShows = useMemo(() => {
    return MOCK_SHOWS
      .filter(s => s.brandId === id)
      .sort((a, b) => b.year - a.year);
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!brand) return <div className="pt-40 text-center">Brand not found</div>;

  return (
    <main className="pt-24 pb-40">
      {/* Brand Hero */}
      <section className="container mx-auto px-6 mb-32">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="w-full md:w-1/3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square w-full max-w-xs mx-auto overflow-hidden bg-neutral-50 p-8 flex items-center justify-center border border-black/5"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="w-full h-full object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
          
          <div className="w-full md:w-2/3">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-serif italic tracking-tighter mb-6"
            >
              {brand.name}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-base text-black/70 leading-relaxed mb-8 font-light max-w-2xl"
            >
              {brand.description}
            </motion.p>
            
            <div className="grid grid-cols-3 gap-8 border-t border-black/10 pt-8">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold block mb-1">Fondation</span>
                <p className="text-xs uppercase tracking-widest font-medium">{brand.founded}</p>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold block mb-1">Siège</span>
                <p className="text-xs uppercase tracking-widest font-medium">{brand.headquarters}</p>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold block mb-1">Directeur Artistique</span>
                <p className="text-xs uppercase tracking-widest font-medium">{brand.currentDesigner}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Archive - Chronological Phrases with Images */}
      <section className="container mx-auto px-6">
        <div className="flex items-center gap-8 mb-20 border-b border-black/10 pb-4">
          <h2 className="text-4xl font-serif italic">Archive des Collections</h2>
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-black/40">{brandShows.length} Défilés</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-24">
          {brandShows.map((show, index) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group"
            >
              <Link to={`/show/${show.id}`} className="block">
                <div className="aspect-[3/4] overflow-hidden bg-neutral-100 mb-6 relative">
                  <img 
                    src={show.coverImage} 
                    alt={show.season}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-serif italic">{show.year}</span>
                    <span className="text-[9px] uppercase tracking-widest font-bold text-black/40">{show.season}</span>
                  </div>
                  <p className="text-xs uppercase tracking-[0.15em] leading-relaxed font-medium group-hover:opacity-50 transition-opacity">
                    Une vision {show.year % 2 === 0 ? 'architecturale' : 'fluide'} de la silhouette {show.brandName}, redéfinissant les codes du luxe.
                  </p>
                  <div className="pt-2">
                    <span className="text-[9px] uppercase tracking-widest font-bold border-b border-black/20 pb-0.5 group-hover:border-black transition-colors">Explorer la collection</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};
