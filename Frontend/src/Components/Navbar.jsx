
import { Link, useLocation } from "react-router-dom";

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav style={styles.navbar}>

            {/* Logo */}
            <Link to="/login" style={styles.logo}>
                La Beaute
            </Link>

            {/* Navigation Links */}
            <div style={styles.navLinks}>

                <Link
                    to="/login"
                    style={isActive("/login") ? styles.activeLink : styles.navLink}
                >
                    Home
                </Link>

                <Link
                    to="/products"
                    style={isActive("/products") ? styles.activeLink : styles.navLink}
                >
                    Products
                </Link>

                <Link
                    to="/services"
                    style={isActive("/services") ? styles.activeLink : styles.navLink}
                >
                    Services
                </Link>

            </div>

            {/* Login */}
            <Link
                to="/login"
                style={styles.signInButton}
            >
                Sign In
            </Link>

        </nav>
    );
}

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 7%",
        backgroundColor: "#ffffff",
        boxShadow: "0 3px 12px rgba(135, 60, 88, 0.10)"
    },

    logo: {
        color: "#873c58",
        fontSize: "26px",
        fontWeight: "bold",
        textDecoration: "none",
        letterSpacing: "1px"
    },

    navLinks: {
        display: "flex",
        alignItems: "center",
        gap: "15px"
    },

    navLink: {
        textDecoration: "none",
        color: "#542536",
        padding: "10px 18px",
        borderRadius: "25px",
        fontSize: "14px",
        fontWeight: "bold"
    },

    activeLink: {
        textDecoration: "none",
        color: "#873c58",
        backgroundColor: "#f9edf1",
        padding: "10px 18px",
        borderRadius: "25px",
        fontSize: "14px",
        fontWeight: "bold"
    },

    signInButton: {
        textDecoration: "none",
        color: "#ffffff",
        backgroundColor: "#873c58",
        padding: "11px 24px",
        borderRadius: "25px",
        fontSize: "14px",
        fontWeight: "bold",
        boxShadow: "0 3px 8px rgba(135, 60, 88, 0.25)"
    }
};

export default Navbar;
