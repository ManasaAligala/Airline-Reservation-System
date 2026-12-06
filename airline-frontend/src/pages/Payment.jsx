
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
    const location = useLocation();
    const navigate = useNavigate();

    // Receive booking details from PassengerDetails page
    const {
        bookingId,
        flightId,
        flight,
        seatNumber,
        seatId,
        passenger
    } = location.state || {};

    // Check whether booking information is available
    if (!bookingId) {
        return (
            <div style={styles.container}>
                <h2>Booking Details Not Found</h2>
                <p>Please complete passenger details first.</p>

                <button
                    style={styles.button}
                    onClick={() => navigate("/flights/search")}
                >
                    Search Flights
                </button>
            </div>
        );
    }

    // Navigate to Payment Method page
    const handleContinueToPay = () => {
        navigate("/payment-method", {
            state: {
                bookingId,
                flightId,
                flight,
                seatNumber,
                seatId,
                passenger
            }
        });
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <h1 style={styles.heading}>
                    Payment
                </h1>

                <p style={styles.subtitle}>
                    Complete your payment to confirm your booking.
                </p>

                <div style={styles.section}>
                    <h3>Booking Information</h3>

                    <p>
                        <strong>Booking ID:</strong> {bookingId}
                    </p>

                    <p>
                        <strong>Booking Status:</strong>{" "}
                        <span style={styles.pending}>
                            PENDING
                        </span>
                    </p>

                    <p>
                        <strong>Flight ID:</strong> {flightId}
                    </p>

                    <p>
                        <strong>Seat Number:</strong> {seatNumber}
                    </p>
                </div>

                <div style={styles.section}>
                    <h3>Passenger Information</h3>

                    <p>
                        <strong>Name:</strong>{" "}
                        {passenger?.firstName} {passenger?.lastName}
                    </p>

                    <p>
                        <strong>Email:</strong> {passenger?.email}
                    </p>

                    <p>
                        <strong>Phone:</strong> {passenger?.phoneNumber}
                    </p>
                </div>

                <div style={styles.notice}>
                    Your booking is pending. Payment has not been
                    completed yet.
                </div>

                <button
                    style={styles.button}
                    onClick={handleContinueToPay}
                >
                    Continue to Pay
                </button>

            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f3f4f6",
        padding: "30px"
    },

    card: {
        width: "100%",
        maxWidth: "550px",
        background: "#ffffff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    },

    heading: {
        textAlign: "center",
        color: "#1e3a8a"
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: "25px"
    },

    section: {
        borderBottom: "1px solid #ddd",
        padding: "12px 0",
        marginBottom: "15px"
    },

    pending: {
        color: "#d97706",
        fontWeight: "bold"
    },

    notice: {
        background: "#fff7ed",
        color: "#9a3412",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px"
    },

    button: {
        width: "100%",
        padding: "14px",
        background: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "7px",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default Payment;
