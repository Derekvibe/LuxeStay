// src/data/rooms.ts
export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
  available: boolean;
}

export const rooms: Room[] = [
  {
    id: '1',
    name: 'Classic Room',
    description:
      'Comfortable and elegant room with modern amenities, perfect for business travelers or couples seeking a relaxing stay.',
    price: 199,
    image: '/images/classic-room.jpg',
    features: ['Queen Bed', 'City View', 'Free WiFi', 'Mini Bar'],
    available: true,
  },
  {
    id: '2',
    name: 'Deluxe Suite',
    description:
      'Spacious suite with separate living area, offering luxury and comfort with stunning city views.',
    price: 349,
    image: '/images/deluxe-suite.jpg',
    features: ['King Bed', 'Living Area', 'Panoramic View', 'Premium Amenities'],
    available: true,
  },
  {
    id: '3',
    name: 'Executive Room',
    description:
      'Designed for business executives, featuring a dedicated workspace and premium comfort.',
    price: 279,
    image: '/images/executive-room.jpg',
    features: ['Queen Bed', 'Work Desk', 'Executive Lounge Access', 'Premium WiFi'],
    available: true,
  },
  {
    id: '4',
    name: 'Presidential Suite',
    description:
      'The epitome of luxury with expansive living spaces, private dining area, and unparalleled views.',
    price: 799,
    image: '/images/presidential-suite.jpg',
    features: ['King Bed', 'Private Dining', 'Butler Service', 'Exclusive Terrace'],
    available: false,
  },
];
