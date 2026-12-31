
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import beautyImage from "../assets/images/la_beaute.jpg";
import Navbar from "../Components/Navbar";

const API_URL = "http://127.0.0.1:8000";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(`${API_URL}/login/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Invalid login details.");
                return;
            }

            localStorage.setItem("access_token", data.access);
            localStorage.setItem("refresh_token", data.refresh);

            localStorage.setItem("user", JSON.stringify({
                username: data.username,
                role: data.role
            }));

            if (data.role === "ADMIN") {
                navigate("/admin-dashboard");
            } else if (data.role === "CUSTOMER") {
                navigate("/customer-dashboard");
            } else if (data.role === "VENDOR") {
                navigate("/vendor-dashboard");
            }

        } catch {
            setError("Could not connect to the server.");
        }
    }

    return (
        <div style={styles.page}>

            <Navbar/>

            <div style={styles.content}>

                <div style={styles.formCard}>

                    <small style={styles.smallTitle}>
                        YOUR LA BEAUTE ACCOUNT
                    </small>

                    <h1>Welcome back.</h1>

                    <p>Sign in to see your appointments and orders.</p>

                    <form onSubmit={handleSubmit}>

                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            style={styles.input}
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={styles.input}
                        />

                        {error && <p style={styles.error}>{error}</p>}

                        <button type="submit" style={styles.button}>
                            Sign in →
                        </button>

                    </form>

                    <Link to="/register" style={styles.registerButton}>
                        New to La Beaute? Create an account
                    </Link>

                    <Link to="/vendor-register" style={styles.registerButton}>
                        Register as Vendor
                    </Link>

                </div>

                <div style={styles.imageCard}>

                    <img
                        src={beautyImage}
                        alt="La Beaute Beauty"
                        style={styles.image}
                    />

                    <small>A BETTER BEAUTY ROUTINE</small>

                    <h2>Make time for yourself.</h2>

                    <p>
                        Book trusted salon services, manage your appointments,
                        and discover products selected with care.
                    </p>

                </div>

            </div>

            {/* <footer style={styles.footer}>
                <h3>La Beaute</h3>
                <p>Your own self-care and beauty destination.</p>
            </footer> */}

        </div>
    );
}

const styles = {

    page: {
        minHeight: "100vh",
        background: "#fffaf7",
        fontFamily: "Georgia, serif",
        color: "#402b32"
    },


    content: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "25px",
        padding: "65px 20px",
        flexWrap: "wrap"
    },

    formCard: {
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 3px 15px #eadedb"
    },

    smallTitle: {
        color: "#8b3857",
        fontSize: "10px",
        fontWeight: "bold"
    },

    input: {
        display: "block",
        width: "100%",
        boxSizing: "border-box",
        padding: "12px",
        margin: "8px 0 18px",
        border: "1px solid #eadedb",
        borderRadius: "6px"
    },

    button: {
        width: "100%",
        padding: "13px",
        background: "#762c4a",
        color: "white",
        border: "none",
        borderRadius: "20px",
        cursor: "pointer",
        marginTop: "5px"
    },

    registerButton: {
        display: "block",
        textAlign: "center",
        marginTop: "15px",
        padding: "12px",
        color: "#873c58",
        border: "1px solid #873c58",
        borderRadius: "6px",
        textDecoration: "none",
        fontSize: "14px",
        fontWeight: "bold",
        cursor: "pointer"
    },

    imageCard: {
        background: "#f4dfdf",
        padding: "12px",
        borderRadius: "12px",
        width: "100%",
        maxWidth: "350px"
    },

    image: {
        width: "100%",
        height: "190px",
        objectFit: "cover",
        borderRadius: "8px"
    },

    error: {
        color: "red",
        fontSize: "13px"
    },

    // footer: {
    //     background: "#f7e9e3",
    //     padding: "20px 6%"
    // }
};

export default Login;
