import React from 'react';
import { Room } from '@shared/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Check, Users, Maximize, Star } from 'lucide-react';
interface RoomModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: () => void;
}
export function RoomModal({ room, isOpen, onClose, onBook }: RoomModalProps) {
  if (!room) return null;
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white border-none shadow-2xl max-h-[90vh] flex flex-col gap-0">
        {/* Accessibility: Hidden Header */}
        <DialogHeader className="sr-only">
          <DialogTitle>{room.name}</DialogTitle>
          <DialogDescription>{room.shortDescription}</DialogDescription>
        </DialogHeader>
        <div className="relative h-64 md:h-80 shrink-0">
          <img
            src={room.imageUrl}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">{room.name}</h2>
                <div className="flex items-center gap-4 text-sm md:text-base text-white/90">
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {room.capacity} Guests</span>
                  <span className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {room.size}</span>
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="text-3xl font-bold text-gold">${room.price}</p>
                <p className="text-sm text-white/80">per night</p>
              </div>
            </div>
          </div>
        </div>
        <ScrollArea className="flex-1 p-6 md:p-8">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-serif font-bold mb-3 text-dark">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {room.description}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-serif font-bold mb-4 text-dark flex items-center gap-2">
                  <Star className="w-5 h-5 text-gold fill-gold" /> Amenities
                </h3>
                <ul className="space-y-2">
                  {room.amenities.map((amenity, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold mb-4 text-dark flex items-center gap-2">
                  <Star className="w-5 h-5 text-gold fill-gold" /> Features
                </h3>
                <ul className="space-y-2">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollArea>
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-4 shrink-0">
          <Button variant="outline" onClick={onClose} className="border-gray-300 text-gray-700 hover:bg-gray-100">
            Close
          </Button>
          <Button onClick={onBook} className="btn-gold px-8">
            Book This Suite
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}