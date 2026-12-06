
package airline_reservation_system.repository;

import airline_reservation_system.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    // Find the main database flight using its Schedule Server ID
    Optional<Flight> findByScheduleFlightId(Long scheduleFlightId);

    // Check whether a flight number already exists
    boolean existsByFlightNumber(String flightNumber);

    // Existing flight number lookup
    Optional<Flight> findByFlightNumber(String flightNumber);
}
