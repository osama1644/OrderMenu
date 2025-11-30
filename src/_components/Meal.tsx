import { UseMealContext } from "../hooks";
import type { MealData } from "../types";

function Meal({ meal }: { meal: MealData }) {
  const { addToCart } = UseMealContext();

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[200px] bg-white shadow-lg rounded-2xl border border-gray-300 gap-2 md:gap-3 hover:scale-102 transition duration-300 overflow-hidden">
      <img
        src={meal.img}
        alt=""
        className="w-full md:w-[200px] lg:w-[250px] h-[150px] md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
      />

      <div className="flex flex-col flex-1 px-2 md:px-4 py-2 md:py-3 text-gray-700">
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-1 mb-2 md:mb-3 text-sm md:text-base lg:text-lg">
          <p>النوع: {meal.cat}</p>
          <p>السعر: {meal.price} جنيه</p>
        </div>

        <p className="mb-3 text-center text-sm md:text-base lg:text-lg">
          {meal.cat === "حلويات" ? "اسم الحلوي" : "اسم الوجبه"}: {meal.title}
        </p>

        <button
          className="w-full md:w-fit mx-auto  mt-auto border p-2 rounded-2xl hover:bg-gray-400 transition bg-gray-200 border-gray-200 cursor-pointer text-sm md:text-base lg:text-lg"
          onClick={() => addToCart(meal)}
        >
          اطلب الوجبه
        </button>
      </div>
    </div>
  );
}

export default Meal;
