import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
  light?: boolean;
}
export function SectionHeading({ 
  title, 
  subtitle, 
  className, 
  centered = true,
  light = false 
}: SectionHeadingProps) {
  return (
    <div className={cn(
      "mb-12 md:mb-16 space-y-4", 
      centered && "text-center",
      className
    )}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-serif font-bold tracking-tight",
          light ? "text-white" : "text-dark"
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className={cn("w-16 h-1 mb-4", light ? "bg-gold" : "bg-gold")} />
          <p className={cn(
            "text-lg md:text-xl max-w-2xl mx-auto leading-relaxed",
            light ? "text-gray-300" : "text-muted-foreground"
          )}>
            {subtitle}
          </p>
        </motion.div>
      )}
    </div>
  );
}