import { ClassSession, User, StudioStats } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Sarah Jenkins',
  email: 'sarah.j@example.com',
  role: 'student',
  membershipTier: 'Gold',
  streak: 12,
  classesAttended: 45,
  avatarUrl: 'https://picsum.photos/200'
};

export const CLASSES: ClassSession[] = [
  {
    id: 'c1',
    title: 'Morning Sun Salutation',
    instructor: 'Elena Ray',
    time: '07:00 AM',
    duration: 60,
    capacity: 20,
    enrolled: 18,
    difficulty: 'Beginner',
    category: 'Hatha',
    isBooked: true
  },
  {
    id: 'c2',
    title: 'Power Vinyasa Flow',
    instructor: 'Mark Stone',
    time: '09:00 AM',
    duration: 75,
    capacity: 25,
    enrolled: 25,
    difficulty: 'Advanced',
    category: 'Power',
    isBooked: false
  },
  {
    id: 'c3',
    title: 'Lunchtime Reset',
    instructor: 'Elena Ray',
    time: '12:00 PM',
    duration: 45,
    capacity: 15,
    enrolled: 8,
    difficulty: 'Intermediate',
    category: 'Vinyasa',
    isBooked: false
  },
  {
    id: 'c4',
    title: 'Candlelight Yin',
    instructor: 'Sarah Jenkins',
    time: '07:00 PM',
    duration: 90,
    capacity: 20,
    enrolled: 19,
    difficulty: 'Beginner',
    category: 'Yin',
    isBooked: false
  }
];

export const STUDIO_STATS: StudioStats = {
  revenue: [
    { name: 'Mon', value: 1200 },
    { name: 'Tue', value: 1450 },
    { name: 'Wed', value: 1100 },
    { name: 'Thu', value: 1600 },
    { name: 'Fri', value: 1350 },
    { name: 'Sat', value: 2100 },
    { name: 'Sun', value: 1950 },
  ],
  attendance: [
    { name: 'Week 1', value: 140 },
    { name: 'Week 2', value: 165 },
    { name: 'Week 3', value: 155 },
    { name: 'Week 4', value: 190 },
  ],
  activeMembers: 342,
  classesThisWeek: 24
};

export const FAQ_CONTEXT = `
You are ZenBot, the virtual assistant for ZenFlow Yoga Studio.
Address: 123 Harmony Lane.
Opening Hours: 6AM - 9PM daily.
Membership Tiers:
- Drop-in: $25/class
- Silver: $120/month (8 classes)
- Gold: $180/month (Unlimited)
- Unlimited: $200/month (Unlimited + Guest passes + Merch discount)

Check-in Policy: Use the QR code in the app at the front desk or NFC kiosks.
Amenities: Showers, Mat Rental ($2), Filtered Water, Tea Lounge.
Classes offered: Vinyasa, Hatha, Yin, Power, Meditation.

Important:
- If a user asks to book a class, guide them to use the "Schedule" tab in the app.
- If a user is stressed, offer a calming quote.
`;