import axios from "axios";
import { useState } from "react";
import { API_URL } from "../component/const";
import { useNavigate } from "react-router-dom";

function SignUpScreen() {

    const navigate = useNavigate();

    const [signUpData, setSignUpData] = useState({
        userName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleUserNameChange = (NData: string) => {
        const NameData = NData;

        setSignUpData({
            ...signUpData,
            userName: NameData
        })
    }

    const handleEmailChange = (EData: string) => {
        const EmailData = EData;

        setSignUpData({
            ...signUpData,
            email: EmailData
        })
    };

    const handlePasswordChange = (PData: string) => {
        const PasswordData = PData;

        setSignUpData({
            ...signUpData,
            password: PasswordData
        })
    }

    const handleConfirmPasswordChange = (CPData: string) => {
        const ConfirmPasswordData = CPData;

        setSignUpData({
            ...signUpData,
            confirmPassword: ConfirmPasswordData
        })
    }

    const handleSubmitData = async () => {
        const UserData = signUpData;

        console.log(`${API_URL}/api/register`);

        try {
            const UserCreateApi = await axios.post(`${API_URL}/api/register`, UserData,
                {
                    auth: {
                        username: "user",
                        password: "cb58f7ca-84ec-400e-84c1-ccbab973ae62",
                    },
                });

            if (UserCreateApi.status === 200 || UserCreateApi.status === 201) {
                console.log('userCreateApi', UserCreateApi.data);
                navigate("/");
            }
        } catch (error) {
            console.error('Register request failed:', error);
        }
    }

    return (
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

                <div className="login-card">

                    <h2 className="login-header">SignUp</h2>

                    <label>User Name</label>
                    <input
                        className="login-content"
                        placeholder="Enter your User Name"
                        value={signUpData.userName}
                        onChange={(e) => {
                            handleUserNameChange(e.target.value);
                        }}
                        required
                    />

                    <label>Email</label>
                    <input
                        className="login-content"
                        type="email"
                        placeholder="Enter your email"
                        value={signUpData.email}
                        onChange={(e) => {
                            handleEmailChange(e.target.value);
                        }}
                        required
                    />

                    <label>Password</label>
                    <div className="password-wrapper">
                        <input
                            className="login-content"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={signUpData.password}
                            onChange={(e) => {
                                handlePasswordChange(e.target.value);
                            }}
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

                    <label>Confirm Password</label>
                    <div className="password-wrapper">
                        <input
                            className="login-content"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={signUpData.confirmPassword}
                            onChange={(e) => {
                                handleConfirmPasswordChange(e.target.value);
                            }}
                            required
                        />
                        <button
                            type="button"
                            className="eye-icon-btn"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        >
                            {showConfirmPassword ? (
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
                        className="signup-btn"
                        onClick={() => {
                            handleSubmitData()
                        }}>
                        Sign Up
                    </button>

                    <span className="login-signup">Already have an account? <a href="/">Login</a></span>
                </div>
            </div>

        </div>
    )
}
export default SignUpScreen;