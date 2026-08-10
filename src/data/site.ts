export const site = {
  name: 'Fairy Cakes',
  owner: 'Sabena',
  tagline: 'Small, slow, and impossibly soft.',
  bio: 'A mom, baker, and artist.',
  description:
    'Cakes and petits fours made to order by Sabena — small batches, hand-finished, impossibly soft.',
  location: 'Welgemoed, Bellville (Cape Town, South Africa)',
  locationShort: 'Welgemoed, Bellville',
  city: 'Cape Town, South Africa',
  email: 'sabenaf@gmail.com',
  /** Orders go through this number — by call or WhatsApp. */
  phone: '083 320 7388',
  phoneHref: 'tel:+27833207388',
  whatsappUrl: 'https://wa.me/27833207388',
  instagram: 'fairycakesza',
  instagramUrl: 'https://instagram.com/fairycakesza',
  facebook: 'Fairycakesct',
  facebookUrl: 'https://www.facebook.com/Fairycakesct',
  nav: [
    { label: 'Gallery', href: '#gallery' },
    { label: 'About', href: '#about' },
    { label: 'Occasions', href: '#offerings' },
    { label: 'Contact', href: '#contact', cta: true },
  ],
} as const;
