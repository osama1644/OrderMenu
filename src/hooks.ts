import { useContext } from "react";
import { MealsContext } from "./_components/context/mealsContext";

export function UseMealContext(){
  const context =useContext(MealsContext)
  if(!context){
    throw new Error("you must put data in the context")
  }
  return context
}