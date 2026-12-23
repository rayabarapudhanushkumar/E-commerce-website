
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const { register, handleSubmit, reset } = useForm();

  const navigate = useNavigate();

  const loginLogics = (loginData) => {
    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email.toLowerCase() === loginData.email.toLowerCase() &&
        user.password === loginData.password
    );

    if (validUser) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      alert("Login Successful!");

      reset();

      navigate("/veg");
    } else {
      alert("Login Failed! Please check your email and password.");
    }
  };

  const registerLogics = (userdata) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.some(
      (user) =>
        user.email.toLowerCase() === userdata.email.toLowerCase()
    );

    if (userExists) {
      alert("Email already registered! Please Login.");
      return;
    }

    users.push(userdata);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful! Please Login.");

    reset();

    setIsLogin(true);
  };

  return (
    <div className="auth-container">

      <div className="auth-box">

        <div className="auth-header">
          <h1>🛒 FreshMart</h1>
          <p>Freshness delivered to your doorstep.</p>
        </div>

        <div className="auth-toggle">

          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              reset();
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              reset();
            }}
          >
            Sign Up
          </button>

        </div>

        {isLogin ? (

          <form onSubmit={handleSubmit(loginLogics)}>

            <h2>Welcome Back!</h2>
            <p className="auth-subtitle">
              Login to continue shopping.
            </p>

            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", { required: true })}
            />

            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
            />

            <button type="submit" className="auth-submit">
              Login
            </button>

            <p className="auth-footer">
              Don't have an account?{" "}
              <span onClick={() => setIsLogin(false)}>
                Sign Up
              </span>
            </p>

          </form>

        ) : (

          <form onSubmit={handleSubmit(registerLogics)}>

            <h2>Create Account</h2>
            <p className="auth-subtitle">
              Join FreshMart and start shopping.
            </p>

            <input
              type="text"
              placeholder="Enter Your Name"
              {...register("name", { required: true })}
            />

            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", { required: true })}
            />

            <input
              type="password"
              placeholder="Create Password"
              {...register("password", { required: true })}
            />

            <input
              type="tel"
              placeholder="Enter Phone Number"
              {...register("phone", { required: true })}
            />

            <button type="submit" className="auth-submit">
              Sign Up
            </button>

            <p className="auth-footer">
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>
                Login
              </span>
            </p>

          </form>

        )}

      </div>

    </div>
  );
}

export default Login;
