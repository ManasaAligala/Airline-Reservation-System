
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function PaymentProcessing() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        bookingId,
        flightId,
        flight,
        seatNumber,
        seatId,
        passenger,
        paymentMethod
    } = location.state || {};

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load Razorpay Checkout script
    const loadRazorpay = () => {
        console.log("STEP 1: Loading Razorpay script");

        return new Promise((resolve) => {
            const script = document.createElement("script");

            script.src = "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => {
                console.log("STEP 1 SUCCESS: Razorpay script loaded");
                resolve(true);
            };

            script.onerror = () => {
                console.error("STEP 1 FAILED: Razorpay script loading failed");
                resolve(false);
            };

            document.body.appendChild(script);
        });
    };

    // Start Razorpay payment
    const handlePayment = async () => {
        try {
            setLoading(true);
            setError("");

            console.log("========== PAYMENT STARTED ==========");
            console.log("Booking ID:", bookingId);
            console.log("Payment Method:", paymentMethod);

            const loaded = await loadRazorpay();

            if (!loaded) {
                throw new Error("Unable to load Razorpay Checkout.");
            }

            // STEP 2: Create Razorpay order
            console.log("STEP 2: Calling backend create-order");

            const response = await axios.post(
                "http://localhost:8080/api/payments/create-order",
                null,
                {
                    params: {
                        bookingId: bookingId,
                        paymentMethod: paymentMethod
                    }
                }
            );

            console.log("STEP 2 SUCCESS: Backend order response");
            console.log("Order response:", response.data);

            const {
                key,
                paymentId,
                razorpayOrderId,
                amount,
                currency
            } = response.data;

            console.log("Internal Payment ID:", paymentId);
            console.log("Razorpay Order ID:", razorpayOrderId);
            console.log("Amount in paise:", amount);
            console.log("Currency:", currency);

            // STEP 3: Prepare Razorpay Checkout
            const options = {
                key: key,
                amount: amount,
                currency: currency,
                name: "Skyline Airlines",
                description: `Flight booking ${bookingId}`,
                order_id: razorpayOrderId,

                handler: async function (response) {
                    console.log("STEP 5: Razorpay payment successful");
                    console.log("Razorpay Payment ID:", response.razorpay_payment_id);
                    console.log("Razorpay Order ID:", response.razorpay_order_id);

                    try {
                        // STEP 6: Verify payment in backend
                        console.log("STEP 6: Calling backend payment verification");

                        const verifyResponse = await axios.post(
                            "http://localhost:8080/api/payments/verify",
                            {
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id,
                                razorpaySignature: response.razorpay_signature
                            }
                        );

                        console.log("STEP 6 SUCCESS: Verification response:", verifyResponse.data);

                        if (verifyResponse.data) {
                            console.log("STEP 7: Navigating to Payment Success");

                            navigate("/payment-success", {
    state: {
        bookingId,
        flightId,
        flight,
        seatNumber,
        seatId,
        passenger,
        paymentMethod,
        paymentId,
        amount: amount / 100,
        currency,
        razorpayPaymentId: response.razorpay_payment_id
    }
});
                        }

                    } catch (verificationError) {
                        console.error("STEP 6 FAILED: Payment verification error");
                        console.error("Verification error:", verificationError);
                        console.error("Verification response:", verificationError.response?.data);

                        setError(
                            "Payment verification failed. Please contact support before trying again."
                        );
                    } finally {
                        setLoading(false);
                    }
                },

                prefill: {
                    name: `${passenger?.firstName || ""} ${passenger?.lastName || ""}`,
                    email: passenger?.email || "",
                    contact: passenger?.phone || ""
                },

                theme: {
                    color: "#2563eb"
                },

                modal: {
                    ondismiss: function () {
                        console.log("Razorpay Checkout closed by user");
                        setLoading(false);
                    }
                }
            };

            console.log("STEP 3 SUCCESS: Razorpay Checkout options prepared");
            console.log("Razorpay Key ID:", key);
            console.log("Razorpay Order ID:", razorpayOrderId);
            console.log("Amount:", amount);
            console.log("Currency:", currency);

            // STEP 4: Open Razorpay
            console.log("STEP 4: Opening Razorpay Checkout");

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", function (response) {
                console.error("========== PAYMENT FAILED ==========");
                console.error("STEP 4 FAILED: Razorpay rejected payment");
                console.error("Error code:", response.error?.code);
                console.error("Description:", response.error?.description);
                console.error("Reason:", response.error?.reason);
                console.error("Source:", response.error?.source);
                console.error("Step:", response.error?.step);
                console.error("Metadata:", response.error?.metadata);

                const paymentError = response.error;

                setError(
                    `Error: ${paymentError?.code || "Unknown"}
Description: ${paymentError?.description || "Not available"}
Reason: ${paymentError?.reason || "Not available"}
Source: ${paymentError?.source || "Not available"}
Step: ${paymentError?.step || "Not available"}`
                );

                setLoading(false);
            });

            razorpay.open();

            console.log("STEP 4 SUCCESS: Razorpay Checkout opened");

        } catch (err) {
            console.error("========== PAYMENT PROCESS ERROR ==========");
            console.error("Error:", err);
            console.error("Error status:", err.response?.status);
            console.error("Error details:", err.response?.data);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to start payment."
            );

            setLoading(false);
        }
    };

    if (!bookingId || !paymentMethod) {
        return (
            <div style={styles.container}>
                <div style={styles.card}>
                    <h2>Payment Details Not Found</h2>
                    <p>Please select a payment method first.</p>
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
                <div style={styles.icon}>₹</div>

                <h1 style={styles.heading}>
                    Complete Your Payment
                </h1>

                <p style={styles.subtitle}>
                    Your booking is ready for secure payment.
                </p>

                <div style={styles.summary}>
                    <h3>Payment Information</h3>

                    <p><strong>Booking ID:</strong> {bookingId}</p>
                    <p><strong>Flight ID:</strong> {flightId}</p>
                    <p><strong>Seat Number:</strong> {seatNumber}</p>
                    <p><strong>Payment Method:</strong> {paymentMethod}</p>

                    <p>
                        <strong>Passenger:</strong>{" "}
                        {passenger?.firstName} {passenger?.lastName}
                    </p>
                </div>

                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                <button
                    style={styles.button}
                    onClick={handlePayment}
                    disabled={loading}
                >
                    {loading ? "Opening Payment..." : "Pay Securely"}
                </button>

                <button
                    style={styles.secondaryButton}
                    onClick={() => navigate("/payment-method", {
                        state: {
                            bookingId,
                            flightId,
                            flight,
                            seatNumber,
                            seatId,
                            passenger
                        }
                    })}
                    disabled={loading}
                >
                    Change Payment Method
                </button>

                <p style={styles.status}>
                    Booking Status: PENDING
                </p>

                <p style={styles.secure}>
                    Secure payment powered by Razorpay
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
        background: "#ffffff",
        padding: "35px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        textAlign: "center"
    },
    icon: {
        width: "65px",
        height: "65px",
        borderRadius: "50%",
        background: "#dbeafe",
        color: "#2563eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "30px",
        fontWeight: "bold",
        margin: "0 auto 20px"
    },
    heading: {
        color: "#1e3a8a"
    },
    subtitle: {
        color: "#666",
        marginBottom: "25px"
    },
    summary: {
        textAlign: "left",
        background: "#f8fafc",
        padding: "18px",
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
    secondaryButton: {
        width: "100%",
        padding: "12px",
        background: "#e5e7eb",
        color: "#333",
        border: "none",
        borderRadius: "7px",
        fontSize: "15px",
        cursor: "pointer",
        marginTop: "12px"
    },
    error: {
        background: "#fee2e2",
        color: "#b91c1c",
        padding: "12px",
        borderRadius: "8px",
        marginBottom: "15px",
        whiteSpace: "pre-line",
        textAlign: "left"
    },
    status: {
        marginTop: "20px",
        color: "#d97706",
        fontWeight: "bold"
    },
    secure: {
        color: "#64748b",
        fontSize: "13px",
        marginTop: "12px"
    }
};

export default PaymentProcessing;
