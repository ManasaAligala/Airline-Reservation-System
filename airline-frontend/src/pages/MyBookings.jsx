import React, { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./MyBookings.css";

// Sample data for testing.
// Later, replace this array with the data returned by your backend.
const sampleBookings = [
    {
        id: "BK021",
        flightNumber: "6E-2479",
        airline: "IndiGo",
        origin: "Delhi",
        originCode: "DEL",
        destination: "Hyderabad",
        destinationCode: "HYD",
        arrival: "08:30 PM",
        departed: "01:30 PM",
        terminal: "Terminal 2",
        gate: "Gate C12",
        passenger: "Arjun Byri",
        flightStatus: "On Time",
        bookingStatus: "CONFIRMED",
        tripStatus: "Upcoming",
    },
    {
        id: "BK020",
        flightNumber: "AI-877",
        airline: "Air India",
        origin: "Delhi",
        originCode: "DEL",
        destination: "Mumbai",
        destinationCode: "BOM",
        arrival: "06:45 PM",
        departed: "12:40 PM",
        terminal: "Terminal 3",
        gate: "Gate A08",
        passenger: "Manasa Aligala",
        flightStatus: "Scheduled",
        bookingStatus: "CONFIRMED",
        tripStatus: "Upcoming",
    },
    {
        id: "BK019",
        flightNumber: "G8-285",
        airline: "Go First",
        origin: "Bengaluru",
        originCode: "BLR",
        destination: "Delhi",
        destinationCode: "DEL",
        arrival: "05:20 PM",
        departed: "12:10 PM",
        terminal: "Terminal 1",
        gate: "Gate B04",
        passenger: "Arjun Byri",
        flightStatus: "Delayed",
        bookingStatus: "CONFIRMED",
        tripStatus: "Upcoming",
    },
    {
        id: "BK018",
        flightNumber: "I5-787",
        airline: "AirAsia",
        origin: "Delhi",
        originCode: "DEL",
        destination: "Bengaluru",
        destinationCode: "BLR",
        arrival: "11:15 AM",
        departed: "06:00 AM",
        terminal: "Terminal 2",
        gate: "Gate D10",
        passenger: "Arjun Byri",
        flightStatus: "On Time",
        bookingStatus: "CONFIRMED",
        tripStatus: "Completed",
    },
    {
        id: "BK017",
        flightNumber: "6E-932",
        airline: "IndiGo",
        origin: "Mumbai",
        originCode: "BOM",
        destination: "Hyderabad",
        destinationCode: "HYD",
        arrival: "09:30 PM",
        departed: "04:00 PM",
        terminal: "Terminal 1",
        gate: "Gate C05",
        passenger: "Manasa Aligala",
        flightStatus: "Cancelled",
        bookingStatus: "CANCELLED",
        tripStatus: "Cancelled",
    },
];

const filterTabs = ["All bookings", "Upcoming", "Completed", "Cancelled"];

function Bookings({
    bookings = sampleBookings,
    onViewDetails,
    onDownloadTicket,
    onNewBooking,
}) {
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("All bookings");
    const [searchText, setSearchText] = useState("");

    // Filter bookings using the selected tab and search text.
    const filteredBookings = useMemo(() => {
        const search = searchText.trim().toLowerCase();

        return bookings.filter((booking) => {
            const matchesTab =
                activeTab === "All bookings" ||
                booking.tripStatus?.toLowerCase() === activeTab.toLowerCase();

            const searchableText = [
                booking.id,
                booking.flightNumber,
                booking.airline,
                booking.origin,
                booking.originCode,
                booking.destination,
                booking.destinationCode,
                booking.passenger,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch = searchableText.includes(search);

            return matchesTab && matchesSearch;
        });
    }, [bookings, activeTab, searchText]);

    const handleViewDetails = (booking) => {
        if (onViewDetails) {
            onViewDetails(booking);
        } else {
            console.log("View booking details:", booking);
        }
    };

    const handleDownloadTicket = (booking) => {
        if (onDownloadTicket) {
            onDownloadTicket(booking);
        } else {
            console.log("Download ticket:", booking);
            alert("Connect your ticket download function here.");
        }
    };

    const handleNewBooking = () => {
        if (onNewBooking) {
            onNewBooking();
        } else {
            navigate("/flight-search");
        }
    };

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case "on time":
                return "status-on-time";
            case "delayed":
                return "status-delayed";
            case "cancelled":
                return "status-cancelled";
            default:
                return "status-scheduled";
        }
    };

    return (
        <div className="bookings-layout">
            {/* LEFT SIDEBAR */}
            <aside className="bookings-sidebar">
                <div className="airline-brand">
                    <div className="brand-icon">✈</div>
                    <div>
                        <h2>Skyline</h2>
                        <span>Airlines</span>
                    </div>
                </div>

                <p className="sidebar-label">MENU</p>

                <nav className="sidebar-navigation">
                    <NavLink to="/dashboard" className="sidebar-link">
                        <span>▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/bookings"
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span>▤</span>
                        Bookings
                    </NavLink>

                    <NavLink to="/weather" className="sidebar-link">
                        <span>☀</span>
                        Weather
                    </NavLink>

                    <NavLink to="/flights" className="sidebar-link">
                        <span>✈</span>
                        Flights
                    </NavLink>

                    <NavLink to="/profile" className="sidebar-link">
                        <span>◉</span>
                        Profile
                    </NavLink>
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-help-icon">?</div>
                    <div>
                        <strong>Need help?</strong>
                        <span>Contact our support team</span>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="bookings-main">
                <header className="bookings-header">
                    <div>
                        <h1>Bookings</h1>
                        <p>
                            View and manage all your upcoming, active, and past trips.
                        </p>
                    </div>

                    <div className="header-actions">
                        <div className="booking-search">
                            <span className="search-icon">⌕</span>
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchText}
                                onChange={(event) =>
                                    setSearchText(event.target.value)
                                }
                            />
                            <button
                                type="button"
                                className="filter-icon-button"
                                aria-label="Search bookings"
                                onClick={() => setSearchText(searchText.trim())}
                            >
                                ☷
                            </button>
                        </div>

                        <button
                            type="button"
                            className="new-booking-button"
                            onClick={handleNewBooking}
                        >
                            + New Booking
                        </button>
                    </div>
                </header>

                {/* STATUS FILTER TABS */}
                <div className="booking-tabs">
                    {filterTabs.map((tab) => (
                        <button
                            type="button"
                            key={tab}
                            className={`booking-tab ${
                                activeTab === tab ? "selected" : ""
                            }`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* BOOKING COUNT */}
                <div className="booking-results-heading">
                    <h2>Your trips</h2>
                    <span>
                        {filteredBookings.length} booking
                        {filteredBookings.length !== 1 ? "s" : ""}
                    </span>
                </div>

                {/* BOOKING CARDS */}
                {filteredBookings.length > 0 ? (
                    <div className="booking-card-grid">
                        {filteredBookings.map((booking) => (
                            <article className="booking-card" key={booking.id}>
                                {/* CARD HEADER */}
                                <div className="booking-card-header">
                                    <div>
                                        <span className="flight-number-label">
                                            FLIGHT NUMBER
                                        </span>
                                        <h3>{booking.flightNumber}</h3>
                                        <span className="airline-name">
                                            {booking.airline}
                                        </span>
                                    </div>

                                    <span
                                        className={`flight-status ${getStatusClass(
                                            booking.flightStatus
                                        )}`}
                                    >
                                        {booking.flightStatus}
                                    </span>
                                </div>

                                {/* ROUTE */}
                                <div className="booking-route">
                                    <div className="route-location">
                                        <strong>{booking.originCode}</strong>
                                        <span>{booking.origin}</span>
                                    </div>

                                    <div className="route-middle">
                                        <div className="route-line" />
                                        <span>✈</span>
                                        <div className="route-line" />
                                    </div>

                                    <div className="route-location destination">
                                        <strong>{booking.destinationCode}</strong>
                                        <span>{booking.destination}</span>
                                    </div>
                                </div>

                                <div className="booking-divider" />

                                {/* TRIP DETAILS */}
                                <div className="booking-details">
                                    <div className="booking-detail-row">
                                        <span>Arrival</span>
                                        <strong>{booking.arrival || "—"}</strong>
                                    </div>

                                    <div className="booking-detail-row">
                                        <span>
                                            {booking.tripStatus === "Cancelled"
                                                ? "Cancelled"
                                                : "Departed"}
                                        </span>
                                        <strong>{booking.departed || "—"}</strong>
                                    </div>

                                    <div className="booking-detail-row">
                                        <span>Terminal</span>
                                        <strong>{booking.terminal || "—"}</strong>
                                    </div>

                                    <div className="booking-detail-row">
                                        <span>Gate</span>
                                        <strong>{booking.gate || "—"}</strong>
                                    </div>

                                    <div className="booking-detail-row passenger-row">
                                        <span>Passenger</span>
                                        <strong>{booking.passenger || "—"}</strong>
                                    </div>
                                </div>

                                <div className="booking-divider" />

                                {/* ACTION BUTTONS */}
                                <div className="booking-card-actions">
                                    <button
                                        type="button"
                                        className="view-details-button"
                                        onClick={() => handleViewDetails(booking)}
                                    >
                                        View Details
                                    </button>

                                    <button
                                        type="button"
                                        className="download-ticket-button"
                                        onClick={() =>
                                            handleDownloadTicket(booking)
                                        }
                                        disabled={
                                            booking.bookingStatus !== "CONFIRMED"
                                        }
                                        title={
                                            booking.bookingStatus !== "CONFIRMED"
                                                ? "Ticket is available after booking confirmation"
                                                : "Download ticket"
                                        }
                                    >
                                        Download Ticket
                                    </button>
                                </div>

                                <div className="booking-reference">
                                    Booking ID: {booking.id}
                                    <span>{booking.bookingStatus}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="no-bookings">
                        <div>✈</div>
                        <h3>No bookings found</h3>
                        <p>
                            Try another search term or select a different booking
                            filter.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Bookings;