
import React from "react";
import { useSelector } from "react-redux";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Contact from "./Contact";
import Cart from "./Cart";
import Login from "./Login";

import "./App.css";


function Navbar() {

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.length;

  const navigate = useNavigate();

  // Update navbar whenever route changes
  const location = useLocation();

  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const logoutLogics = () => {

    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");

    navigate("/login");

  };

  return (

    <header className="navbar">

      <div className="logo">
        🛒 Fresh<span>Mart</span>
      </div>

      <nav>

        <Link to="/">Home</Link>

        <Link to="/veg">Vegetables</Link>

        <Link to="/nonveg">Non-Veg</Link>

        <Link to="/contact">Contact</Link>

      </nav>

      <button
        className="cart"
        onClick={() => navigate("/cart")}
      >
        🛒 Cart ({cartCount})
      </button>

      {user ? (

        <>

          <span>
            Welcome, {user.name}
          </span>

          <button onClick={logoutLogics}>
            Logout
          </button>

        </>

      ) : (

        <button onClick={() => navigate("/login")}>
          Login / Sign Up
        </button>

      )}

    </header>

  );

}


function App() {

  return (

    <BrowserRouter>

      <div className="app">

        <Navbar />

        <main>

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/veg"
              element={<Veg />}
            />

            <Route
              path="/nonveg"
              element={<Nonveg />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

          </Routes>

        </main>

        <footer className="footer">

          <h2>FreshMart</h2>

          <p>
            Freshness delivered to your doorstep.
          </p>

          <p>
            © 2026 FreshMart. All rights reserved.
          </p>

        </footer>

      </div>

    </BrowserRouter>

  );

}

export default App;
