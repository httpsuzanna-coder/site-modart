import React from 'react';
import { motion } from 'motion/react';
import { TimelineItem } from '../types';

interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative py-20">
      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/10 hidden md:block" />

      <div className="space-y-32">
        {items.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col md:flex-row items-center gap-12 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative group overflow-hidden aspect-[4/5] w-full max-w-sm">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border border-black/5" />
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left px-6">
              <span className="text-6xl md:text-8xl font-serif italic text-black/5 mb-4 select-none">
                {item.year}
              </span>
              <h3 className="text-2xl font-serif mb-4 tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-black/60 leading-relaxed max-w-md">
                {item.description}
              </p>
              <div className="mt-8 w-12 h-px bg-black/20" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
