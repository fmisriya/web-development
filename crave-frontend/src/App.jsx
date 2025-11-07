import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Signup from "./pages/Signup";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import Nav from "./components/Nav";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {/* Navbar */}
        <Nav />

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />

            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Cart & Checkout */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <div className="flex flex-col items-center justify-center py-20">
                  <h2 className="text-5xl font-bold text-red-500 mb-4">404</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    Oops! The page you are looking for doesn’t exist.
                  </p>
                  <a
                    href="/"
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                  >
                    Go Home
                  </a>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
