export const site = {
  name: 'Cakes and Bakes by Tina',
  owner: 'Tina',
  tagline: 'Freshly baked all day. Every day.',
  bio: 'A passionate, self-taught home baker.',
  description:
    'Celebration cakes, cupcakes, high teas and corporate teas — made to order by Tina, freshly baked and finished by hand.',
  location: 'Midrand, Gauteng (South Africa)',
  locationShort: 'Midrand, Gauteng',
  city: 'South Africa',
  email: 'cakesandbakesbytina@gmail.com',
  /** Orders go through this number — by call or WhatsApp. */
  phone: '071 519 6305',
  phoneHref: 'tel:+27715196305',
  whatsappUrl: 'https://wa.me/27715196305',
  /* TODO: confirm the Instagram handle with Tina — it's the name on her cake
     signage, not a link copied from the live profile. */
  instagram: 'cakesandbakesbytina',
  instagramUrl: 'https://instagram.com/cakesandbakesbytina',
  facebook: 'Cakes And Bakes By Tina',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100070976081755',
  nav: [
    { label: 'Gallery', href: '#gallery' },
    { label: 'About', href: '#about' },
    { label: 'Occasions', href: '#offerings' },
    { label: 'Contact', href: '#contact', cta: true },
  ],
} as const;
