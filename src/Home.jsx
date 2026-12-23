
import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home({ setPage }) {
  const navigate = useNavigate();
  return (

    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="offer">FRESHNESS AT YOUR DOORSTEP</p>

          <h1>
            Groceries delivered
            <br />
            in minutes!
          </h1>

          <p>
            Fresh vegetables, fruits and quality meat
            delivered straight to your home.
          </p>

          <button onClick={() => navigate("/veg")}>
            Shop Now →
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
          alt="Fresh grocery vegetables"
        />
      </section>

      <section className="home-categories">
        <h2>Shop by Category</h2>
        <p>Everything fresh, all in one place.</p>

        <div className="category-grid">

          <div className="home-category">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
              alt="Fresh vegetables"
            />
            <h3>Fresh Vegetables</h3>
            <button onClick={() => navigate("/veg")}>
              Explore →
            </button>
          </div>

          <div className="home-category">
            <img
              src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
              alt="Fresh chicken"
            />
            <h3>Fresh Non-Veg</h3>
            <button onClick={() => navigate("/nonveg")}>
              Explore →
            </button>
          </div>

        </div>
      </section>

      <section className="benefits">
        <div>🚚 <h3>Fast Delivery</h3>
          <p>Quick doorstep delivery</p>
        </div>

        <div>🥬 <h3>Fresh Products</h3>
          <p>Quality products every day</p>
        </div>

        <div>💰 <h3>Best Prices</h3>
          <p>Affordable grocery shopping</p>
        </div>
      </section>

    </div>
  );
}

export default Home;
