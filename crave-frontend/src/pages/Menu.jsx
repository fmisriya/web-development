import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  const categories = ["All", "Burgers", "Pizza", "Desserts", "Drinks"];

  const foodItems = [
    {
      id: 1,
      name: "Cheese Burst Burger",
      category: "Burgers",
      price: 199,
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      category: "Pizza",
      price: 299,
      img: "https://i.pinimg.com/736x/23/88/17/238817cead5889570a3b1ec7719c13ac.jpg",
    },
    {
      id: 3,
      name: "Chocolate Lava Cake",
      category: "Desserts",
      price: 149,
      img: "https://i.pinimg.com/736x/cf/b1/7d/cfb17d0be32647fa7219a0c4cc04d78a.jpg",
    },
    {
      id: 4,
      name: "Strawberry Shake",
      category: "Drinks",
      price: 129,
      img: "https://foodwithfeeling.com/wp-content/uploads/2021/06/strawberry-milkshake-6.jpg",
    },
    {
      id: 5,
      name: "Veggie Burger",
        category: "Burgers",
        price: 179,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi5uhcyNMkjkhA41IQLlIZJBQ7mjCg-abLSap8AjbFVRh3MZ6LYuLZ79-EOoXSkC4MpUE&usqp=CAU",
    },
    
    {
      id: 6,
      name: "Margherita Pizza", 
        category: "Pizza",
        price: 249,
        img: "https://i.pinimg.com/originals/e7/74/81/e774814378640df5e2492ebd0ad76db4.jpg",
    },
    {   
        id: 7,
        name: "Vanilla Ice Cream",
        category: "Desserts",
        price: 99,
        img: "https://i.pinimg.com/564x/9d/d1/d0/9dd1d0f756a9fb8d102183df807b3c43.jpg",
    },
    {
        id: 8,
        name: "Mango Smoothie",
        category: "Drinks",
        price: 139,
        img: "https://biancazapatka.com/wp-content/uploads/2020/09/mango-lassi-smoothie.jpg",        
    },

    {
        id: 9,
        name: "BBQ Chicken Burger",
        category: "Burgers",
        price: 219,
        img: "https://static.vecteezy.com/system/resources/previews/055/430/549/large_2x/juicy-grilled-chicken-burger-with-cheddar-cheese-and-sweet-potato-fries-photo.jpg",
    },
    {
        id: 10,
        name: "Farmhouse Pizza",
        category: "Pizza",
        price: 279,
        img: "https://rahicafe.com/wp-content/uploads/2022/03/pizza-farm-house.jpg",
    },
    {
        id: 11,
        name: "Red Velvet Cake",
        category: "Desserts",
        price: 159,
        img: "https://png.pngtree.com/thumb_back/fh260/background/20241021/pngtree-red-velvet-cake-with-roses-image_16356829.jpg",
    },
    {
        id: 12,
        name: "Cold Coffee",
        category: "Drinks",
        price: 119,
        img: "https://i.pinimg.com/originals/cc/cb/00/cccb00473890ed242fff3e0c66d3ff33.jpg",
    },  
    {
        id: 13,
        name: "Mushroom Swiss Burger",
        category: "Burgers",
        price: 209,
        img: "https://embed.widencdn.net/img/beef/s3ccow03qm/exact/Mushroom-Swiss-Burger-with-Jalapeno-Aioli_FY22_3.tif?keep=c&u=7fueml",
    },
    {
        id: 14,
        name: "BBQ Paneer Pizza",
        category: "Pizza",
        price: 289,
        img: "https://i.pinimg.com/736x/1e/c7/82/1ec782904ea4d7bed9c7b281b757d83a.jpg",    

    },
    {
        id: 15,
        name: "Tiramisu",   
        category: "Desserts",
        price: 169,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuXTylpmhEYKUDkew609K4QP58j6E-FqWMNLJZDm7Ir0pkifUGxcoefCz0QWdXiJF1Ohg&usqp=CAU", 
    },
    {
        id: 16,
        name: "Lemon Iced Tea",
        category: "Drinks",
        price: 109,
        img: "https://i.pinimg.com/736x/76/a7/00/76a7008294c6bb365b63cb2eebc5ebc7.jpg", 
    },
    {
        id: 17,
        name: "Spicy Chicken Burger",
        category: "Burgers",
        price: 229,
        img: "https://static.wixstatic.com/media/b22b18_1d510bcd471f4a9090312e0613533f72~mv2.jpg/v1/fill/w_6000,h_4000,al_c,q_90/korean%20fried%20chicken%20sandwich.jpg",
    },
       { id: 18,
        name: "Veggie Delight Pizza",
        category: "Pizza",  
        price: 259,
        img: "https://recipefund.com/wp-content/uploads/jet-form-builder/f133c249d4a29961d2fd87ee9713e9c1/2023/08/Vegie-Deight-Pizza.png",
    },
    { 
        id: 19,
        name: "Blueberry Muffin",
        category: "Desserts",
        price: 129, 
        img: "https://i.pinimg.com/474x/39/84/b5/3984b52c31bcbcfce00ea8cd14425fb0.jpg",
    },
    {
        id: 20,
        name: "Orange Juice",
        category: "Drinks",
        price: 99,
        img: "https://i.pinimg.com/736x/85/22/36/8522369e276c3f7d8518159e3bccc3ea.jpg",
    },
  ];

  const filteredItems =
    selectedCategory === "All"
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  // import useCart at top
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
        🍽️ Our Menu
      </h2>

      {/* Category Filters */}
      <div className="flex justify-center gap-3 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium border shadow-sm transition ${
              selectedCategory === cat
                ? "bg-red-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Food Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-md rounded-xl p-3 hover:scale-105 transition cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.name}
              className="h-40 w-full object-cover rounded-lg"
            />
            <h3 className="font-semibold text-lg mt-2">{item.name}</h3>
            <p className="text-red-600 font-bold mt-1">₹{item.price}</p>
            <button
              onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, img: item.img })}
              className="bg-red-600 w-full text-white py-2 rounded-lg mt-3 hover:bg-red-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

