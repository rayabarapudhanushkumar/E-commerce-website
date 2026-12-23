
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import "./Nonveg.css";
import { toast } from "react-toastify";

function Nonveg() {
  const dispatch = useDispatch();

  const products = [
    {
      id: 101,
      name: "Fresh Chicken",
      price: 220,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 102,
      name: "Fresh Fish",
      price: 300,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 103,
      name: "Chicken Drumsticks",
      price: 250,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
      id: 104,
      name: "Fresh Prawns",
      price: 400,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 105,
      name: "Fresh Eggs",
      price: 80,
      weight: "6 pieces",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500"
    },
    {
      id: 106,
      name: "Fresh Salmon",
      price: 450,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1485704686097-ed47f7263ca4?w=500"
    }
  ];

  return (
    <div className="nonveg-page">
      <h1>Fresh Non-Veg 🍗</h1>
      <p className="nonveg-subtitle">
        Fresh meat, fish and eggs at great prices.
      </p>

      <div className="nonveg-grid">
        {products.map((item) => (
          <div className="nonveg-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="nonveg-details">
              <h3>{item.name}</h3>
              <p>{item.weight}</p>

              <div className="nonveg-bottom">
                <h3>₹{item.price}</h3>

                <button onClick={() => {
  dispatch(addToCart(item));
  toast.success(`${item.name} added to cart!`);
}}>
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Nonveg;
