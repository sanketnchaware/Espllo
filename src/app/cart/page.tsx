import React from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

// Example cart data (replace with real data or context)
const cartItems: CartItem[] = [
  {
    id: "1",
    name: "Sample Product 1",
    price: 49.99,
    quantity: 2,
    image: "https://via.placeholder.com/80x80",
  },
  {
    id: "2",
    name: "Sample Product 2",
    price: 29.99,
    quantity: 1,
    image: "https://via.placeholder.com/80x80",
  },
];

const CartPage: React.FC = () => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-3xl mx-auto my-10 p-8 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-gray-600">Your cart is empty.</div>
      ) : (
        <div>
          <ul>
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-4 border-b"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded object-cover"
                  />
                  <div>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-gray-500">
                      ${item.price.toFixed(2)} x {item.quantity}
                    </div>
                  </div>
                </div>
                <div className="font-bold text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-between items-center mt-6">
            <span className="text-xl font-semibold">Total:</span>
            <span className="text-2xl font-bold text-blue-600">
              ${total.toFixed(2)}
            </span>
          </div>
          <button className="mt-8 w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
