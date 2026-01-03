import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="text-center space-y-5 p-8 rounded-2xl bg-white border border-border hover:border-primary/30 hover:shadow-[0_10px_40px_rgba(201,169,97,0.1)] transition-all duration-500"
    >
      <motion.div
        className="inline-flex p-5 rounded-full bg-primary/5 border border-primary/15"
        whileHover={{ scale: 1.05, rotate: 3 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <Icon className="w-7 h-7 text-primary" />
      </motion.div>
      
      <h3 className="font-['Cormorant_Garamond',serif] text-foreground text-xl">{title}</h3>
      
      <p className="text-sm text-muted-foreground leading-relaxed font-['Montserrat',sans-serif]">
        {description}
      </p>
    </motion.div>
  );
}