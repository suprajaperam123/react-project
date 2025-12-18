import React from "react";
// import "./Menu.css";

const menuItems = [
  {
    category: "Chicken Buckets",
    items: [
      { name: "Original Recipe Bucket", price: "$15.99" },
      { name: "Hot & Crispy Bucket", price: "$16.99" },
      { name: "Mixed Bucket", price: "$17.99" },
    ],
  },
  {
    category: "Burgers",
    items: [
      { name: "Zinger Burger", price: "$6.99" },
      { name: "Double Zinger Burger", price: "$8.99" },
      { name: "Veggie Burger", price: "$5.99" },
    ],
  },
  {
    category: "Wraps",
    items: [
      { name: "Twister Wrap", price: "$7.49" },
      { name: "Paneer Wrap", price: "$6.49" },
    ],
  },
  {
    category: "Sides",
    items: [
      { name: "French Fries", price: "$3.99" },
      { name: "Mashed Potatoes", price: "$4.49" },
      { name: "Coleslaw", price: "$2.99" },
    ],
  },
  {
    category: "Drinks",
    items: [
      { name: "Pepsi", price: "$1.99" },
      { name: "Mountain Dew", price: "$1.99" },
      { name: "Iced Tea", price: "$2.49" },
    ],
  },
];

const Menu = () => {
  return (
    <div className="menu-container">
      <h1>KFC Menu</h1>
      {menuItems.map((section, index) => (
        <div key={index} className="menu-section">
          <h2>{section.category}</h2>
          <ul>
            {section.items.map((item, i) => (
              <li key={i} className="menu-item">
                <span>{item.name}</span>
                <span className="price">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Menu;

