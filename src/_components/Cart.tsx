import { IoMdClose } from "react-icons/io";
import { UseMealContext } from "../hooks";
import CartItem from "./CartItem";

interface CartProps {
  setOpen: (prop: boolean) => void;
  isOpen: boolean;
}

function Cart({ setOpen, isOpen }: CartProps) {
  const { cart } = UseMealContext();
  const totalPrice = cart.reduce(
    (acc, curr) => acc + curr.price * curr.Quantity,
    0
  );

  return (
    <div className="px-4 py-3 h-screen overflow-y-auto">
      <IoMdClose
        className="text-3xl text-gray-700 cursor-pointer hover:text-red-500 transition"
        onClick={() => setOpen(!isOpen)}
      />

      {/* Cart Items */}
      <div className="grid gap-4 mt-4">
        {cart.length > 0 ? (
          cart.map((meal) => <CartItem meal={meal} />)
        ) : (
          <p className="text-center text-gray-500 mt-10 text-xl">
            السلة فارغة حالياً
          </p>
        )}
      </div>
      {cart.length > 0 && (
        <p className="border-t-2 border-gray-500 mt-10 py-4 px-2 text-2xl text-gray-600">
          اجمالي الفاتوره:{totalPrice} جنيه
        </p>
      )}
    </div>
  );
}

export default Cart;
