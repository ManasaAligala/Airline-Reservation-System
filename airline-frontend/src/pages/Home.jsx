
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">

            {/* NAVIGATION BAR */}
            <nav className="home-navbar">
                <Link to="/" className="home-logo">
                    <span>✈</span> SKYWARD
                </Link>

                <div className="nav-links">
                    <a href="#booking">Book</a>
                    <Link to="/login">Manage</Link>
                    <Link to="/login">Check-in</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="signup-link">
                        Sign Up
                    </Link>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <p className="hero-small-title">
                            YOUR JOURNEY STARTS HERE
                        </p>

                        <h1>Explore the World</h1>

                        <p className="hero-description">
                            Discover amazing destinations and enjoy
                            comfortable journeys with Skyward Airlines.
                        </p>
                    </div>

                    {/* BOOKING PANEL */}
                    <div className="booking-panel" id="booking">
                        <div className="booking-heading">
                            <h2>Book Your Flight</h2>
                            <span>Find your next journey</span>
                        </div>

                        <div className="booking-fields">
                            <div className="booking-field">
                                <label>FROM</label>
                                <select defaultValue="Hyderabad">
                                    <option>Hyderabad</option>
                                    <option>Delhi</option>
                                    <option>Mumbai</option>
                                    <option>Bangalore</option>
                                    <option>Chennai</option>
                                    <option>Kolkata</option>
                                </select>
                            </div>

                            <div className="booking-field">
                                <label>TO</label>
                                <select defaultValue="Delhi">
                                    <option>Delhi</option>
                                    <option>Hyderabad</option>
                                    <option>Mumbai</option>
                                    <option>Bangalore</option>
                                    <option>Chennai</option>
                                    <option>Kolkata</option>
                                </select>
                            </div>

                            <div className="booking-field">
                                <label>TRAVEL DATE</label>
                                <input
                                    type="date"
                                    min={new Date().toLocaleDateString("en-CA")}
                                />
                            </div>

                            <div className="booking-field">
                                <label>PASSENGERS</label>
                                <select defaultValue="1 Passenger">
                                    <option>1 Passenger</option>
                                    <option>2 Passengers</option>
                                    <option>3 Passengers</option>
                                    <option>4 Passengers</option>
                                    <option>5 Passengers</option>
                                </select>
                            </div>

                            <button
                                className="search-flight-button"
                                onClick={() => navigate("/login")}
                            >
                                Search Flights →
                            </button>
                        </div>

                        <p className="booking-note">
                            Login to continue with your flight booking.
                        </p>
                    </div>
                </div>
            </section>

            {/* DESTINATIONS */}
            <section className="destinations-section">
                <div className="section-heading">
                    <div>
                        <p>TRAVEL INSPIRATION</p>
                        <h2>Explore Popular Destinations</h2>
                    </div>

                    <Link to="/login">Explore Flights →</Link>
                </div>

                <div className="destination-grid">

                    <div className="destination-card">
                        <img
                            src="https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=700"
                            alt="Delhi"
                        />
                        <div className="destination-info">
                            <h3>Delhi</h3>
                            <p>Explore India's capital</p>
                        </div>
                    </div>

                    <div className="destination-card">
                        <img
                            src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=700"
                            alt="Mumbai"
                        />
                        <div className="destination-info">
                            <h3>Mumbai</h3>
                            <p>Experience the city of dreams</p>
                        </div>
                    </div>

                    <div className="destination-card">
                        <img
                            src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=700"
                            alt="Hyderabad"
                        />
                        <div className="destination-info">
                            <h3>Hyderabad</h3>
                            <p>Discover the city of pearls</p>
                        </div>
                    </div>

                </div>
            </section>

            {/* FOOTER */}
            <footer className="home-footer">
                <h3>SKYWARD AIRLINES</h3>
                <p>Your journey, our responsibility.</p>
                <p>© 2026 Skyward Airlines. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Home;
