import { useState } from "react";
import axios from 'axios';
import { API_URL } from '../component/const.tsx';
import { useNavigate } from "react-router-dom";

function AppLoginScreen() {

  const navigate = useNavigate();

  const [welcomeCard, setWelcomeCard] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handleEmailChange = (val: string) => {
    setLoginData((prev) => ({ ...prev, email: val }));
  };

  const handlePasswordChange = (val: string) => {
    setLoginData((prev) => ({ ...prev, password: val }));
  };

  const handleLoginSubmit = async () => {
    const response = await axios.get(`${API_URL}/api/user`, { params: loginData });

    if (response.status === 200) {

      navigate("/dashboard");
    }

  };

  return (
    welcomeCard ? (
      <div className="full-container">
        <div className="top-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
          <h2>Project A</h2>
        </div>
        <div className="welcome-container">
          <div className="welcome-card">
            <h2 className="welcome-heading">Welcome Back</h2>
            <p className="welcome-subtitle">
              Sign in to access your dashboard and continue where you left off.
            </p>
            <button
              className="welcome-btn"
              onClick={() => setWelcomeCard(false)}
            >
              <span>Let's begin</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>
    ) : (
      <div className="full-container">
        <div className="top-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
          <h2>Project A</h2>
        </div>
        <div className="main-container">
          <div className="title-container">
            <div className="title">
              <h2>Elevate Your Digital Experience</h2>
              <p> Experience ultra-seamless authentication with continuous security encryption, customizable dashboards, and real-time cloud insights.</p>
            </div>
          </div>

          <div className="login-container">
            <div className="login-card">
              <div className="login-header">
                <h2>Sign In</h2>
                <span>Enter your details to log in to your account</span>
              </div>

              <label className="login-label">Email</label>
              <input
                className="login-content"
                name="email"
                type="email"
                onChange={(e) => handleEmailChange(e.target.value)}
                value={loginData.email}
                placeholder="name@example.com"
                required
              />

              <label className="login-label">Password</label>
              <div className="password-wrapper">
                <input
                  className="login-content"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  value={loginData.password}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="eye-icon-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              <button
                type="submit"
                onClick={() => {
                  handleLoginSubmit();
                }}>Submit
              </button>
              <div className="login-signup">
                <span>Don't have an account?</span>
                <a href="/signUp" >Sign Up</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
}

export default AppLoginScreen;