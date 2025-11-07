import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative w-full h-[75vh] flex items-center justify-center text-white">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
          alt="Delicious Food"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />

        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            CraveCart 🍔
          </h1>
          <p className="mt-4 text-lg md:text-xl drop-shadow-md">
            Satisfy your cravings with delicious food delivered fast & fresh.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/menu"
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Order Now
            </Link>

            <Link
              to="/login"
              className="bg-white text-red-600 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-14 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Explore Our Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 max-w-5xl mx-auto">
          {[
            { name: "Burgers", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80" },
            { name: "Pizza", img: "https://i.pinimg.com/236x/5c/79/00/5c79007d87cee68852045fe1722fd8ac.jpg" },
            { name: "Desserts", img: "https://i.pinimg.com/736x/7a/ce/ac/7aceac8175eadc086b3a7b765dad4970.jpg" },
            { name: "Drinks", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-28 w-full object-cover"
              />
              <p className="text-center font-semibold py-2">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center mt-10">
        <p>© {new Date().getFullYear()} CraveCart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

