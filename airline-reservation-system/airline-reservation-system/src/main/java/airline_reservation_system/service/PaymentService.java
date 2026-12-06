
package airline_reservation_system.service;

import java.time.LocalDateTime;
import java.util.List;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;

import airline_reservation_system.entity.Booking;
import airline_reservation_system.entity.Payment;
import airline_reservation_system.repository.BookingRepository;
import airline_reservation_system.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final EmailService emailService;
   // private final ReceiptPdfService receiptPdfService;
    private final RazorpayClient razorpayClient;
    private final String razorpayKeySecret;
    

    public PaymentService(
            PaymentRepository paymentRepository,
            BookingRepository bookingRepository,
            EmailService emailService,
            RazorpayClient razorpayClient,
          //  ReceiptPdfService receiptPdfService,
            @Value("${razorpay.key.secret}") String razorpayKeySecret) {

        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
        this.emailService = emailService;
        //this.receiptPdfService = receiptPdfService;
        this.razorpayClient = razorpayClient;
        this.razorpayKeySecret = razorpayKeySecret;
    }

    // Handle payment failure
    public Payment handlePaymentFailure(String paymentId) {

        Payment payment = paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() -> new RuntimeException(
                        "Payment not found: " + paymentId));

        if ("SUCCESS".equals(payment.getPaymentStatus())) {
            throw new RuntimeException(
                    "A successful payment cannot be marked as failed");
        }

        payment.setPaymentStatus("FAILED");

        return paymentRepository.save(payment);
    }

    // Get all payments
    public List<Payment> getAllPayments() {

        return paymentRepository.findAll();
    }

    // Get payment by database ID
    public Payment getPaymentById(Long id) {

        return paymentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));
    }

    // Get payment by internal payment ID
    public Payment getPaymentByPaymentId(String paymentId) {

        return paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));
    }

    // Create internal payment record
    public Payment initiatePayment(
            String bookingId,
            
            String paymentMethod) {

        Booking booking = bookingRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new RuntimeException(
                        "Booking not found: " + bookingId));

        Double fare = booking.getFare();
        if (fare == null || !Double.isFinite(fare) || fare <= 0) {
            throw new RuntimeException("Invalid payment amount");
        }

        if (!"PENDING".equals(booking.getStatus())) {
            throw new RuntimeException(
                    "Only pending bookings can be paid");
        }

        Payment payment = new Payment();

        long paymentCount = paymentRepository.count() + 1;

        payment.setPaymentId(
                "PAY" + String.format("%03d", paymentCount));

        payment.setBooking(booking);
        payment.setAmount(booking.getFare());
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentStatus("PENDING");
        payment.setPaymentDate(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    // Create Razorpay Order
    public Order createRazorpayOrder(String paymentId) {

        Payment payment = paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() -> new RuntimeException(
                        "Payment not found: " + paymentId));

        if (!"PENDING".equals(payment.getPaymentStatus())) {
            throw new RuntimeException(
                    "Payment is not in PENDING status");
        }

        if (payment.getRazorpayOrderId() != null) {
            throw new RuntimeException(
                    "A Razorpay order already exists for this payment");
        }

        try {

            // Convert rupees into paise
            long amountInPaise = Math.round(payment.getAmount() * 100);

            if (amountInPaise <= 0 || amountInPaise > Integer.MAX_VALUE) {
                throw new RuntimeException("Invalid payment amount");
            }

            // Prepare Razorpay order details
            JSONObject orderRequest = new JSONObject();

            orderRequest.put("amount", amountInPaise);
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", payment.getPaymentId());

            // Create order through Razorpay
            Order order = razorpayClient.orders.create(orderRequest);

            // Save Razorpay order ID
            payment.setRazorpayOrderId(order.get("id"));

            paymentRepository.save(payment);

            return order;

        } catch (RazorpayException e) {

            throw new RuntimeException(
                    "Unable to create Razorpay order: " + e.getMessage());
        }
    }

    // Verify Razorpay Payment
    @Transactional
    public Payment verifyRazorpayPayment(
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) {

        try {

            // Find our payment record
            Payment payment = paymentRepository
                    .findByRazorpayOrderId(razorpayOrderId)
                    .orElseThrow(() -> new RuntimeException(
                            "Payment record not found"));

            // Prevent processing the same successful payment twice
            if ("SUCCESS".equals(payment.getPaymentStatus())) {

                if (razorpayPaymentId.equals(
                        payment.getRazorpayPaymentId())) {
                    return payment;
                }

                throw new RuntimeException(
                        "This payment has already been completed");
            }

            // Prepare signature verification payload
            String payload =
                    razorpayOrderId + "|" + razorpayPaymentId;

            // Verify signature using Razorpay Key Secret
            boolean isValid = Utils.verifySignature(
                    payload,
                    razorpaySignature,
                    razorpayKeySecret
            );

            if (!isValid) {
                throw new RuntimeException(
                        "Invalid Razorpay payment signature");
            }

            // Fetch actual payment details from Razorpay
            com.razorpay.Payment razorpayPayment =
                    razorpayClient.payments.fetch(razorpayPaymentId);

            // Confirm that the fetched payment belongs to our order
            String actualOrderId = razorpayPayment.get("order_id");

            if (!razorpayOrderId.equals(actualOrderId)) {
                throw new RuntimeException(
                        "Razorpay order ID does not match");
            }

            // Check actual payment status
            String actualStatus = razorpayPayment.get("status");

            if (!"captured".equalsIgnoreCase(actualStatus)) {
                throw new RuntimeException(
                        "Payment is not captured yet. Current status: "
                                + actualStatus);
            }

            // Verify amount
            Number actualAmount =
                    (Number) razorpayPayment.get("amount");

            long expectedAmount =
                    Math.round(payment.getAmount() * 100);

            if (actualAmount == null
                    || actualAmount.longValue() != expectedAmount) {
                throw new RuntimeException(
                        "Payment amount does not match");
            }

            // Verify currency
            String currency = razorpayPayment.get("currency");

            if (!"INR".equals(currency)) {
                throw new RuntimeException(
                        "Payment currency does not match");
            }

            // Store Razorpay payment ID
            payment.setRazorpayPaymentId(razorpayPaymentId);

            // Mark payment successful only after verification
            payment.setPaymentStatus("SUCCESS");

            paymentRepository.save(payment);

            // Confirm booking and send confirmation email
            return handlePaymentSuccess(payment.getPaymentId());

        } catch (RazorpayException e) {

            throw new RuntimeException(
                    "Razorpay verification failed: " + e.getMessage());
        }
    }

    // Handle successful verified payment
    @Transactional
    public Payment handlePaymentSuccess(String paymentId) {

        Payment payment = paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() -> new RuntimeException(
                        "Payment not found: " + paymentId));

        // Never confirm a payment that has not been verified
        if (!"SUCCESS".equals(payment.getPaymentStatus())
                || payment.getRazorpayPaymentId() == null) {

            throw new RuntimeException(
                    "Payment must be verified before confirming booking");
        }

        Booking booking = payment.getBooking();

        // Avoid sending duplicate confirmation emails
        if ("CONFIRMED".equals(booking.getStatus())) {
            return payment;
        }

        // Confirm booking
        booking.setStatus("CONFIRMED");

        bookingRepository.save(booking);

        // Send confirmation email
        if (booking.getPassenger() != null
                && booking.getPassenger().getEmail() != null) {

            String email = booking.getPassenger().getEmail();

            String subject = "Payment Confirmation - "
                    + payment.getPaymentId();

            String message =
                    "Dear " + booking.getPassenger().getFirstName() + ",\n\n"
                    + "Your payment has been completed successfully.\n\n"
                    + "Payment ID: " + payment.getPaymentId() + "\n"
                    + "Razorpay Payment ID: "
                    + payment.getRazorpayPaymentId() + "\n"
                    + "Booking ID: " + booking.getBookingId() + "\n"
                    + "Amount: " + payment.getAmount() + "\n"
                    + "Payment Method: " + payment.getPaymentMethod() + "\n"
                    + "Payment Status: SUCCESS\n"
                    + "Booking Status: CONFIRMED\n\n"
                    + "Thank you for choosing our Airline Reservation System.\n\n"
                    + "Have a safe journey!";

         //  byte[] receiptPdf = receiptPdfService.generateReceipt(payment);

          String filename = "Booking_Receipt_"
 + booking.getBookingId() + ".pdf";


        }

        return paymentRepository.save(payment);
    }

    // Request refund
    public Payment requestRefund(String paymentId) {

        Payment payment = paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() -> new RuntimeException(
                        "Payment not found: " + paymentId));

        if (!"SUCCESS".equals(payment.getPaymentStatus())) {
            throw new RuntimeException(
                    "Refund can only be requested for a successful payment");
        }

        payment.setPaymentStatus("REFUND_PENDING");

        return paymentRepository.save(payment);
    }

    // Complete refund
    public Payment completeRefund(String paymentId) {

        Payment payment = paymentRepository.findByPaymentId(paymentId)
                .orElseThrow(() -> new RuntimeException(
                        "Payment not found: " + paymentId));

        if (!"REFUND_PENDING".equals(payment.getPaymentStatus())) {
            throw new RuntimeException(
                    "Payment must be in REFUND_PENDING status");
        }

        payment.setPaymentStatus("REFUNDED");

        return paymentRepository.save(payment);
    }
}
