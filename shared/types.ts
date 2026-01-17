export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface Room {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  capacity: number;
  size: string;
  imageUrl: string;
  amenities: string[];
  features: string[];
}
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  imageUrl?: string;
}
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  createdAt: number;
}
// Re-export existing types if needed for backward compatibility
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}