export enum AppMode {
  LANDING = 'LANDING',
  STUDIO = 'STUDIO',
  SUBSCRIBER = 'SUBSCRIBER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'instructor' | 'student';
  membershipTier?: 'Drop-in' | 'Silver' | 'Gold' | 'Unlimited';
  streak?: number;
  classesAttended?: number;
  avatarUrl?: string;
}

export interface ClassSession {
  id: string;
  title: string;
  instructor: string;
  time: string; // ISO string or simple time string
  duration: number; // minutes
  capacity: number;
  enrolled: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Vinyasa' | 'Hatha' | 'Yin' | 'Power' | 'Meditation';
  isBooked?: boolean; // Track if the current user has booked this
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface StudioStats {
  revenue: { name: string; value: number }[];
  attendance: { name: string; value: number }[];
  activeMembers: number;
  classesThisWeek: number;
}