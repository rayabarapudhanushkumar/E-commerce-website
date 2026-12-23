
import React, { useState } from "react";
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Contact from "./Contact";
import Cart from "./Cart";
import "./App.css";
import { useSelector } from "react-redux";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Register from "./Register";
import Login from "./Login";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(() =>
  JSON.parse(localStorage.getItem("loggedInUser"))
);

const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
  setUser(null);
  setPage("home");
};
  const cartItems = useSelector((state) => state.cart);
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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
          <button onClick={() => setPage("Register")}>Register</button>
          {user ? (
  <>
    <span>Welcome {user.email.split("@")[0]}</span>
    <button onClick={handleLogout}>Logout</button>
  </>
) : (
  <button onClick={() => setPage("login")}>Login</button>
)}

        </nav>

        <div className="cart" onClick={() => setPage("cart")} style={{ cursor: "pointer" }}>
          🛍️ {totalCartItems}
        </div>
      </header>

      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "veg" && <Veg />}
        {page === "nonveg" && <Nonveg />}
        {page === "cart" && <Cart setPage={setPage} />}
        {page === "contact" && <Contact />}
        {page === "Register" && <Register/>}
        {page === "login" && <Login setPage={setPage} onLogin={setUser} />}
      </main>

      <footer className="footer">
        <h2>FreshMart</h2>
        <p>Freshness delivered to your doorstep.</p>
        <p>© 2026 FreshMart. All rights reserved.</p>
      </footer>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;
