
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentSuccess() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        bookingId,
        paymentId,
        amount,
        paymentMethod,
        passenger
    } = location.state || {};

    const passengerName = [
        passenger?.firstName,
        passenger?.lastName
    ].filter(Boolean).join(" ");

    const handleDownloadReceipt = () => {
        window.print();
    };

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
            <style>
                {`
                    @media print {
                        body {
                            background: white !important;
                        }

                        .no-print {
                            display: none !important;
                        }

                        .receipt-card {
                            box-shadow: none !important;
                            border: 1px solid #ddd !important;
                        }
                    }
                `}
            </style>

            <div className="receipt-card" style={styles.card}>

                <div style={styles.successIcon}>✓</div>

                <h1 style={styles.heading}>
                    Payment Successful!
                </h1>

                <p style={styles.subtitle}>
                    Your payment has been successfully completed.
                </p>

                <div style={styles.details}>
                    <h3>Payment Receipt</h3>

                    <p>
                        <strong>Booking ID:</strong> {bookingId}
                    </p>

                    <p>
                        <strong>Payment ID:</strong>{" "}
                        {paymentId || "Not available"}
                    </p>

                    <p>
                        <strong>Amount Paid:</strong>{" "}
                        {amount !== undefined && amount !== null
                            ? `₹${Number(amount).toFixed(2)}`
                            : "Not available"}
                    </p>

                    <p>
                        <strong>Payment Method:</strong>{" "}
                        {paymentMethod || "Not available"}
                    </p>

                    <p>
                        <strong>Passenger:</strong>{" "}
                        {passengerName || "Not available"}
                    </p>

                    <p>
                        <strong>Payment Status:</strong>{" "}
                        <span style={styles.successText}>SUCCESS</span>
                    </p>
                </div>

                <p style={styles.emailMessage}>
                    Thank you for booking with Skyline Airlines!
                    Your payment receipt will also be sent to your registered email.
                </p>

                <button
                    className="no-print"
                    style={styles.downloadButton}
                    onClick={handleDownloadReceipt}
                >
                    ↓ Download Receipt
                </button>

                <button
                    className="no-print"
                    style={styles.button}
                    onClick={() => navigate("/my-bookings")}
                >
                    View My Bookings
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

    successIcon: {
        width: "75px",
        height: "75px",
        borderRadius: "50%",
        background: "#dcfce7",
        color: "#16a34a",
        fontSize: "45px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0 auto 20px"
    },

    heading: {
        color: "#15803d"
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

    successText: {
        color: "#15803d",
        fontWeight: "bold"
    },

    emailMessage: {
        color: "#64748b",
        fontSize: "14px",
        marginBottom: "20px"
    },

    downloadButton: {
        width: "100%",
        padding: "14px",
        background: "#102448",
        color: "#fff",
        border: "none",
        borderRadius: "7px",
        fontSize: "16px",
        cursor: "pointer",
        marginBottom: "12px"
    },

    button: {
        width: "100%",
        padding: "14px",
        background: "#16a34a",
        color: "#fff",
        border: "none",
        borderRadius: "7px",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default PaymentSuccess;
