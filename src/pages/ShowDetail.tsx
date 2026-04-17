import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, User, Heart, Share2, ShieldCheck, Grid, Package } from 'lucide-react';
import { MOCK_SHOWS } from '../data';
import { AuthenticitySection } from '../components/AuthenticitySection';
import { ProductGrid } from '../components/ProductGrid';

export const ShowDetail = () => {
  const { id } = useParams();
  const show = MOCK_SHOWS.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!show) return <div className="pt-40 text-center">Show not found</div>;

  return (
    <main className="pt-24 pb-40">
      {/* Header Info */}
      <section className="container mx-auto px-6 mb-20">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold mb-12 hover:opacity-50 transition-opacity">
          <ArrowLeft size={14} /> Retour aux archives
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/40 mb-4"
            >
              {show.season} {show.year}
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-9xl font-serif italic tracking-tighter mb-8"
            >
              {show.brandName}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm text-black/60 leading-relaxed max-w-md"
            >
              {show.description}
            </motion.p>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-black/10 pt-8">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold flex items-center gap-2">
                <User size={10} /> Designer
              </span>
              <p className="text-xs uppercase tracking-widest font-medium">{show.designer}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold flex items-center gap-2">
                <MapPin size={10} /> Lieu
              </span>
              <p className="text-xs uppercase tracking-widest font-medium">{show.location}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold flex items-center gap-2">
                <Calendar size={10} /> Date
              </span>
              <p className="text-xs uppercase tracking-widest font-medium">{show.date}</p>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <button className="p-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors">
                <Heart size={16} />
              </button>
              <button className="p-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors">
                <Share2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      {show.videoUrl && (
        <section className="mb-32">
          <div className="aspect-video w-full bg-neutral-100 relative group overflow-hidden">
            <video 
              src={show.videoUrl} 
              className="w-full h-full object-cover"
              controls
              muted
              loop
            />
          </div>
        </section>
      )}

      {/* Looks Gallery */}
      <section className="container mx-auto px-6 mb-40">
        <div className="flex items-center gap-8 mb-20 border-b border-black/10 pb-4">
          <h2 className="text-4xl font-serif italic">La Collection</h2>
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-black/40">{show.images.length} Looks</span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {show.images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="aspect-[3/4] overflow-hidden bg-neutral-50 group cursor-zoom-in"
            >
              <img 
                src={img} 
                alt={`Look ${i + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product Grid - Objects & Colors */}
      <ProductGrid brandName={show.brandName} year={show.year} />

      {/* Authenticity Section */}
      {show.authenticity && (
        <AuthenticitySection 
          info={show.authenticity} 
          brandName={show.brandName}
          period={`${show.season} ${show.year}`}
        />
      )}

      {/* Brand CTA */}
      <section className="container mx-auto px-6 mt-40 pt-20 border-t border-black/5 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/40 mb-6 block">Explorer plus</span>
        <Link 
          to={`/brand/${show.brandId}`}
          className="text-5xl md:text-7xl font-serif italic hover:opacity-50 transition-opacity"
        >
          Tout sur {show.brandName}
        </Link>
      </section>
    </main>
  );
};
