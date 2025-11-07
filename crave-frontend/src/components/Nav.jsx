import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Navbar = () => {
  const { cart } = useCart();
  const count = cart.reduce((s, it) => s + (it.qty || 0), 0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass =
    "hover:text-red-600 transition-colors duration-200 font-medium";

  return (
    <nav className="backdrop-blur-lg bg-white/70 shadow-md sticky top-0 z-50 border-b border-white/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
          Crave 🍽️
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/menu" className={navLinkClass}>Menu</NavLink>

          <NavLink
            to="/login"
            className="px-4 py-1.5 rounded-full border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition-all duration-200"
          >
            Login
          </NavLink>

          <NavLink to="/cart" className="relative hover:text-red-600 transition-colors duration-200 font-medium">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-4 text-xs bg-red-600 text-white w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-pulse">
                {count}
              </span>
            )}
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-4 bg-white/90 backdrop-blur-lg border-t border-white/30">
          <NavLink onClick={() => setMenuOpen(false)} to="/" className={navLinkClass}>Home</NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/about" className={navLinkClass}>About</NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/menu" className={navLinkClass}>Menu</NavLink>
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/login"
            className="px-4 py-1.5 rounded-full border border-red-500 text-red-600 hover:bg-red-500 hover:text-white transition-all duration-200"
          >
            Login
          </NavLink>
          <NavLink onClick={() => setMenuOpen(false)} to="/cart" className="relative hover:text-red-600 transition-colors duration-200 font-medium">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-6 text-xs bg-red-600 text-white w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-pulse">
                {count}
              </span>
            )}
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
