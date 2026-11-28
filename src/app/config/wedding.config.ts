import { WeddingConfig } from '../models/wedding.models';

export const WEDDING_CONFIG: WeddingConfig = {
  groomName: 'Anil Krishna Jorapur',
  brideName: 'Sushmitha Gururaj Bhat',
  invitationText: 'With the blessings of our elders and families, we invite you to share in our Mangala Kalyana.',
  weddingDateTime: '2027-03-14T11:00:00+05:30',
  reception: {
    title: 'Reception',
    date: '13 March 2027',
    dateTime: '2027-03-13',
    time: 'Time to be announced',
    venueName: 'Gate 9, Palace Grounds',
    address: 'Gate 9, Palace Grounds, Bengaluru, Karnataka, India.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gate+9+Palace+Grounds+Bengaluru+Karnataka+India',
    description: 'An evening of celebration, blessings and shared happiness.',
  },
  wedding: {
    title: 'Wedding',
    date: '14 March 2027',
    dateTime: '2027-03-14',
    time: 'Time to be announced',
    venueName: 'Gate 9, Palace Grounds',
    address: 'Gate 9, Palace Grounds, Bengaluru, Karnataka, India.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gate+9+Palace+Grounds+Bengaluru+Karnataka+India',
    description: 'The auspicious Mangala Kalyana, blessed by tradition and joined with family.'
  },
  story: {
    eyebrow: 'Our Story',
    title: 'Our Sacred Beginning',
    paragraphs: [
      'Some stories begin quietly and grow into something extraordinary. Ours is a celebration of friendship, family, laughter and a promise for a lifetime.',
      'With hearts full of joy, Anil and Sushmitha invite you to share in the beginning of their forever.',
    ],
  },
  gallery: [
    { src: '/gallery-placeholder-1.svg', alt: 'Wedding gallery placeholder 1', position: 'center' },
    { src: '/gallery-placeholder-2.svg', alt: 'Wedding gallery placeholder 2', position: 'center' },
    { src: '/gallery-placeholder-3.svg', alt: 'Wedding gallery placeholder 3', position: 'center' },
    { src: '/gallery-placeholder-4.svg', alt: 'Wedding gallery placeholder 4', position: 'center' },
    { src: '/gallery-placeholder-5.svg', alt: 'Wedding gallery placeholder 5', position: 'center' },
    { src: '/gallery-placeholder-6.svg', alt: 'Wedding gallery placeholder 6', position: 'center' },
  ],
  whatsappNumber: '',
  musicPath: '/assets/aao-naa.mp3',
};
