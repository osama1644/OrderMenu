export interface MealData{
  id: number,
    title: string,
    cat: string,
    img: string,
    price: number,
}

export interface CartMeal extends MealData{
  Quantity:number
}