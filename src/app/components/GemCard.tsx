import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface GemCardProps {
  name: string;
  rarity: string;
  price: string;
  image: string;
}

export function GemCard({ name, rarity, price, image }: GemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative bg-white border border-border rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-[0_20px_60px_rgba(201,169,97,0.15)]"
    >
      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Image container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary/30">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          fallbackText={name}
        />
        
        {/* Rarity badge */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs text-foreground font-['Montserrat',sans-serif] tracking-wide">{rarity}</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 space-y-3">
        <h3 className="font-['Cormorant_Garamond',serif] tracking-wide text-foreground text-xl">{name}</h3>
        <div className="flex items-center justify-between pt-2">
          <span className="text-primary font-['Montserrat',sans-serif] tracking-wider">{price}</span>
          <motion.div
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ x: 3 }}
          >
            <span className="text-xs text-muted-foreground hover:text-primary cursor-pointer font-['Montserrat',sans-serif] tracking-wide">
              Découvrir →
            </span>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </motion.div>
  );
}