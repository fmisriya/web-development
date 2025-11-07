import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!cart || cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto text-center pt-10">
        <h2 className="text-3xl font-bold mb-3">🛒 Your Cart is Empty</h2>
        <p className="text-gray-600 text-lg">
          Looks like you haven't added anything yet. Explore our menu! 🍕🍔
        </p>

        <Link
          to="/menu"
          className="inline-block mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition shadow-md"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-6">🛍️ Your Cart</h2>

      <div className="space-y-5">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-5 bg-white/80 backdrop-blur-lg border border-gray-200 p-5 rounded-2xl shadow-md hover:shadow-xl transition-all"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-24 h-24 rounded-xl object-cover shadow"
            />

            <div className="flex-1">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">₹{item.price}</p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1">
              <button
                onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                className="px-3 py-1 text-lg font-bold hover:bg-gray-200 rounded-full"
              >
                −
              </button>
              <div className="px-3 font-semibold">{item.qty}</div>
              <button
                onClick={() => updateQty(item.id, item.qty + 1)}
                className="px-3 py-1 text-lg font-bold hover:bg-gray-200 rounded-full"
              >
                +
              </button>
            </div>

            <div className="w-28 text-right font-semibold text-lg">
              ₹{item.price * item.qty}
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="ml-3 text-red-600 font-semibold hover:underline hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg border mt-6">
          
          <button
            onClick={clearCart}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow"
          >
            🗑️ Clear Cart
          </button>

          <div className="text-center sm:text-right">
            <h3 className="text-2xl font-bold">
              Total: <span className="text-green-600">₹{total}</span>
            </h3>
            <p className="text-sm text-gray-500">Incl. taxes & charges</p>

            {/* ✅ Checkout Button */}
            <Link
              to="/checkout"
              className="inline-block mt-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition shadow-md"
            >
              Proceed to Checkout →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
