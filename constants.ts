
import { Doctor, Appointment, Category, MessageThread } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Olivia Grant',
    specialty: 'Family Physician',
    rating: 4.8,
    reviews: 124,
    about: 'Dr. Olivia Grant is a dedicated Family Physician with over 10 years of experience. She specializes in preventive medicine and chronic disease management.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    price: 45
  },
  {
    id: '2',
    name: 'Dr. Matthew Smith',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 89,
    about: 'Dr. Matthew Smith is a world-renowned cardiologist known for his patient-first approach to heart health and minimally invasive procedures.',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    price: 60
  },
  {
    id: '3',
    name: 'Dr. Layla Moore',
    specialty: 'General Medicine',
    rating: 4.7,
    reviews: 210,
    about: 'Specializing in acute care and diagnostic medicine, Dr. Moore provides comprehensive care for patients of all ages.',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: false,
    price: 40
  },
  {
    id: '4',
    name: 'Dr. Alex Patel',
    specialty: 'Dermatologist',
    rating: 4.6,
    reviews: 156,
    about: 'An expert in clinical and cosmetic dermatology, Dr. Patel helps patients achieve healthy, glowing skin through personalized treatment plans.',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    price: 55
  },
  {
    id: '5',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Pediatrician',
    rating: 4.9,
    reviews: 312,
    about: 'Dr. Jenkins is a compassionate pediatrician dedicated to the health and well-being of children from infancy through adolescence.',
    imageUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    price: 50
  },
  {
    id: '6',
    name: 'Dr. Michael Chen',
    specialty: 'Psychiatrist',
    rating: 4.8,
    reviews: 94,
    about: 'Dr. Chen specializes in mental health, helping patients manage anxiety, depression, and other psychological conditions with modern therapeutic approaches.',
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    isAvailable: true,
    price: 75
  }
];

export const MESSAGE_THREADS: MessageThread[] = [
  {
    id: 'm1',
    doctorName: 'Dr. Olivia Grant',
    doctorId: '1',
    lastMessage: 'Your test results look great, Olivia. No need to worry.',
    time: '10:30 AM',
    unread: true,
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'm2',
    doctorName: 'Dr. Matthew Smith',
    doctorId: '2',
    lastMessage: 'Please remember to bring your previous records.',
    time: 'Yesterday',
    unread: false,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const CATEGORIES: Category[] = [
  { id: 'Care', name: 'Care', icon: 'Heart', color: 'bg-blue-50 text-blue-500' },
  { id: 'Kids', name: 'Kids', icon: 'Baby', color: 'bg-green-50 text-green-500' },
  { id: 'Skin', name: 'Skin', icon: 'Sparkles', color: 'bg-orange-50 text-orange-500' },
  { id: 'Mind', name: 'Mind', icon: 'Brain', color: 'bg-purple-50 text-purple-500' }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    doctorId: '2',
    doctorName: 'Dr. Matthew Smith',
    specialty: 'Cardiologist',
    date: 'Nov 17',
    time: '10:15 am',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'upcoming'
  },
  {
    id: 'a2',
    doctorId: '3',
    doctorName: 'Dr. Layla Moore',
    specialty: 'General Medicine',
    date: 'Oct 23',
    time: '09:00 am',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'upcoming'
  }
];
