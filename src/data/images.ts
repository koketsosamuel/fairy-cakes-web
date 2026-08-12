/** Site images from the Cakes and Bakes by Tina bake archive. Imported from
 * src/assets so Astro's build-time pipeline can optimise and resize them. */
import hero from '../assets/images/hero-heart-cake.jpg';
import petit1 from '../assets/images/petit-1-tiers.jpg';
import petit2 from '../assets/images/petit-2.jpg';
import petit3 from '../assets/images/petit-3.jpg';
import petit4 from '../assets/images/petit-4.jpg';
import roomLarge from '../assets/images/room-large.jpg';
import founder from '../assets/images/founder-placeholder.jpg';
import logo from '../assets/images/logo.jpg';

export const images = {
  hero,
  petits: [petit1, petit2, petit3, petit4],
  room: {
    large: roomLarge,
  },
  /** Placeholder portrait for the About section — swap in a photo of Tina. */
  portrait: founder,
  /** Circular brand mark — placeholder wordmark until Tina's own logo lands. */
  logo,
} as const;
