// =====================================================================
//  CATEGORIES: the allowed values for "course", "region" and "diet"
//  in data/dishes.json. When a player guesses wrong, the game compares
//  these three things between their guess and the answer.
//
//  To use a new region (say "Korean"), add it to the list below first,
//  otherwise the content check will stop the build and point here.
// =====================================================================

export const courses = [
  "breakfast",
  "snack",
  "starter",
  "soup",
  "main course",
  "rice dish",
  "bread",
  "side dish",
  "dessert",
  "drink",
] as const;

export const regions = [
  "North Indian",
  "South Indian",
  "West Indian",
  "East Indian",
  "Northeast Indian",
  "Indo-Chinese",
  "Italian",
  "American",
  "Mexican",
  "Middle Eastern",
  "Japanese",
  "Chinese",
  "Thai",
  "Korean",
  "French",
  "British",
  "Continental",
] as const;

export const diets = ["veg", "non-veg"] as const;

export type Course = (typeof courses)[number];
export type Region = (typeof regions)[number];
export type Diet = (typeof diets)[number];
