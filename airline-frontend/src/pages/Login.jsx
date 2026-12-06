
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            // Step 1: Login
            const response = await axios.post(
                "http://localhost:8080/api/users/login",
                {
                    email: email.trim(),
                    password: password
                },
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );

            const token = response.data?.token;

            if (!token) {
                throw new Error("JWT token was not returned by the server.");
            }

            // Step 2: Decode JWT payload
            const base64Payload = token
                .split(".")[1]
                .replace(/-/g, "+")
                .replace(/_/g, "/");

            const payload = JSON.parse(
                decodeURIComponent(
                    Array.from(atob(base64Payload))
                        .map(char =>
                            "%" +
                            char.charCodeAt(0)
                                .toString(16)
                                .padStart(2, "0")
                        )
                        .join("")
                )
            );

            const role = payload.role;

            if (role !== "ADMIN" && role !== "CUSTOMER") {
                throw new Error("Invalid user role in login token.");
            }

            // Step 3: Check token expiration
            if (payload.exp && payload.exp * 1000 <= Date.now()) {
                throw new Error("The server returned an expired login token.");
            }

            // Step 4: Store token immediately
            localStorage.setItem("token", token);
            localStorage.setItem("email", email.trim());
            localStorage.setItem("role", role);
            localStorage.setItem("hasRegistered", "true");

            // Step 5: Verify token using profile endpoint
            const profileResponse = await axios.get(
                "http://localhost:8080/api/users/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const user = profileResponse.data;

            if (!user || !user.id) {
                throw new Error("User profile or database ID was not returned.");
            }

            // Step 6: Store user information
            localStorage.setItem("user", JSON.stringify(user));

            console.log("Login successful");
            console.log("User ID:", user.id);
            console.log("User Role:", role);

            // Step 7: Navigate according to role
            if (role === "ADMIN") {
                navigate("/admin-dashboard", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }

        } catch (error) {
            console.error("Login error:", error);

            // Clear invalid login information
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("email");
            localStorage.removeItem("role");

            const message =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Login failed. Please try again.";

            setError(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <form onSubmit={handleLogin} style={styles.form}>

                <Link to="/" style={styles.logo}>
                    ✈ SKYWARD AIRLINES
                </Link>

                <h1 style={styles.heading}>Welcome Back!</h1>

                <p style={styles.subtitle}>
                    Login to continue your journey.
                </p>

                <div style={styles.field}>
                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <div style={styles.field}>
                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                {error && (
                    <p role="alert" style={styles.error}>
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        ...styles.button,
                        opacity: loading ? 0.7 : 1
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p style={styles.footer}>
                    Don't have an account?{" "}
                    <Link to="/register">Register here</Link>
                </p>

                <Link to="/" style={styles.homeLink}>
                    ← Back to Home
                </Link>

            </form>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        background: "#f0f4f8",
        fontFamily: "Arial, sans-serif"
    },

    form: {
        width: "100%",
        maxWidth: "420px",
        padding: "35px",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.10)",
        display: "flex",
        flexDirection: "column",
        gap: "17px",
        boxSizing: "border-box"
    },

    logo: {
        textAlign: "center",
        color: "#1769aa",
        fontWeight: "bold",
        fontSize: "20px",
        textDecoration: "none",
        letterSpacing: "1px"
    },

    heading: {
        textAlign: "center",
        color: "#16325c",
        margin: "5px 0 0"
    },

    subtitle: {
        textAlign: "center",
        color: "#777",
        margin: "0 0 8px"
    },

    field: {
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },

    error: {
        color: "red",
        fontSize: "14px",
        overflowWrap: "anywhere"
    },

    button: {
        padding: "13px",
        backgroundColor: "#1769aa",
        color: "white",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer"
    },

    footer: {
        textAlign: "center",
        fontSize: "14px",
        margin: 0
    },

    homeLink: {
        textAlign: "center",
        textDecoration: "none",
        color: "#1769aa",
        fontSize: "14px"
    }
};

export default Login;
