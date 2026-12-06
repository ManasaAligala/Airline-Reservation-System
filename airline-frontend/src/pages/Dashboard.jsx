
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    const [profileOpen, setProfileOpen] = useState(false);
    const navigate = useNavigate();

    const email = localStorage.getItem("email") || "Customer";
    const customerName = email.split("@")[0];
    const initial = customerName.charAt(0).toUpperCase();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("role");
        navigate("/", { replace: true });
    };

    return (
        <div className="customer-dashboard">

            {/* NAVIGATION BAR */}
            <nav className="customer-navbar">

                <Link to="/dashboard" className="customer-logo">
                    ✈ SKYWARD AIRLINES
                </Link>

                <div className="customer-nav-links">
                    <Link to="/dashboard">Home</Link>
                    <Link to="/flights/search">Search Flights</Link>
                    <Link to="/my-bookings">My Bookings</Link>

                    {/* PROFILE DROPDOWN */}
                    <div className="profile-container">

                        <button
                            className="profile-icon"
                            onClick={() => setProfileOpen(!profileOpen)}
                            aria-label="Open profile menu"
                            aria-expanded={profileOpen}
                        >
                            {initial}
                        </button>

                        {profileOpen && (
                            <div className="profile-dropdown">

                                <div className="profile-user-info">
                                    <div className="profile-avatar">
                                        {initial}
                                    </div>

                                    <div>
                                        <strong>{customerName}</strong>
                                        <p>{email}</p>
                                    </div>
                                </div>

                                <hr />

                                <Link to="/profile">
                                    👤 My Profile
                                </Link>

                                <Link to="/profile">
                                    ✏️ Edit Personal Details
                                </Link>

                                <Link to="/my-bookings">
                                    🎫 My Bookings
                                </Link>

                                <hr />

                                <button
                                    className="logout-button"
                                    onClick={handleLogout}
                                >
                                    ↪ Logout
                                </button>

                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* WELCOME SECTION */}
            <section className="customer-hero">

                <div className="customer-hero-content">
                    <p className="customer-hero-label">
                        YOUR JOURNEY STARTS HERE
                    </p>

                    <h1>Welcome, {customerName}!</h1>

                    <p>
                        Discover new destinations, search flights
                        and enjoy a comfortable journey with us.
                    </p>

                    <Link
                        to="/flights/search"
                        className="customer-primary-button"
                    >
                        Search Flights →
                    </Link>
                </div>

            </section>

            {/* QUICK ACCESS */}
            <section className="customer-content">

                <div className="customer-section-heading">
                    <h2>Your Travel Dashboard</h2>
                    <p>Manage your journeys in one place.</p>
                </div>

                <div className="customer-card-grid">

                    <Link
                        to="/flights/search"
                        className="customer-card"
                    >
                        <span className="customer-card-icon">✈️</span>
                        <h3>Search Flights</h3>
                        <p>Find flights to your favourite destinations.</p>
                        <span className="customer-card-link">
                            Search Now →
                        </span>
                    </Link>

                    <Link
                        to="/my-bookings"
                        className="customer-card"
                    >
                        <span className="customer-card-icon">🎫</span>
                        <h3>My Bookings</h3>
                        <p>View and manage your flight reservations.</p>
                        <span className="customer-card-link">
                            View Bookings →
                        </span>
                    </Link>

                    <Link
                        to="/profile"
                        className="customer-card"
                    >
                        <span className="customer-card-icon">👤</span>
                        <h3>My Profile</h3>
                        <p>Update your personal and account details.</p>
                        <span className="customer-card-link">
                            Edit Profile →
                        </span>
                    </Link>

                    <Link
                        to="/my-bookings"
                        className="customer-card"
                    >
                        <span className="customer-card-icon">🧾</span>
                        <h3>Tickets & Receipts</h3>
                        <p>Access your booking tickets and receipts.</p>
                        <span className="customer-card-link">
                            View Documents →
                        </span>
                    </Link>

                </div>

            </section>

            {/* FOOTER */}
            <footer className="customer-footer">
                <h3>SKYWARD AIRLINES</h3>
                <p>Your journey, our responsibility.</p>
                <p>© 2026 Skyward Airlines. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Dashboard;
