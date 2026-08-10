/** Site images sourced from @fairycakesza Instagram archive. Imported from
 * src/assets so Astro's build-time pipeline can optimise and resize them. */
import hero from '../assets/images/hero.jpg';
import petit1 from '../assets/images/petit-1.jpg';
import petit2 from '../assets/images/petit-2.jpg';
import petit3 from '../assets/images/petit-3.jpg';
import petit4 from '../assets/images/petit-4.jpg';
import roomLarge from '../assets/images/room-large.jpg';
import roomSmall from '../assets/images/room-small.jpg';
import sabena from '../assets/images/sabena.jpg';
import logo from '../assets/images/logo.jpg';

export const images = {
  hero,
  petits: [petit1, petit2, petit3, petit4],
  room: {
    large: roomLarge,
    small: roomSmall,
  },
  /** Portrait of Sabena, used in the About section. */
  portrait: sabena,
  /** Circular Fairy Cakes brand mark (pink on white). */
  logo,
} as const;
