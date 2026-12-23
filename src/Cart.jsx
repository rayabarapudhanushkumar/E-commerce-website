import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart,decreaseQuantity,removeFromCart,clearCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Cart.css";
import {QRCode} from 'react-qr-code';

function Cart({ setPage }) {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const handleIncrease = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  const handleDecrease = (item) => {
  dispatch(decreaseQuantity(item));
  if (item.quantity > 1) {
    toast.info(`Removed one ${item.name} from cart.`);
  } else {
    toast.error(`${item.name} deleted from cart!`);
  }
};

const handleRemove = (item) => {
  dispatch(removeFromCart(item));
  toast.error(`${item.name} deleted from cart!`);
};

const handleCheckout = () => {
  dispatch(clearCart());
  toast.success("Order placed successfully!");
};
  return (
    <div className="cart-page">
      <h1>Your Cart 🛍️</h1>
      <p className="cart-subtitle">
        Review your selected items before checkout.
      </p>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add fresh vegetables or non-veg items to get started.</p>
          {typeof setPage === "function" && (
            <button onClick={() => setPage("home")}>
              Shop Now →
            </button>
          )}
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div className="cart-card" key={item.name || index}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p className="cart-weight">{item.weight}</p>
                  <p className="cart-unit-price">₹{item.price} each</p>
                </div>

               <div className="cart-actions">
                  <button onClick={() => handleDecrease(item)}>-</button>
                  <span className="cart-quantity">{item.quantity}</span>
                  <button onClick={() => handleIncrease(item)}>+</button>
                  <button
                    className="cart-remove-btn"
                    onClick={() => handleRemove(item)}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item-total">
                  <h3>₹{item.price * item.quantity}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="cart-summary-total">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>

            <button className="cart-checkout-btn" onClick={handleCheckout}>
              Place Order
            </button>
            <h4>Scan upi to pay rs{totalPrice.toFixed(2)}</h4>
            <QRCode value={`upi://pay?pa=rayabarapudhanushkumar@okicici&pn=DhanushStores&am=${totalPrice.toFixed(2)}&cu=INR`}/>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;