
export enum Screen {
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  CONSULTATIONS = 'CONSULTATIONS',
  MESSAGES = 'MESSAGES',
  CHAT_DETAIL = 'CHAT_DETAIL',
  PROFILE = 'PROFILE',
  ASSISTANT = 'ASSISTANT',
  DOCTOR_DETAIL = 'DOCTOR_DETAIL',
  BOOKING = 'BOOKING'
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  about: string;
  imageUrl: string;
  isAvailable: boolean;
  price: number;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  imageUrl: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface MessageThread {
  id: string;
  doctorName: string;
  doctorId: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  imageUrl: string;
}
