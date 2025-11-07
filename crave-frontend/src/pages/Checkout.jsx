import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    instructions: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all required details.");
      return;
    }

    // Save order details temporarily
    localStorage.setItem(
      "orderDetails",
      JSON.stringify({ ...form, total, items: cart })
    );

    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Checkout 🧾</h2>

      <div className="space-y-4">
        <input
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone Number"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          onChange={handleChange}
        />
        <textarea
          name="address"
          rows={3}
          placeholder="Delivery Address"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          onChange={handleChange}
        />
        <textarea
          name="instructions"
          rows={2}
          placeholder="Any delivery instructions? (optional)"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-between mt-6 text-lg font-semibold">
        <span>Total Amount:</span>
        <span>₹{total}</span>
      </div>

      <button
        onClick={handlePlaceOrder}
        className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-lg mt-6 font-semibold"
      >
        Place Order
      </button>
    </div>
  );
};

export default Checkout;
