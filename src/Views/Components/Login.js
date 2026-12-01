
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logincss } from "../../Styles/LoginStyle";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    function handleLogin() {

        if (email === "" || password === "") {
            alert("Please fill in all fields.");
            return;
        }

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (savedUser === null) {
            alert("Please create an account first.");
            return;
        }

        if (
            email.trim() === savedUser.email &&
            password === savedUser.password
        ) {
            navigate("/Overviewpage");
        }
        else {
            alert("Invalid email or password.");
        }
    }

    return (
        <div style={Logincss.body}>
            <div style={Logincss.container}>

                <p style={Logincss.welcome}>
                    Welcome Back
                </p>

                <p style={Logincss.para}>
                    Sign in to continue to your dashboard
                </p>

                <div style={Logincss.emailbox}>
                    <label htmlFor="email" style={Logincss.label1}>
                        Email Address:
                    </label>

                    <br />

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        style={Logincss.input1}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div style={Logincss.pass}>
                    <label htmlFor="password" style={Logincss.label2}>
                        Password:
                    </label>

                    <br />

                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        style={Logincss.input2}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <p style={Logincss.lastpara}>
                    Password must be at least 6 characters long.
                </p>

                <div style={Logincss.lastbox}>
                    <label style={Logincss.remember}>
                        <input type="checkbox" />
                        <span>Remember me for 30 days</span>
                    </label>

                    <p style={Logincss.forgot}>
                        Forgot password?
                    </p>
                </div>

                <button
                    type="button"
                    style={Logincss.loginButton}
                    onClick={handleLogin}
                >
                    Sign in
                </button>

                {message !== "" && (
                    <p style={{ fontSize: "13px", color: "red" }}>
                        {message}
                    </p>
                )}

                <p style={Logincss.signupText}>
                    New to WebTech Practice?{" "}

                    <Link
                        to="/signuppage"
                        style={Logincss.signupLink}
                    >
                        Create an account
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
