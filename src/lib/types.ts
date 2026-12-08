import type { Course, Diet, Region } from "../config/categories";

export interface Dish {
  id: string;
  name: string;
  aliases: string[];
  course: Course;
  region: Region;
  diet: Diet;
}

export interface Puzzle {
  dish: string;
  clues: string[];
  // The next three are only required (and checked) while the price round is
  // switched on in site.ts; the price screens are only shown then.
  serving: string;
  deliveryPrice: number;
  homeCost: number;
  funFact: string;
}
