import { MealsContext } from "./mealsContext";
import { data } from "../../data";
import { useState } from "react";
import type { CartMeal, MealData } from "../../types";
import { toast } from "react-toastify";
function MealsContextProvider({ children }: { children: React.ReactNode }) {
  const [meals, setMeals] = useState<MealData[]>(data);
  const [originalMeals] = useState<MealData[]>(data);
  const [cart, setCart] = useState<CartMeal[]>(() => {
    const initialMeals = localStorage.getItem("cart");
    return initialMeals ? JSON.parse(initialMeals) : [];
  });

  // Filter Meals By Category
  function filterByCat(cat: string) {
    if (cat === "الكل") {
      setMeals(originalMeals);
    } else {
      setMeals(originalMeals.filter((meal) => meal.cat === cat));
    }
  }

  // Filter Meals By Search Value
  function filterBySearch(value: string) {
    if (value === "") {
      setMeals(originalMeals);
    } else {
      setMeals(originalMeals.filter((meal) => meal.title.includes(value)));
    }
  }

  //  add to cart
  function addToCart(meal: MealData) {
    setCart((prev) => {
      const selectedMeal = prev.find((m) => m.id === meal.id);
      let updatedCart;

      if (selectedMeal) {
        updatedCart = prev.map((m) =>
          m.id === meal.id ? { ...m, Quantity: m.Quantity + 1 } : m
        );
      } else {
        updatedCart = [...prev, { ...meal, Quantity: 1 }];
        toast.success("تم اضافه الوجبه")
        console.log("first")
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  }

  // Remove From Cart

  function RemoveFromCart(meal: CartMeal) {
    setCart((prev) => {
      const updated = prev.filter((m) => m.id !== meal.id);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
    toast.success("تم حذف الوجبه")
  }

  // increase Quantity
  function increaseQuantity(meal: CartMeal) {
    setCart((prev) => {
      const updated = prev.map((m) =>
        m.id === meal.id ? { ...m, Quantity: m.Quantity + 1 } : m
      );
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  }

  //decrease Quantity
  function decreaseQuantity(meal: CartMeal) {
    setCart((prev) => {
      let updated;
      const selectedMeal = prev.find((m) => m.id === meal.id);
      if (!selectedMeal) return prev;

      if (selectedMeal?.Quantity > 1) {
        updated = prev.map((m) =>
          m.id === meal.id ? { ...m, Quantity: m.Quantity - 1 } : m
        );
      } else {
        updated = prev.filter((m) => m.id !== meal.id);
        toast.success("تم حذف الوجبه")
        
      }
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  }

  return (
    <MealsContext.Provider
      value={{
        meals,
        filterByCat,
        filterBySearch,
        cart,
        addToCart,
        RemoveFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </MealsContext.Provider>
  );
}

export default MealsContextProvider;
