/**
 * Image manifest.
 *
 * Every photo is imported from src/assets/images and bundled with the site
 * (the build inlines them, so the site is fully self-contained).
 *
 * These are licensed Pexels photographs used as PLACEHOLDER imagery. To swap in
 * Mira's own photography: drop a new file into src/assets/images, add it below,
 * then point the content files at the new key. `width`/`height` are the real
 * pixel dimensions of the file (used to reserve space and prevent layout shift).
 */
import celebrationCake from "../assets/images/celebration-cake.webp";
import cinnamonRoll from "../assets/images/cinnamon-roll.webp";
import cookies from "../assets/images/cookies.webp";
import croissant from "../assets/images/croissant.webp";
import flourHands from "../assets/images/flour-hands.webp";
import galette from "../assets/images/galette.webp";
import heroBread from "../assets/images/hero-bread.webp";
import insta1 from "../assets/images/insta-1.webp";
import insta2 from "../assets/images/insta-2.webp";
import insta3 from "../assets/images/insta-3.webp";
import insta4 from "../assets/images/insta-4.webp";
import insta5 from "../assets/images/insta-5.webp";
import insta6 from "../assets/images/insta-6.webp";
import morningBuns from "../assets/images/morning-buns.webp";
import seededBoule from "../assets/images/seeded-boule.webp";
import sourdoughBoule from "../assets/images/sourdough-boule.webp";
import storyKitchen from "../assets/images/story-kitchen.webp";
import storyTear from "../assets/images/story-tear.webp";

export type Img = { src: string; width: number; height: number };

export const images: Record<string, Img> = {
  "hero-bread": { src: heroBread, width: 1000, height: 1250 },
  "story-tear": { src: storyTear, width: 860, height: 1075 },
  "story-kitchen": { src: storyKitchen, width: 820, height: 1025 },
  "flour-hands": { src: flourHands, width: 820, height: 1025 },
  "sourdough-boule": { src: sourdoughBoule, width: 1100, height: 880 },
  croissant: { src: croissant, width: 1100, height: 880 },
  "cinnamon-roll": { src: cinnamonRoll, width: 900, height: 1125 },
  cookies: { src: cookies, width: 880, height: 1100 },
  galette: { src: galette, width: 900, height: 1125 },
  "celebration-cake": { src: celebrationCake, width: 900, height: 1125 },
  "morning-buns": { src: morningBuns, width: 1050, height: 800 },
  "seeded-boule": { src: seededBoule, width: 880, height: 1100 },
  "insta-1": { src: insta1, width: 640, height: 640 },
  "insta-2": { src: insta2, width: 640, height: 640 },
  "insta-3": { src: insta3, width: 640, height: 640 },
  "insta-4": { src: insta4, width: 640, height: 640 },
  "insta-5": { src: insta5, width: 640, height: 640 },
  "insta-6": { src: insta6, width: 640, height: 640 },
};
