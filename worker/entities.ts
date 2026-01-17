import { IndexedEntity } from "./core-utils";
import type { Room, Service, ContactMessage, User, Chat, ChatMessage } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
// --- EXISTING DEMO ENTITIES (Preserved for backward compatibility) ---
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
  async listMessages(): Promise<ChatMessage[]> {
    const { messages } = await this.getState();
    return messages;
  }
  async sendMessage(userId: string, text: string): Promise<ChatMessage> {
    const msg: ChatMessage = { id: crypto.randomUUID(), chatId: this.id, userId, text, ts: Date.now() };
    await this.mutate(s => ({ ...s, messages: [...s.messages, msg] }));
    return msg;
  }
}
// --- NEW AURUM STAY ENTITIES ---
// 1. ROOM ENTITY
const SEED_ROOMS: Room[] = [
  {
    id: "r1",
    name: "The Royal Penthouse",
    shortDescription: "The pinnacle of luxury with panoramic city views.",
    description: "Experience the ultimate in luxury living in our Royal Penthouse. Spanning the entire top floor, this suite offers breathtaking 360-degree views, a private terrace with a jacuzzi, and a dedicated butler service to cater to your every whim.",
    price: 2500,
    capacity: 4,
    size: "250 m²",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
    amenities: ["Private Butler", "Jacuzzi", "Panoramic Views", "Private Terrace", "Grand Piano", "Cinema Room"],
    features: ["King Size Bed", "Marble Bathroom", "Walk-in Closet", "Smart Home Control"]
  },
  {
    id: "r2",
    name: "Executive Ocean Suite",
    shortDescription: "Serene ocean views tailored for the business elite.",
    description: "Designed for the discerning traveler, the Executive Ocean Suite combines functionality with relaxation. Enjoy a spacious workspace, high-speed connectivity, and a private balcony overlooking the azure waters.",
    price: 1200,
    capacity: 2,
    size: "85 m²",
    imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop",
    amenities: ["Ocean View", "Work Station", "High-Speed WiFi", "Lounge Area", "Minibar"],
    features: ["King Size Bed", "Rain Shower", "Espresso Machine", "Soundproof Windows"]
  },
  {
    id: "r3",
    name: "Garden Deluxe Room",
    shortDescription: "A tranquil escape nestled in our private gardens.",
    description: "Immerse yourself in nature with our Garden Deluxe Room. Direct access to our lush botanical gardens provides a peaceful retreat from the bustling city, perfect for relaxation and rejuvenation.",
    price: 650,
    capacity: 2,
    size: "45 m²",
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    amenities: ["Garden Access", "Private Patio", "Organic Toiletries", "Yoga Mat"],
    features: ["Queen Size Bed", "Bathtub", "Tea Set", "Reading Corner"]
  },
  {
    id: "r4",
    name: "Presidential Suite",
    shortDescription: "Unmatched elegance and sophistication.",
    description: "Our Presidential Suite defines opulence. With separate living and dining areas, a master bedroom with an en-suite spa bathroom, and curated art pieces, it is a sanctuary of style.",
    price: 1800,
    capacity: 3,
    size: "120 m²",
    imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    amenities: ["VIP Access", "Dining Room", "Spa Bathroom", "Chauffeur Service"],
    features: ["King Size Bed", "Walk-in Rain Shower", "Bose Sound System", "Welcome Champagne"]
  },
  {
    id: "r5",
    name: "Skyline Loft",
    shortDescription: "Modern design meets urban energy.",
    description: "The Skyline Loft offers a chic, contemporary vibe with floor-to-ceiling windows. Perfect for couples or solo travelers looking to be in the heart of the action while enjoying modern comforts.",
    price: 850,
    capacity: 2,
    size: "60 m²",
    imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop",
    amenities: ["City View", "Smart TV", "Bluetooth Speakers", "Mood Lighting"],
    features: ["Queen Size Bed", "Open Plan Bath", "Mini Wine Cellar", "Work Desk"]
  },
  {
    id: "r6",
    name: "Family Retreat",
    shortDescription: "Spacious comfort for the whole family.",
    description: "Create lasting memories in our Family Retreat. Featuring two connecting bedrooms, a child-friendly living area, and special amenities for our younger guests, it's a home away from home.",
    price: 950,
    capacity: 5,
    size: "90 m²",
    imageUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
    amenities: ["Kids Play Area", "Connecting Rooms", "Baby Concierge", "Game Console"],
    features: ["1 King & 2 Twin Beds", "Two Bathrooms", "Kitchenette", "Laundry Service"]
  }
];
export class RoomEntity extends IndexedEntity<Room> {
  static readonly entityName = "room";
  static readonly indexName = "rooms";
  static readonly initialState: Room = { 
    id: "", name: "", description: "", shortDescription: "", 
    price: 0, capacity: 0, size: "", imageUrl: "", amenities: [], features: [] 
  };
  static seedData = SEED_ROOMS;
}
// 2. SERVICE ENTITY
const SEED_SERVICES: Service[] = [
  {
    id: "s1",
    name: "Aurum Spa",
    description: "Rejuvenate your senses with our world-class treatments using gold-infused oils.",
    icon: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "s2",
    name: "Michelin Dining",
    description: "Experience culinary masterpieces crafted by our award-winning chefs.",
    icon: "Utensils",
    imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: "s3",
    name: "Infinity Pool",
    description: "Float above the city in our temperature-controlled skyline infinity pool.",
    icon: "Waves",
    imageUrl: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "s4",
    name: "Private Concierge",
    description: "From private jet bookings to exclusive event access, we make it happen.",
    icon: "ConciergeBell",
    imageUrl: "https://images.unsplash.com/photo-1563911302283-d2bc129e7c1f?q=80&w=2070&auto=format&fit=crop"
  }
];
export class ServiceEntity extends IndexedEntity<Service> {
  static readonly entityName = "service";
  static readonly indexName = "services";
  static readonly initialState: Service = { id: "", name: "", description: "", icon: "" };
  static seedData = SEED_SERVICES;
}
// 3. CONTACT MESSAGE ENTITY
export class ContactMessageEntity extends IndexedEntity<ContactMessage> {
  static readonly entityName = "contact_msg";
  static readonly indexName = "contact_msgs";
  static readonly initialState: ContactMessage = { 
    id: "", name: "", email: "", message: "", createdAt: 0 
  };
}