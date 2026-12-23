
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { QRCode } from "react-qrcode-logo";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./redux/cartSlice";

import "./Cart.css";

function Cart() {
    const [customerEmail, setCustomerEmail] = useState("");
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const [showQR, setShowQR] = useState(false);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const templateParams = {
    order_id: "ORDER123",
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      shipping: 13,
      tax: 10,
      total: totalPrice.toFixed(2),
    },
    email: customerEmail,
  };


const handleCheckout = () => {
  emailjs
    .send(
      "service_85w0llk",
      "template_7bu0it8",
      templateParams,
      "IXvY05OrCjHA3T_KK"
    )
    .then(() => {

      // 🎉 Confetti animation
      confetti({
        particleCount: 300,
        spread: 120,
        origin: { y: 0.6 }
      });

      Swal.fire({
        icon: "success",
        title: "✅ Order Placed!",
        text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

        showConfirmButton: true,
        confirmButtonText: "Track Order",
        confirmButtonColor: "#2563eb",

        showCancelButton: true,
        cancelButtonText: "Close",
        cancelButtonColor: "#ef4444",

        timer: 10000,
        timerProgressBar: true,

      }).then((result) => {

        if (result.isConfirmed) {
          console.log("Track Order clicked");

          // navigate("/track-order");
        }

      });

    })
    .catch((error) => {

      console.error("Email sending failed:", error);

      Swal.fire({
        icon: "error",
        title: "Email Failed!",
        text: "Unable to send order confirmation email."
      });

    });
};

  

  const handleClearCart = () => {
    dispatch(clearCart());
    setShowQR(false);
    toast.info("Cart cleared successfully!");
  };

  


  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>My Shopping Cart 🛒</h1>
        <p className="cart-subtitle">
          Your selected products are waiting for you!
        </p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>🛍️</h2>
          <h2>Your cart is empty!</h2>
          <p>Add some products to start shopping.</p>
        </div>

      ) : (

        <div className="cart-layout">

          {/* LEFT SIDE - CART PRODUCTS */}

          <div className="cart-products">

            <h2 className="section-title">
              Cart Items ({totalItems})
            </h2>

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>{item.weight}</p>

                  <p className="cart-item-price">
                    ₹{item.price}
                  </p>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-item-actions">

                  <h3>
                    ₹{item.price * item.quantity}
                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      setShowQR(false);
                      toast.info(`${item.name} removed from cart`);
                    }}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>


          {/* RIGHT SIDE - BILL DETAILS */}

          <div className="cart-right">

            <div className="cart-summary">

              <h2>Bill Details</h2>

              <div className="bill-row">
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div className="bill-row">
                <span>Subtotal</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <div className="bill-row delivery-row">
                <span>Delivery Charges</span>
                <strong className="free-delivery">
                  FREE
                </strong>
              </div>

              <hr />

              <div className="total-row">
                <span>Total Amount</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>

              <button
                className="clear-btn"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>

            </div>


            {/* PAYMENT SECTION */}

            <div className="payment-section">

              <h2>Payment Options 💳</h2>

              <p>
                Pay easily using UPI by scanning the QR code.
              </p>

              <button
                className="pay-btn"
                onClick={() => setShowQR(!showQR)}
              >
                {showQR ? "Hide QR Code" : "Pay Now"}
              </button>

              {showQR && (

                <div className="qr-container">

                  <h3>Scan & Pay</h3>

                  <p>
                    Total Amount: ₹{totalPrice}
                  </p>

                  <QRCode
                    value={`upi://pay?pa=7075683341-2@ybl&pn=Davik&am=${totalPrice.toFixed(2)}&cu=INR`}
                    size={190}
                    bgColor="#ffffff"
                    fgColor="#000000"
                    level="H"
                  />

                  <p className="qr-note">
                    Scan this QR code using your UPI app.
                  </p>

                </div>

              )}

            </div>

          </div>

        </div>
        

      )}
      <div>
        <label> 📧 Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
       <button onClick={handleCheckout}>✅ Checkout & Send Email</button>
    </div>
  );
}

export default Cart;
