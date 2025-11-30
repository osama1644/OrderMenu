import { createContext } from "react";
import type { CartMeal, MealData } from "../../types";
interface MealsInterface {
  meals: MealData[];
  filterByCat: (cat: string) => void;
  filterBySearch: (value: string) => void;
  cart: CartMeal[];
  RemoveFromCart(meal: CartMeal): void;
  addToCart: (meal: MealData) => void;
  increaseQuantity: (meal: CartMeal) => void;
  decreaseQuantity: (meal: CartMeal) => void;
}
export const MealsContext = createContext<MealsInterface | undefined>(
  undefined
);
