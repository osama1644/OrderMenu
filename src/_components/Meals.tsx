import { UseMealContext } from "../hooks";
import Meal from "./Meal";
function Meals() {
  const {meals} =UseMealContext()
  
  return (
    <div
      className="grid lg:grid-cols-2 gap-2 px-5 md:px-20  items-center py-10 bg-gray-200"
      dir="rtl"
    >
      {
        meals.length>0 ? (
         meals.map(meal=>(
          <Meal key={meal.id} meal ={meal}  />
         ))
        ) : (
          <h2 className="text-2xl absolute left-1/2 -translate-x-1/2 text-gray-400">طلبك غير موجود</h2>
        )
      }

    </div>
  );
}

export default Meals;
