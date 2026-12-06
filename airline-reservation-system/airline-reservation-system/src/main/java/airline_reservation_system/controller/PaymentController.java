
package airline_reservation_system.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import airline_reservation_system.entity.Payment;
import airline_reservation_system.service.PaymentService;
import org.springframework.web.bind.annotation.RequestBody;
import airline_reservation_system.dto.RazorpayVerificationRequest;



@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    @Value("${razorpay.key.id}")
    private String razorpayKeyId;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Get all payments
    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    // Get payment by database ID
    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id);
    }

    // Get payment by internal payment ID
    @GetMapping("/payment-id/{paymentId}")
    public Payment getPaymentByPaymentId(
            @PathVariable String paymentId) {
        return paymentService.getPaymentByPaymentId(paymentId);
    }

    // Create internal payment and Razorpay order
    @PostMapping("/create-order")
   public Map<String, Object> createOrder(
        @RequestParam String bookingId,
        @RequestParam String paymentMethod) { 

        // Step 1: Create payment in our database
      Payment payment = paymentService.initiatePayment(
        bookingId,
        paymentMethod
    );



        // Step 2: Create Razorpay order
        paymentService.createRazorpayOrder(payment.getPaymentId());

        // Step 3: Return checkout information to frontend
        return Map.of(
                "key", razorpayKeyId,
                "paymentId", payment.getPaymentId(),
                "razorpayOrderId", payment.getRazorpayOrderId(),
                "amount", Math.round(payment.getAmount() * 100),
                "currency", "INR"
        );
    }

    // Verify Razorpay payment
    @PostMapping("/verify")
        public Payment verifyPayment(
        @RequestBody RazorpayVerificationRequest request) {

            return paymentService.verifyRazorpayPayment(
            request.getRazorpayOrderId(),
            request.getRazorpayPaymentId(),
            request.getRazorpaySignature()
        );
    }

    // Request refund
    @PutMapping("/refund/{paymentId}")
    public Payment requestRefund(
            @PathVariable String paymentId) {
        return paymentService.requestRefund(paymentId);
    }

    // Complete refund
    @PutMapping("/refund/complete/{paymentId}")
    public Payment completeRefund(
            @PathVariable String paymentId) {
        return paymentService.completeRefund(paymentId);
    }
}
