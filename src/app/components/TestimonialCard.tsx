import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export function TestimonialCard({ name, role, content, rating }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white border border-border rounded-2xl p-8 space-y-5 hover:border-primary/40 hover:shadow-[0_10px_40px_rgba(201,169,97,0.1)] transition-all duration-500"
    >
      {/* Rating stars */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'text-primary fill-primary' : 'text-muted'
            }`}
          />
        ))}
      </div>
      
      {/* Content */}
      <p className="text-muted-foreground font-['Montserrat',sans-serif] leading-relaxed text-[15px]">
        "{content}"
      </p>
      
      {/* Author */}
      <div className="pt-4 border-t border-border/50">
        <p className="text-foreground font-['Cormorant_Garamond',serif] text-lg">{name}</p>
        <p className="text-xs text-muted-foreground font-['Montserrat',sans-serif] tracking-wide mt-1">{role}</p>
      </div>
    </motion.div>
  );
}