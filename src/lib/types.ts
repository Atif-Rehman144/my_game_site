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
  serving: string;
  deliveryPrice: number;
  homeCost: number;
  funFact: string;
}
