import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { MOCK_BRANDS } from '../data';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const sortedBrands = useMemo(() => {
    return [...MOCK_BRANDS]
      .filter(brand => brand.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery]);

  // Group brands by first letter
  const groupedBrands = useMemo(() => {
    const groups: { [key: string]: typeof MOCK_BRANDS } = {};
    sortedBrands.forEach(brand => {
      const firstLetter = brand.name[0].toUpperCase();
      if (!groups[firstLetter]) groups[firstLetter] = [];
      groups[firstLetter].push(brand);
    });
    return groups;
  }, [sortedBrands]);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <main className="pt-32 pb-40">
      <section className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10vw] md:text-[6vw] leading-[0.85] font-serif italic tracking-tighter mb-8"
          >
            The Fashion <br /> Directory.
          </motion.h1>
          
          <div className="relative w-full max-w-md mt-12">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-black/40" size={18} />
            <input 
              type="text" 
              placeholder="RECHERCHER UNE MAISON..."
              className="w-full pl-8 py-2 bg-transparent border-b border-black/10 focus:border-black outline-none text-[10px] uppercase tracking-widest transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Alphabetical Navigation */}
        <div className="flex flex-wrap gap-4 mb-20 border-y border-black/5 py-4 overflow-x-auto no-scrollbar">
          {alphabet.map(letter => (
            <a 
              key={letter} 
              href={`#section-${letter}`}
              className={`text-[10px] font-bold tracking-widest hover:text-black transition-colors ${groupedBrands[letter] ? 'text-black' : 'text-black/20 pointer-events-none'}`}
            >
              {letter}
            </a>
          ))}
        </div>

        {/* Brands Grid - 3 Columns */}
        <div className="space-y-32">
          {(Object.entries(groupedBrands) as [string, typeof MOCK_BRANDS][]).map(([letter, brands]) => (
            <div key={letter} id={`#section-${letter}`} className="scroll-mt-32">
              <div className="flex items-baseline gap-8 mb-12 border-b border-black/10 pb-4">
                <span className="text-6xl font-serif italic text-black/20">{letter}</span>
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-black/40">{brands.length} Maisons</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20">
                {brands.map((brand, index) => (
                  <motion.div
                    key={brand.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index % 3) * 0.1 }}
                    className="group"
                  >
                    <Link to={`/brand/${brand.id}`} className="block">
                      <div className="aspect-[4/5] bg-neutral-50 mb-8 overflow-hidden relative border border-black/5 flex items-center justify-center p-12">
                        <img 
                          src={brand.logo} 
                          alt={brand.name}
                          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-1000 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                        <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <span className="text-[9px] uppercase tracking-widest font-bold bg-white px-3 py-1 border border-black/10">Explorer l'archive</span>
                        </div>
                      </div>
                      <h3 className="text-3xl font-serif italic mb-2 group-hover:opacity-50 transition-opacity">{brand.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold">
                        Fondée en {brand.founded} • {brand.headquarters}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
