
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentFailure() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        bookingId,
        paymentMethod,
        reason
    } = location.state || {};

    if (!bookingId) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <h2>Payment Details Not Found</h2>
                    <button
                        style={styles.button}
                        onClick={() => navigate("/flights/search")}
                    >
                        Search Flights
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <div style={styles.failureIcon}>✕</div>

                <h1 style={styles.heading}>
                    Payment Failed!
                </h1>

                <p style={styles.subtitle}>
                    Unfortunately, your payment could not be completed.
                </p>

                <div style={styles.details}>
                    <h3>Payment Information</h3>

                    <p><strong>Booking ID:</strong> {bookingId}</p>
                    <p><strong>Payment Method:</strong> {paymentMethod || "Not available"}</p>
                    <p><strong>Reason:</strong> {reason || "Payment was unsuccessful or cancelled."}</p>
                </div>

                <div style={styles.notice}>
                    Your booking has not been confirmed.
                    Please try your payment again.
                </div>

                <button
                    style={styles.button}
                    onClick={() => navigate("/payment-method", {
                        state: {
                            bookingId,
                            paymentMethod
                        }
                    })}
                >
                    Try Again
                </button>

                <button
                    style={styles.backButton}
                    onClick={() => navigate("/flights/search")}
                >
                    Back to Flight Search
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
        background: "#fff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        textAlign: "center"
    },

    failureIcon: {
        width: "75px",
        height: "75px",
        borderRadius: "50%",
        background: "#fee2e2",
        color: "#dc2626",
        fontSize: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0 auto 20px"
    },

    heading: {
        color: "#dc2626"
    },

    subtitle: {
        color: "#666"
    },

    details: {
        textAlign: "left",
        background: "#f8fafc",
        padding: "18px",
        borderRadius: "8px",
        margin: "25px 0"
    },

    notice: {
        background: "#fef2f2",
        color: "#991b1b",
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
    },

    backButton: {
        width: "100%",
        padding: "12px",
        marginTop: "10px",
        background: "#e5e7eb",
        color: "#1f2937",
        border: "none",
        borderRadius: "7px",
        fontSize: "15px",
        cursor: "pointer"
    }
};

export default PaymentFailure;
