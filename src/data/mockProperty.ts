import { Property } from '@/types/property';

export const mockProperty: Property = {
  id: '1',
  title: 'Luxury Beachfront Villa with Ocean Views',
  location: 'Malibu, California',
  rating: 4.9,
  reviewCount: 127,
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
  ],
  pricePerNight: 450,
  guests: 8,
  bedrooms: 4,
  beds: 5,
  bathrooms: 3,
  host: {
    id: 'host1',
    name: 'Sarah Mitchell',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    joinedDate: 'March 2019',
    isVerified: true,
    bio: "Welcome! I'm a California native who loves sharing my beautiful home with travelers from around the world. When I'm not hosting, you can find me surfing or exploring local hiking trails.",
  },
  description:
    "Escape to this stunning beachfront villa nestled along the pristine shores of Malibu. This architectural masterpiece seamlessly blends indoor-outdoor living with floor-to-ceiling windows that frame breathtaking Pacific Ocean views. The open-concept design features a gourmet kitchen with professional-grade appliances, a spacious living area with a fireplace, and a wraparound deck perfect for sunset cocktails. Each of the four bedrooms is thoughtfully designed with luxury linens and spa-inspired bathrooms. Step outside to your private infinity pool, outdoor dining area, and direct beach access. This is coastal living at its finest—a sanctuary where every detail has been curated for your comfort and relaxation.",
  amenities: [
    { id: '1', name: 'Beachfront access', icon: 'Waves', isPremium: true },
    { id: '2', name: 'Infinity pool', icon: 'Droplet', isPremium: true },
    { id: '3', name: 'Ocean views', icon: 'Mountain', isPremium: true },
    { id: '4', name: 'WiFi', icon: 'Wifi' },
    { id: '5', name: 'Kitchen', icon: 'ChefHat' },
    { id: '6', name: 'Free parking', icon: 'Car' },
    { id: '7', name: 'Air conditioning', icon: 'Wind' },
    { id: '8', name: 'TV', icon: 'Tv' },
    { id: '9', name: 'Washer & dryer', icon: 'WashingMachine' },
    { id: '10', name: 'Outdoor dining', icon: 'Utensils' },
    { id: '11', name: 'BBQ grill', icon: 'Flame' },
    { id: '12', name: 'Hot tub', icon: 'Bath' },
  ],
  reviews: [
    {
      id: 'r1',
      author: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      },
      rating: 5,
      date: 'January 2024',
      comment:
        "Absolutely stunning property! The photos don't do it justice. Waking up to ocean views every morning was magical. Sarah was an incredible host—responsive and thoughtful. We celebrated our anniversary here and couldn't have asked for a better experience.",
    },
    {
      id: 'r2',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      },
      rating: 5,
      date: 'December 2023',
      comment:
        'This place exceeded all expectations! The infinity pool overlooking the ocean is pure heaven. The kitchen was perfect for cooking family meals, and the outdoor space was ideal for evening gatherings. Highly recommend!',
    },
    {
      id: 'r3',
      author: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      },
      rating: 5,
      date: 'November 2023',
      comment:
        "Perfect getaway spot! The location is unbeatable—private beach access was a game changer. The house has everything you need and more. Sarah thought of every detail. Will definitely be back!",
    },
  ],
  coordinates: {
    lat: 34.0259,
    lng: -118.7798,
  },
  policies: {
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    cancellation: 'Free cancellation for 48 hours. Cancel before check-in for a 50% refund.',
    houseRules: [
      'No smoking',
      'No parties or events',
      'No pets allowed',
      'Quiet hours after 10:00 PM',
      'Maximum occupancy: 8 guests',
    ],
    safetyInfo: [
      'Security camera at front entrance',
      'Carbon monoxide detector installed',
      'Smoke detector installed',
      'First aid kit available',
      'Fire extinguisher available',
    ],
  },
  cleaningFee: 125,
  serviceFee: 95,
  minNights: 2,
  unavailableDates: [
    new Date('2024-02-14'),
    new Date('2024-02-15'),
    new Date('2024-02-16'),
    new Date('2024-03-20'),
    new Date('2024-03-21'),
  ],
};
