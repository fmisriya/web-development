import { Link } from "react-router-dom";

const OrderSuccess = () => {
  const order = JSON.parse(localStorage.getItem("orderDetails"));

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-5">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-lg">
        <h1 className="text-3xl font-bold text-green-600 mb-2">✅ Order Placed!</h1>
        <p className="text-gray-700 mb-4">Thank you for ordering with <strong>Crave</strong>!</p>

        <div className="bg-gray-100 p-4 rounded-lg text-left mb-4">
          <h3 className="font-semibold mb-2">Order Summary 📦</h3>
          <p><strong>Name:</strong> {order?.name}</p>
          <p><strong>Phone:</strong> {order?.phone}</p>
          <p><strong>Address:</strong> {order?.address}</p>
          <p><strong>Total Paid:</strong> ₹{order?.total}</p>
        </div>

        <Link
          to="/"
          className="block w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg mt-4 font-semibold"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
