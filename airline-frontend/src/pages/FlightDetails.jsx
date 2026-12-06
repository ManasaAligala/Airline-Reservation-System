
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const FlightDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [isConnecting, setIsConnecting] = useState(false);

    // Receive selected flight from FlightSearch
    const flight = location.state?.flight;
    const date = location.state?.date || "";
    const from = location.state?.from || "";
    const to = location.state?.to || "";

    if (!flight) {
        return (
            <div style={{ padding: "30px" }}>
                <h2>Flight details are not available.</h2>
                <p>Please return to flight search and select a flight again.</p>
                <button onClick={() => navigate("/flights/search")}>
                    Back to Search
                </button>
            </div>
        );
    }

    // Connect selected flight to Main Database
    const handleSelectSeat = async () => {
        if (!flight.id) {
            alert("Schedule Server flight ID is missing.");
            return;
        }

        try {
            setIsConnecting(true);

            // Read login token
            const token = localStorage.getItem("token");

            // Check whether token exists
            if (!token || token.trim() === "") {
                alert("Your login session is missing. Please log in again.");
                navigate("/login");
                return;
            }

            // Connect selected Schedule Server flight
            const response = await axios.post(
                `http://localhost:8080/api/flights/connect/${flight.id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            // Main Database flight ID
            const mainFlightId = response.data?.id;

            if (!mainFlightId) {
                throw new Error(
                    "Main Database flight ID was not returned."
                );
            }

            alert("Flight connected successfully! Opening seat selection.");

            navigate("/seat-selection", {
                state: {
                    flightId: mainFlightId,
                    scheduleFlightId: flight.id,
                    flight: flight,
                    date: date,
                    from: from,
                    to: to
                }
            });

        } 
catch (error) {
    console.error("Flight connection error:", error);
    console.log("HTTP Status:", error.response?.status);
    console.log("Response Data:", error.response?.data);
    console.log("Request URL:", error.config?.url);

    const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Unable to connect this flight.";

    alert(
        `Flight connection failed!\n` +
        `Status: ${error.response?.status || "No response"}\n` +
        `Reason: ${message}`
    );
}finally {
            setIsConnecting(false);
        }
    };

    const departure =
        flight.departureAirport?.name ||
        from ||
        flight.sourceCity ||
        flight.from ||
        "N/A";

    const arrival =
        flight.arrivalAirport?.name ||
        to ||
        flight.destinationCity ||
        flight.to ||
        "N/A";

    const departureCode =
        flight.departureAirport?.code || from || "N/A";

    const arrivalCode =
        flight.arrivalAirport?.code || to || "N/A";

    const duration = flight.durationMinutes
        ? `${flight.durationMinutes} minutes`
        : flight.duration || "N/A";

    const price =
        flight.price ?? flight.fare ?? flight.ticketPrice ?? "N/A";

    return (
        <div style={{
            maxWidth: "850px",
            margin: "40px auto",
            padding: "30px",
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 4px 18px rgba(0,0,0,0.1)"
        }}>

            <h1>Flight Details</h1>

            <h2>{flight.flightNumber || flight.flight || "Flight"}</h2>

            <hr />

            <p>
                <strong>Airline:</strong> {flight.airline || "N/A"}
            </p>

            <p>
                <strong>From:</strong> {departure} ({departureCode})
            </p>

            <p>
                <strong>To:</strong> {arrival} ({arrivalCode})
            </p>

            <p>
                <strong>Departure:</strong>{" "}
                {flight.departureTime || flight.scheduledDepartureTime || "N/A"}
            </p>

            <p>
                <strong>Arrival:</strong>{" "}
                {flight.arrivalTime || flight.scheduledArrivalTime || "N/A"}
            </p>

            <p>
                <strong>Travel Date:</strong> {date || "N/A"}
            </p>

            <p>
                <strong>Duration:</strong> {duration}
            </p>

            <p>
                <strong>Price:</strong>{" "}
                {price === "N/A" ? price : `₹${price}`}
            </p>

            <p>
                <strong>Status:</strong> {flight.status || "N/A"}
            </p>

            <p>
                <strong>Aircraft:</strong> {flight.aircraft?.model || "N/A"}
            </p>

            <p>
                <strong>Capacity:</strong> {flight.aircraft?.capacity || "N/A"}
            </p>

            <hr />

            <button
                type="button"
                onClick={handleSelectSeat}
                disabled={isConnecting}
                style={{
                    padding: "12px 25px",
                    background: isConnecting ? "#888888" : "#1768aa",
                    color: "white",
                    border: "none",
                    borderRadius: "7px",
                    cursor: isConnecting ? "not-allowed" : "pointer",
                    marginRight: "12px"
                }}
            >
                {isConnecting
                    ? "Connecting Flight..."
                    : "Continue to Seat Selection →"}
            </button>

            <button
                type="button"
                onClick={() => navigate("/flights/search")}
                disabled={isConnecting}
                style={{
                    padding: "12px 25px",
                    cursor: "pointer",
                    borderRadius: "7px"
                }}
            >
                ← Back to Search
            </button>

        </div>
    );
};

export default FlightDetails;
