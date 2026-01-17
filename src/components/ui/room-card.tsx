import React from 'react';
import { motion } from 'framer-motion';
import { Room } from '@shared/types';
import { Button } from '@/components/ui/button';
import { Users, Maximize, ArrowRight } from 'lucide-react';
interface RoomCardProps {
  room: Room;
  onSelect: (room: Room) => void;
  index: number;
}
export function RoomCard({ room, onSelect, index }: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-xl transition-all duration-300 border border-border/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={room.imageUrl} 
          alt={room.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-sm font-semibold text-dark shadow-sm">
          ${room.price} <span className="text-xs font-normal text-muted-foreground">/ night</span>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-2xl font-serif font-bold text-dark group-hover:text-gold transition-colors duration-300">
            {room.name}
          </h3>
          <p className="text-muted-foreground mt-2 line-clamp-2 text-sm">
            {room.shortDescription}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-y border-border py-3">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-gold" />
            <span>Up to {room.capacity} Guests</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4 text-gold" />
            <span>{room.size}</span>
          </div>
        </div>
        <Button 
          onClick={() => onSelect(room)}
          variant="ghost" 
          className="w-full justify-between hover:bg-gold/5 hover:text-gold group/btn p-0 h-auto font-medium"
        >
          View Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </motion.div>
  );
}