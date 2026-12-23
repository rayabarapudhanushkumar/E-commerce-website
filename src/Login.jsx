import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "./Login.css"

function Login({ setPage, onLogin }) {
  const { register, handleSubmit, reset } = useForm();

  const loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      onLogin(validUser);
      toast.success(`Welcome back, ${validUser.name || validUser.email.split("@")}!`);
      reset();
      setPage("veg");
    } else {
      toast.error("Invalid email or password!");
    }
  };

  return (
<div className = "login-page">
    <div className = "login-card">
        <h2>Login</h2>
        <p>Welcome back to FreshMart!</p>
    <form onSubmit={handleSubmit(loginLogics)}>
      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: true })}
      />
      <input
        type="password"
        placeholder="Password"
        {...register("password", { required: true })}
      />
      <button type="submit">Login</button>
    </form>
   </div>
</div>
  );
}

export default Login;