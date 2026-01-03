import React from 'react';
import { motion } from 'motion/react';

interface MineralCardProps {
  name: string;
  type: string;
  price: string;
  image: string;
  description?: string;
}

export function MineralCard({ name, type, price, image, description }: MineralCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-md hover:shadow-xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-['Bodoni_Moda',serif] text-xl text-foreground">{name}</h3>
          </div>
          <p className="text-xs text-primary tracking-widest uppercase">{type}</p>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          )}
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <span className="font-['Bodoni_Moda',serif] text-lg text-primary">{price}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-xs font-medium tracking-wide"
          >
            Détails
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
