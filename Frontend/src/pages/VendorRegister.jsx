
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import beautyImage from "../assets/images/la_beaute.jpg";
import Navbar from "../Components/Navbar";

const API_URL = "http://127.0.0.1:8000";

function VendorRegister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        phone: "",
        shop_name: "",
        shop_address: "",
        registration_number: ""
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

        const username =
            `${formData.first_name.trim()}${formData.last_name.trim()}`;

        try {
            const response = await fetch(`${API_URL}/vendor-register/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                    shop_name: formData.shop_name,
                    shop_address: formData.shop_address,
                    registration_number: formData.registration_number
                })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(
                    "Vendor registration successful! Please wait for admin approval."
                );

                setTimeout(() => navigate("/login"), 2000);
            } else {
                setError(
                    data.username?.[0] ||
                    data.email?.[0] ||
                    data.phone?.[0] ||
                    data.shop_name?.[0] ||
                    data.shop_address?.[0] ||
                    data.registration_number?.[0] ||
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
                    <h1 style={styles.heading}>Vendor Registration</h1>

                    <p style={styles.subtitle}>
                        Register your beauty shop with La Beaute.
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
                            minLength="8"
                            required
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

                        <input
                            style={styles.input}
                            type="text"
                            name="shop_name"
                            placeholder="Shop Name"
                            value={formData.shop_name}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            style={styles.textarea}
                            name="shop_address"
                            placeholder="Shop Address"
                            value={formData.shop_address}
                            onChange={handleChange}
                            required
                        />

                        <input
                            style={styles.input}
                            type="text"
                            name="registration_number"
                            placeholder="Business Registration Number"
                            value={formData.registration_number}
                            onChange={handleChange}
                            required
                        />

                        {error && <p style={styles.error}>{error}</p>}
                        {message && <p style={styles.success}>{message}</p>}

                        <button type="submit" style={styles.button}>
                            Register as Vendor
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
                        alt="La Beaute"
                        style={styles.image}
                    />

                    <h2>Grow Your Beauty Business</h2>

                    <p>
                        Join La Beaute and showcase your beauty products
                        to more customers.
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
        padding: "35px"
    },
    heading: {
        marginBottom: "8px",
        color: "#873c58"
    },
    subtitle: {
        color: "#88727b",
        marginBottom: "22px"
    },
    nameRow: {
        display: "flex",
        gap: "12px"
    },
    input: {
        width: "100%",
        padding: "13px",
        marginBottom: "15px",
        border: "1px solid #e5cbd4",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box"
    },
    textarea: {
        width: "100%",
        minHeight: "80px",
        padding: "13px",
        marginBottom: "15px",
        border: "1px solid #e5cbd4",
        borderRadius: "6px",
        fontSize: "14px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        resize: "vertical"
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
        marginTop: "20px",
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

export default VendorRegister;
