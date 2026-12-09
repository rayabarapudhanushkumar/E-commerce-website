
import React, { useState } from "react";
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Contact from "./Contact";
import "./App.css";
import { useSelector } from "react-redux";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState(0);

  const addToCart = () => {
    setCart(cart + 1);
    alert("Product added to cart!");
  };

  return (
    <div className="app">

      <header className="navbar">
        <div className="logo">
          🛒 Fresh<span>Mart</span>
        </div>

        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("veg")}>Vegetables</button>
          <button onClick={() => setPage("nonveg")}>Non-Veg</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </nav>

        <div className="cart">
          🛍️ {cart}
        </div>
      </header>

      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "veg" && <Veg addToCart={addToCart} />}
        {page === "nonveg" && <Nonveg addToCart={addToCart} />}
        {page === "contact" && <Contact />}
      </main>

      <footer className="footer">
        <h2>FreshMart</h2>
        <p>Freshness delivered to your doorstep.</p>
        <p>© 2026 FreshMart. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
