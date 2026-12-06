package airline_reservation_system.service;

public interface EmailService {

    void sendEmail(String to, String subject, String message);

    void sendEmailWithAttachment(
            String to,
            String subject,
            String message,
            byte[] attachment,
            String filename
    );
}