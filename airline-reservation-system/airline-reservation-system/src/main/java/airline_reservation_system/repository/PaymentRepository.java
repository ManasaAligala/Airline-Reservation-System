package airline_reservation_system.repository;

import airline_reservation_system.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByPaymentId(String paymentId);

    
    

    // Find payment using Razorpay order ID
    Optional<Payment> findByRazorpayOrderId(String razorpayOrderId);

    // Find payment using Razorpay payment ID
    Optional<Payment> findByRazorpayPaymentId(String razorpayPaymentId);
}
