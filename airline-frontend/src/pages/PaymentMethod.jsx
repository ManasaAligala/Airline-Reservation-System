
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentMethod() {
    const location = useLocation();
    const navigate = useNavigate();

    // Receive booking details from Payment page
    const {
        bookingId,
        flightId,
        flight,
        seatNumber,
        seatId,
        passenger
    } = location.state || {};

    // Store selected payment method
    const [paymentMethod, setPaymentMethod] = useState("");

    // Check booking information
    if (!bookingId) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <h2>Booking Details Not Found</h2>
                    <p>Please start your booking again.</p>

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

    // Handle payment method selection
    const handleContinue = () => {
        if (!paymentMethod) {
            alert("Please select a payment method.");
            return;
        }

        // Navigate to payment processing page
        navigate("/payment-processing", {
            state: {
                bookingId,
                flightId,
                flight,
                seatNumber,
                seatId,
                passenger,
                paymentMethod
            }
        });
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <h1 style={styles.heading}>
                    Select Payment Method
                </h1>

                <p style={styles.subtitle}>
                    Choose how you would like to pay.
                </p>

                {/* Booking Summary */}
                <div style={styles.summary}>
                    <h3>Booking Summary</h3>

                    <p>
                        <strong>Booking ID:</strong> {bookingId}
                    </p>

                    <p>
                        <strong>Passenger:</strong>{" "}
                        {passenger?.firstName} {passenger?.lastName}
                    </p>

                    <p>
                        <strong>Flight ID:</strong> {flightId}
                    </p>

                    <p>
                        <strong>Seat Number:</strong> {seatNumber}
                    </p>
                </div>

                {/* Payment Options */}
                <h3 style={styles.sectionHeading}>
                    Available Payment Methods
                </h3>

                <div style={styles.options}>

                    <label style={{
                        ...styles.option,
                        ...(paymentMethod === "UPI"
                            ? styles.selectedOption : {})
                    }}>
                        <input
                            type="radio"
                            name="paymentMethod"
                            value="UPI"
                            checked={paymentMethod === "UPI"}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        />

                        <span style={styles.optionText}>
                            <strong>UPI</strong>
                            <small>Google Pay, PhonePe, Paytm, BHIM</small>
                        </span>
                    </label>

                    <label style={{
                        ...styles.option,
                        ...(paymentMethod === "CARD"
                            ? styles.selectedOption : {})
                    }}>
                        <input
                            type="radio"
                            name="paymentMethod"
                            value="CARD"
                            checked={paymentMethod === "CARD"}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        />

                        <span style={styles.optionText}>
                            <strong>Credit / Debit Card</strong>
                            <small>Visa, Mastercard and other supported cards</small>
                        </span>
                    </label>

                    <label style={{
                        ...styles.option,
                        ...(paymentMethod === "NET_BANKING"
                            ? styles.selectedOption : {})
                    }}>
                        <input
                            type="radio"
                            name="paymentMethod"
                            value="NET_BANKING"
                            checked={paymentMethod === "NET_BANKING"}
                            onChange={(e) =>
                                setPaymentMethod(e.target.value)
                            }
                        />

                        <span style={styles.optionText}>
                            <strong>Net Banking</strong>
                            <small>Pay through your bank account</small>
                        </span>
                    </label>

                </div>

                <button
                    style={{
                        ...styles.button,
                        opacity: paymentMethod ? 1 : 0.6
                    }}
                    onClick={handleContinue}
                >
                    Continue
                </button>

                <button
                    style={styles.backButton}
                    onClick={() => navigate(-1)}
                >
                    Go Back
                </button>

                <p style={styles.notice}>
                    Your booking will remain PENDING until payment
                    is successfully completed and verified.
                </p>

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

    summary: {
        background: "#f8fafc",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "25px",
        border: "1px solid #e5e7eb"
    },

    sectionHeading: {
        color: "#1f2937",
        marginBottom: "15px"
    },

    options: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        marginBottom: "25px"
    },

    option: {
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "17px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        cursor: "pointer"
    },

    selectedOption: {
        border: "2px solid #2563eb",
        background: "#eff6ff"
    },

    optionText: {
        display: "flex",
        flexDirection: "column",
        gap: "5px"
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
    },

    notice: {
        marginTop: "20px",
        padding: "12px",
        background: "#fff7ed",
        color: "#9a3412",
        borderRadius: "7px",
        fontSize: "13px",
        textAlign: "center"
    }
};

export default PaymentMethod;
