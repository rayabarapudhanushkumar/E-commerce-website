
import React from "react";
import "./Contact.css";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <div className="contact-page">

      <div className="contact-heading">
        <h1>Contact Us</h1>
        <p>We are always happy to help you!</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p>📍 Hyderabad, India</p>

          <p>📞 +91 9876543210</p>

          <p>📧 freshmart@gmail.com</p>

          <p>🕒 Available: 9 AM - 9 PM</p>

        </div>

        <div className="contact-form">

          <h2>Send us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="tel"
              placeholder="Your Phone Number"
              required
            />

            <textarea
              placeholder="Write your message..."
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default Contact;
