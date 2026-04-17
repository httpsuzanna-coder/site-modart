import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface Product {
  id: string;
  name: string;
  category: string;
  colors: { name: string; hex: string; image: string }[];
}

interface ProductGridProps {
  brandName: string;
  year: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ brandName, year }) => {
  const products: Product[] = [
    {
      id: '1',
      name: 'Sac Iconique',
      category: 'Accessoires',
      colors: [
        { name: 'Noir Onyx', hex: '#000000', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80' },
        { name: 'Beige Sable', hex: '#D2B48C', image: 'https://images.unsplash.com/photo-1591366232460-6f5853d3e8f1?w=600&q=80' },
        { name: 'Rouge Passion', hex: '#8B0000', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80' },
      ]
    },
    {
      id: '2',
      name: 'Veste de Tailleur',
      category: 'Prêt-à-porter',
      colors: [
        { name: 'Gris Anthracite', hex: '#36454F', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=600&q=80' },
        { name: 'Bleu Marine', hex: '#000080', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80' },
      ]
    },
    {
      id: '3',
      name: 'Escarpins Bijoux',
      category: 'Souliers',
      colors: [
        { name: 'Argent', hex: '#C0C0C0', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80' },
        { name: 'Or Rose', hex: '#B76E79', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&q=80' },
      ]
    }
  ];

  return (
    <section className="container mx-auto px-6 py-40">
      <div className="flex items-center gap-8 mb-20 border-b border-black/10 pb-4">
        <h2 className="text-4xl font-serif italic">Objets & Coloris</h2>
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-black/40">Catalogue de la Collection</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product; key?: string }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="aspect-square bg-neutral-50 mb-6 overflow-hidden relative border border-black/5">
        <img 
          src={selectedColor.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="text-[9px] uppercase tracking-widest font-bold bg-white px-2 py-1 border border-black/10">
            {product.category}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-serif italic">{product.name}</h3>
          <span className="text-[9px] uppercase tracking-widest font-bold text-black/40">{selectedColor.name}</span>
        </div>

        <div className="flex gap-3">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={cn(
                "w-6 h-6 rounded-full border transition-all duration-300",
                selectedColor.name === color.name ? "border-black scale-110" : "border-transparent hover:scale-105"
              )}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
