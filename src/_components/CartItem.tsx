import { UseMealContext } from '../hooks';
import type { CartMeal } from '../types'

function CartItem({meal}:{meal:CartMeal}) {
    const {  RemoveFromCart,increaseQuantity,decreaseQuantity } = UseMealContext();
  return (
     <div
              key={meal.id}
              className="flex gap-4 p-3 border border-gray-300 rounded-xl shadow-sm bg-white hover:shadow-lg transition"
            >
              <img
                src={meal.img}
                alt=""
                className="w-[150px] h-[120px] rounded-lg object-cover border border-gray-200"
              />

              {/* Info */}
              <div className="flex-1 text-gray-700 flex flex-col gap-1">
                <p className="font-semibold text-lg">
                  {meal.cat === "حلويات" ? "اسم الحلوي" : "اسم الوجبه"}:{" "}
                  <span className="font-normal">{meal.title}</span>
                </p>

                <p className="text-gray-600">السعر: {meal.price} جنيه</p>

                <div className="flex gap-4 items-center">
                  <p className="text-gray-600">
                    الكمية:
                    <span className="font-semibold">{meal.Quantity}</span>
                  </p>
                  <div className="flex gap-2">
                    {/* increase and decrease quantity */}
                    <button className="w-[25px] h-5 flex justify-center items-center text-gray-200 rounded bg-gray-500 cursor-pointer hover:bg-gray-600 transition" onClick={()=>increaseQuantity(meal)}>
                      +
                    </button>
                    <button className="w-[25px] h-5 flex justify-center items-center text-gray-200 rounded bg-gray-500 cursor-pointer hover:bg-gray-600 transition" onClick={()=>decreaseQuantity(meal)}>
                      -
                    </button>
                  </div>
                </div>

                <p className="text-gray-800 font-semibold">
                  إجمالي السعر: {meal.price * meal.Quantity} جنيه
                </p>

                <button
                  className="mt-2 w-fit bg-red-500 text-white py-1 px-3 rounded-lg hover:bg-red-600 transition cursor-pointer"
                  onClick={() => RemoveFromCart(meal)}
                >
                  حذف الطلب
                </button>
              </div>
            </div>
  )
}

export default CartItem