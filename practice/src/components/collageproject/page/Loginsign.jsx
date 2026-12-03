
import React, { useState } from 'react';
import "./CSS/Loginsing.css";
import { ShoppingBag, Eye, EyeOff } from 'lucide-react';

const Loginsign = () => {
  const [state, setState] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const login = async () => {
    try {
      const response = await fetch('https://shopper-backend-f01t.onrender.com/login', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('auth-token', data.token);
        window.location.replace('/');
      } else {
        alert(data.errors);
      }
    } catch (error) {
      alert("Unable to connect to server");
    }
  };

  const signup = async () => {
    try {
      const response = await fetch('https://shopper-backend-f01t.onrender.com/signup', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('auth-token', data.token);
        window.location.replace('/');
      } else {
        alert(data.errors);
      }
    } catch (error) {
      alert("Unable to connect to server");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    state === "Login" ? login() : signup();
  };

  return (
    <div className="loginsignup">

      {/* LEFT ORANGE PANEL */}
      <div className="login-left">

        <div className="brand-logo">
          <ShoppingBag size={35} />
          <span>SHOPPER</span>
        </div>

        <div className="left-content">
          <h1>
            Simplify<br />
            shopping with<br />
            our platform.
          </h1>

          <div className="heading-line"></div>

          <p>
            Discover amazing products and enjoy a seamless
            shopping experience with our user-friendly
            e-commerce platform.
          </p>

          <div className="shopping-illustration">
            <div className="illustration-circle">
              <ShoppingBag size={115} strokeWidth={1.2} />
              <span className="floating-item item-one">✦</span>
              <span className="floating-item item-two">✧</span>
              <span className="floating-item item-three">♡</span>
            </div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 SHOPPER. All rights reserved.
        </div>

      </div>

      {/* RIGHT LOGIN PANEL */}
      <div className="login-right">

        <form className="loginsignup-container" onSubmit={handleSubmit}>

          <div className="form-logo">
            <span className="logo-icon">
              <ShoppingBag size={23} />
            </span>
            <span>SHOPPER</span>
          </div>

          <h1>
            {state === "Login" ? "Welcome Back" : "Create Account"}
          </h1>

          <p className="form-subtitle">
            {state === "Login"
              ? "Please login to your account"
              : "Create your account to get started"}
          </p>

          <div className="loginsignup-fields">

            {state === "Sign Up" && (
              <input
                type="text"
                name="username"
                placeholder="Full name"
                value={formData.username}
                onChange={changeHandler}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={changeHandler}
              required
            />

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={changeHandler}
                required
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </span>
            </div>

          </div>

          {state === "Login" && (
            <div className="forgot-password">
              Forgot password?
            </div>
          )}

          <button type="submit" className="continue-btn">
            {state === "Login" ? "Login" : "Sign Up"}
          </button>

          <div className="or-login">
            <span></span>
            Or {state === "Login" ? "Login" : "Sign Up"} with
            <span></span>
          </div>

         

          <div className="switch-account">
            {state === "Login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <span onClick={() => {
              setState(state === "Login" ? "Sign Up" : "Login");
              setFormData({
                username: "",
                password: "",
                email: ""
              });
            }}>
              {state === "Login" ? " Signup" : " Login"}
            </span>
          </div>

        </form>

      </div>

    </div>
  );
};

export default Loginsign;
