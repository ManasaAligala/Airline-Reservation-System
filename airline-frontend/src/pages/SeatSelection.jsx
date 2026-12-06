
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const SeatSelection = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Main Airline Database Flight ID
    const flightId = location.state?.flightId;
    const flight = location.state?.flight;
    const date = location.state?.date;

    const [seats, setSeats] = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch seats belonging to the selected Main DB flight
    useEffect(() => {
        if (!flightId) return;

        const fetchSeats = async () => {
            setLoading(true);
            setError("");
            setSeats([]);
            setSelectedSeat(null);

            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `http://localhost:8080/api/seats/flight/${flightId}/available`,
                    {
                        headers: token
                            ? { Authorization: `Bearer ${token}` }
                            : {}
                    }
                );

                console.log("Main Database Flight ID:", flightId);
                console.log("Seats Backend Response:", response.data);

                const seatData = Array.isArray(response.data)
                    ? response.data
                    : response.data?.seats ||
                      response.data?.content ||
                      response.data?.data ||
                      [];

                setSeats(Array.isArray(seatData) ? seatData : []);

            } catch (err) {
                console.error("Error loading seats:", err);

                setError(
                    err.response?.status === 404
                        ? "Seat details were not found for this flight."
                        : "Unable to load available seats. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSeats();
    }, [flightId]);

    // Select an available seat
    const handleSeatClick = (seat) => {
        if (seat.status?.toUpperCase() !== "AVAILABLE") {
            return;
        }

        setSelectedSeat(seat);
    };

    // Continue to passenger details
    const handleContinue = () => {
        if (!selectedSeat) {
            alert("Please select an available seat.");
            return;
        }

        navigate("/passenger-details", {
            state: {
                flightId: Number(flightId),
                scheduleFlightId: flight?.id,
                flight: flight,
                date: date,
                seatId: selectedSeat.id,
                seatNumber: selectedSeat.seatNumber
            }
        });
    };

    if (!flightId) {
        return (
            <div style={styles.container}>
                <h1>Select Your Seat</h1>
                <p>Please select a flight before choosing a seat.</p>

                <button onClick={() => navigate("/flights/search")}>
                    Back to Flight Search
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h1>Select Your Seat</h1>

            <p>
                Flight:{" "}
                <strong>
                    {flight?.flightNumber || flight?.flight || flightId}
                </strong>
            </p>

            <p style={styles.subtitle}>
                Choose an available seat for your flight.
            </p>

            <div style={styles.legend}>
                <span>
                    <span
                        style={{
                            ...styles.legendBox,
                            backgroundColor: "green"
                        }}
                    />
                    Available
                </span>

                <span>
                    <span
                        style={{
                            ...styles.legendBox,
                            backgroundColor: "red"
                        }}
                    />
                    Booked
                </span>

                <span>
                    <span
                        style={{
                            ...styles.legendBox,
                            backgroundColor: "blue"
                        }}
                    />
                    Selected
                </span>
            </div>

            {loading && <p>Loading seats...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && seats.length === 0 && (
                <p>No seats were returned for this flight.</p>
            )}

            {!loading && seats.length > 0 && (
                <div style={styles.aircraft}>
                    <h2>✈ Aircraft</h2>

                    <div style={styles.seatGrid}>
                        {seats.map((seat) => {
                            const isSelected =
                                selectedSeat?.id === seat.id;

                            const isAvailable =
                                seat.status?.toUpperCase() === "AVAILABLE";

                            return (
                                <button
                                    type="button"
                                    key={seat.id}
                                    onClick={() => handleSeatClick(seat)}
                                    disabled={!isAvailable}
                                    title={`Seat ${seat.seatNumber} — ${seat.status}`}
                                    style={{
                                        ...styles.seat,
                                        backgroundColor: isSelected
                                            ? "blue"
                                            : isAvailable
                                                ? "green"
                                                : "red",
                                        cursor: isAvailable
                                            ? "pointer"
                                            : "not-allowed"
                                    }}
                                >
                                    {seat.seatNumber}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <div style={styles.selection}>
                {selectedSeat ? (
                    <>
                        <h3>
                            Selected Seat: {selectedSeat.seatNumber}
                        </h3>

                        <button
                            type="button"
                            style={styles.continueButton}
                            onClick={handleContinue}
                        >
                            Continue
                        </button>
                    </>
                ) : (
                    <h3>Please select an available seat</h3>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif"
    },
    subtitle: {
        color: "#666"
    },
    legend: {
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "25px",
        margin: "25px 0"
    },
    legendBox: {
        display: "inline-block",
        width: "15px",
        height: "15px",
        marginRight: "8px",
        borderRadius: "3px"
    },
    aircraft: {
        border: "2px solid #ddd",
        borderRadius: "20px",
        padding: "30px",
        maxWidth: "600px",
        margin: "auto"
    },
    seatGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(6, minmax(35px, 1fr))",
        gap: "15px",
        marginTop: "30px"
    },
    seat: {
        padding: "15px 5px",
        border: "none",
        borderRadius: "8px",
        color: "white",
        fontWeight: "bold",
        fontSize: "14px"
    },
    selection: {
        marginTop: "30px"
    },
    continueButton: {
        padding: "12px 30px",
        backgroundColor: "#333",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px"
    }
};

export default SeatSelection;


