
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import "./Veg.css";
import { toast } from "react-toastify";

function Veg() {
  const dispatch = useDispatch();

  const vegetables = [
    {
      id: 1,
      name: "Fresh Tomato",
      price: 30,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
      id: 2,
      name: "Fresh Carrot",
      price: 40,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
      id: 3,
      name: "Broccoli",
      price: 60,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
      id: 4,
      name: "Fresh Potato",
      price: 25,
      weight: "1 kg",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
    },
    {
      id: 5,
      name: "Red Onion",
      price: 35,
      weight: "1 kg",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500"
    },
    {
      id: 6,
      name: "Fresh Capsicum",
      price: 45,
      weight: "500 g",
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
    }
  ];

  return (
    <div className="veg-page">
      <h1>Fresh Vegetables 🥦</h1>
      <p className="veg-subtitle">
        Farm fresh vegetables delivered to your doorstep.
      </p>

      <div className="veg-grid">
        {vegetables.map((item) => (
          <div className="veg-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="veg-details">
              <h3>{item.name}</h3>
              <p className="veg-weight">{item.weight}</p>

              <div className="veg-bottom">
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

export default Veg;
