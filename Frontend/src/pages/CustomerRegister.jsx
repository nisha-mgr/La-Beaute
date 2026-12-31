
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import beautyImage from "../assets/images/la_beaute.jpg";
import Navbar from "../Components/Navbar";

const API_URL = "http://127.0.0.1:8000";

function CustomerRegister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        phone: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        // Backend currently requires username.
        const username = `${formData.first_name.trim()}${formData.last_name.trim()}`;

        try {
            const response = await fetch(`${API_URL}/register/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone
                })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Registration successful! Please login.");
                setTimeout(() => navigate("/login"), 1500);
            } else {
                setError(
                    data.username?.[0] ||
                    data.email?.[0] ||
                    data.phone?.[0] ||
                    data.password?.[0] ||
                    "Registration failed. Please check your details."
                );
            }
        } catch (err) {
            setError("Unable to connect to the server.");
        }
    };

    return (
        <div style={styles.page}>
           <Navbar/>

            <div style={styles.container}>
                <div style={styles.formSection}>
                    <h1 style={styles.heading}>Create Account</h1>
                    <p style={styles.subtitle}>
                        Join La Beaute and enjoy our beauty services.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div style={styles.nameRow}>
                            <input
                                style={styles.input}
                                type="text"
                                name="first_name"
                                placeholder="First Name"
                                value={formData.first_name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                style={styles.input}
                                type="text"
                                name="last_name"
                                placeholder="Last Name"
                                value={formData.last_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <input
                            style={styles.input}
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            style={styles.input}
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength="8"
                        />

                        <input
                            style={styles.input}
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />

                        {error && <p style={styles.error}>{error}</p>}
                        {message && <p style={styles.success}>{message}</p>}

                        <button type="submit" style={styles.button}>
                            Create Account
                        </button>
                    </form>

                    <p style={styles.loginText}>
                        Already have an account?{" "}
                        <Link to="/login" style={styles.loginLink}>
                            Sign In
                        </Link>
                    </p>
                </div>

                <div style={styles.imageSection}>
                    <img
                        src={beautyImage}
                        alt="La Beaute beauty"
                        style={styles.image}
                    />

                    <h2>Discover Your Beauty</h2>
                    <p>
                        Experience beauty and self-care with La Beaute.
                    </p>
                </div>
            </div>

            <footer style={styles.footer}>
                © 2026 La Beaute. All rights reserved.
            </footer>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#fff8f6",
        fontFamily: "Arial, sans-serif",
        color: "#542536"
    },

    container: {
        display: "flex",
        width: "86%",
        maxWidth: "1100px",
        margin: "35px auto",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(80, 30, 50, 0.08)"
    },
    formSection: {
        flex: 1,
        padding: "40px"
    },
    heading: {
        marginBottom: "8px",
        color: "#873c58"
    },
    subtitle: {
        color: "#88727b",
        marginBottom: "25px"
    },
    nameRow: {
        display: "flex",
        gap: "12px"
    },
    input: {
        width: "100%",
        padding: "13px",
        marginBottom: "16px",
        border: "1px solid #e5cbd4",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box"
    },
    button: {
        width: "100%",
        padding: "14px",
        backgroundColor: "#873c58",
        color: "#ffffff",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        cursor: "pointer"
    },
    error: {
        color: "red",
        fontSize: "14px"
    },
    success: {
        color: "green",
        fontSize: "14px"
    },
    loginText: {
        textAlign: "center",
        marginTop: "22px",
        fontSize: "14px"
    },
    loginLink: {
        color: "#873c58",
        fontWeight: "bold",
        textDecoration: "none"
    },
    imageSection: {
        flex: 1,
        backgroundColor: "#f7e8ec",
        textAlign: "center",
        padding: "25px"
    },
    image: {
        width: "100%",
        height: "330px",
        objectFit: "cover",
        borderRadius: "8px"
    },
    footer: {
        textAlign: "center",
        padding: "20px",
        color: "#88727b",
        fontSize: "13px"
    }
};

export default CustomerRegister;
