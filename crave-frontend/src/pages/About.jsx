import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center text-white">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
          alt="About CraveCart Food Banner"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />

        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            About CraveCart 🍽️
          </h1>
          <p className="mt-4 text-lg md:text-xl drop-shadow-md">
            Delivering happiness, one meal at a time!
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-center">Our Story</h2>
        <p className="mt-6 text-center text-gray-600 max-w-3xl mx-auto">
          CraveCart was created with a simple vision — to make ordering food fast,
          easy, and joyful. Born out of love for food and technology, we combine
          convenience, taste, and speed to satisfy your cravings any time, anywhere.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {[
            {
              title: "Fast Delivery",
              desc: "Get your favorite meals delivered hot & fresh in record time.",
              icon: "🚀",
            },
            {
              title: "Premium Taste",
              desc: "We partner with top-rated restaurants to ensure premium taste and satisfaction.",
              icon: "🍕",
            },
            {
              title: "Easy Ordering",
              desc: "Order in just a few clicks with our clean and intuitive app.",
              icon: "📱",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://t3.ftcdn.net/jpg/00/27/57/96/360_F_27579652_tM7V4fZBBw8RLmZo0Bi8WhtO2EosTRFD.jpg"
            className="rounded-xl shadow-lg"
            alt="Our Vision Pizza"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-600 mb-6">
              We aim to build the most loved food delivery experience, combining
              speed, trust, and taste to bring joy to every meal ordered through CraveCart.
            </p>
            <a
              href="/menu"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-md"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </section>

      {/* Dessert Love Section */}
      <section className="bg-gray-50 py-14 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-center md:text-left">
              We Don't Forget Desserts 🍰
            </h2>
            <p className="text-gray-600 text-center md:text-left">
              What’s a meal without something sweet? CraveCart offers a wide range of desserts—from cakes to pastries—delivered fresh to your door!
            </p>
          </div>

          <img
            src="https://i.pinimg.com/474x/0b/1b/fe/0b1bfefb438f47708cb0c57538c355b4.jpg"
            className="rounded-xl shadow-lg"
            alt="Desserts"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center mt-10">
        <p>© {new Date().getFullYear()} CraveCart. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
