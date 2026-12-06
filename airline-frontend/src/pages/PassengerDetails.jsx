import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function PassengerDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    // Receive information from the Seat Selection page
    const { flightId, flight, seatNumber, seatId } = location.state || {};

    const [passenger, setPassenger] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        age: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setPassenger({
            ...passenger,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!flightId || !seatNumber) {
            alert("Please select a flight and seat first.");
            navigate("/flights/search");
            return;
        }

        if (!seatId) {
            alert(
                `You selected seat ${seatNumber}, but its database ID ` +
                "has not been passed to this page yet."
            );
            return;
        }

        setLoading(true);

        try {
            // STEP 1: Save passenger details without seat information
            const passengerResponse = await axios.post(
                "http://localhost:8080/api/passengers",
                {
                    ...passenger,
                    age: Number(passenger.age)
                }
            );

           // const passengerId = passengerResponse.data.id;

            // STEP 1: Check the response received from backend
console.log("Complete Passenger Response:", passengerResponse);

// STEP 2: Check saved passenger details
console.log("Passenger Data:", passengerResponse.data);

// STEP 3: Check generated passenger ID
console.log("Generated Passenger ID:", passengerResponse.data.id);

// STEP 4: Store generated ID
const passengerId = passengerResponse.data.id;

// STEP 5: Validate passenger ID
if (!passengerId) {
    throw new Error("Passenger ID was not received from backend");
}

            // STEP 2: Get logged-in user information
            const savedUser = localStorage.getItem("user");
            const user = savedUser ? JSON.parse(savedUser) : null;

            if (!user?.id) {
                alert(
                    "Passenger saved, but the logged-in user ID was not found. " +
                    "Please check your Login.jsx storage code."
                );
                return;
            }


        console.log("Sending Booking Data:", {
            user: { id: user.id },
            flight: { id: Number(flightId) },
            passenger: { id: passengerId },
            seat: { id: Number(seatId) },
            bookingDate: new Date().toISOString().slice(0, 19),
            status: "PENDING"
        });

            // STEP 3: Create booking with passenger, flight and seat
            const bookingResponse = await axios.post(
                "http://localhost:8080/api/bookings",
                {
                    user: { id: user.id },
                    flight: { id: Number(flightId) },
                    passenger: { id: passengerId },
                    seat: { id: Number(seatId) },
                    bookingDate: new Date().toISOString().slice(0, 19),
                    status: "PENDING"
                }
            );

            console.log("Booking created:", bookingResponse.data);

            // STEP 4: Navigate to Payment page
            navigate("/payment", {
                state: {
                    bookingId: bookingResponse.data.bookingId,
                    flightId: flightId,
                    flight: flight,
                    seatNumber: seatNumber,
                    seatId: seatId,
                    passenger: passenger
                }
            });

        } catch (error) {
            console.error(
                "Booking error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Unable to complete booking. Please check the backend error."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!flightId || !seatNumber) {
        return (
            <div style={styles.page}>
                <div style={styles.container}>
                    <h2>Please select a flight and seat first.</h2>

                    <button
                        style={styles.button}
                        onClick={() => navigate("/flights/search")}
                    >
                        Back to Flight Search
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.heading}>Passenger Details</h1>

                <p style={styles.subtitle}>
                    Enter the passenger information for your booking
                </p>

                <div style={styles.selectedSeat}>
                    <strong>Flight:</strong>{" "}
                    {flight?.flightNumber || `Flight ID ${flightId}`}
                    <br />
                    <strong>Selected Seat:</strong> {seatNumber}
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={styles.row}>
                        <div style={styles.field}>
                            <label>First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={passenger.firstName}
                                onChange={handleChange}
                                placeholder="Enter first name"
                                required
                            />
                        </div>

                        <div style={styles.field}>
                            <label>Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={passenger.lastName}
                                onChange={handleChange}
                                placeholder="Enter last name"
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.field}>
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={passenger.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={passenger.phoneNumber}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            required
                        />
                    </div>

                    <div style={styles.field}>
                        <label>Age</label>
                        <input
                            type="number"
                            name="age"
                            min="1"
                            value={passenger.age}
                            onChange={handleChange}
                            placeholder="Enter age"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Continue"}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
    },
    container: {
        width: "500px",
        maxWidth: "100%",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    },
    heading: {
        textAlign: "center",
        marginBottom: "10px"
    },
    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: "30px"
    },
    row: {
        display: "flex",
        flexWrap: "wrap",
        gap: "15px"
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: "7px",
        marginBottom: "20px",
        flex: 1
    },
    selectedSeat: {
        backgroundColor: "#eef2ff",
        padding: "12px",
        borderRadius: "6px",
        marginBottom: "20px",
        textAlign: "center",
        lineHeight: "1.8"
    },
    button: {
        width: "100%",
        padding: "13px",
        backgroundColor: "#333",
        color: "white",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default PassengerDetails;
