import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Show } from '../types';
import { cn } from '../lib/utils';

interface ShowCardProps {
  show: Show;
  index: number;
}

export const ShowCard: React.FC<ShowCardProps> = ({ show, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 4) * 0.1 }}
      className="group relative aspect-[3/4] overflow-hidden bg-neutral-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/show/${show.id}`} className="block w-full h-full">
        <img 
          src={show.coverImage} 
          alt={`${show.brandName} ${show.season} ${show.year}`}
          className={cn(
            "w-full h-full object-cover transition-transform duration-1000 ease-out",
            isHovered ? "scale-105" : "scale-100"
          )}
          referrerPolicy="no-referrer"
        />
        
        <div className={cn(
          "absolute inset-0 bg-black/20 transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )} />

        <div className="absolute bottom-0 left-0 w-full p-6 text-white transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-1 opacity-80">
                {show.season} {show.year}
              </p>
              <h3 className="text-2xl font-serif italic leading-none">
                {show.brandName}
              </h3>
            </div>
          </div>
        </div>
      </Link>

      <button 
        onClick={(e) => {
          e.preventDefault();
          setIsFavorite(!isFavorite);
        }}
        className={cn(
          "absolute top-6 right-6 p-2 rounded-full transition-all duration-300",
          isFavorite ? "bg-white text-red-500" : "bg-black/20 text-white hover:bg-white hover:text-black",
          isHovered || isFavorite ? "opacity-100 scale-100" : "opacity-0 scale-90"
        )}
      >
        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
      </button>
    </motion.div>
  );
};
