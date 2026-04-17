import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Info, ZoomIn } from 'lucide-react';
import { AuthenticityInfo } from '../types';

interface AuthenticitySectionProps {
  info: AuthenticityInfo;
  brandName: string;
  period: string;
}

export const AuthenticitySection: React.FC<AuthenticitySectionProps> = ({ info, brandName, period }) => {
  return (
    <section className="py-32 bg-neutral-50 border-y border-black/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="w-full md:w-1/3">
            <div className="sticky top-32">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="text-black" size={24} strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-black">Guide d'Authenticité</span>
              </div>
              <h2 className="text-4xl font-serif italic mb-8 leading-tight">
                Vérifier une pièce <br /> {brandName} {period}
              </h2>
              <p className="text-sm text-black/60 leading-relaxed mb-8">
                {info.description}
              </p>
              
              <div className="space-y-6">
                {info.keyFeatures.map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black/20 shrink-0" />
                    <p className="text-xs uppercase tracking-widest leading-relaxed font-medium">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-white border border-black/5 rounded-sm">
                <div className="flex gap-3 items-start">
                  <Info size={16} className="text-black/40 shrink-0 mt-0.5" />
                  <p className="text-[10px] leading-relaxed text-black/60 uppercase tracking-widest">
                    Note : Ce guide est fourni à titre informatif pour aider les collectionneurs. 
                    En cas de doute, consultez un expert certifié.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="aspect-square bg-white p-4 border border-black/5 relative group overflow-hidden">
                  <img 
                    src={info.labelImage} 
                    alt="Étiquette d'époque" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={14} />
                  </div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-black/40 text-center">L'Étiquette de Griffe</p>
              </div>

              <div className="space-y-4">
                <div className="aspect-square bg-white p-4 border border-black/5 relative group overflow-hidden">
                  <img 
                    src={info.stitchingImage} 
                    alt="Détail des coutures" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={14} />
                  </div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-black/40 text-center">Finition des Coutures</p>
              </div>

              <div className="space-y-4 md:col-span-2">
                <div className="aspect-[21/9] bg-white p-4 border border-black/5 relative group overflow-hidden">
                  <img 
                    src={info.liningImage} 
                    alt="Doublure et détails internes" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={14} />
                  </div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-black/40 text-center">Doublure & Détails Internes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
