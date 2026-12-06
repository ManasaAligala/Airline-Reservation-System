package airline_reservation_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import airline_reservation_system.entity.Seat;
import airline_reservation_system.entity.SeatStatus;

public interface SeatRepository extends JpaRepository<Seat, Long> {

    List<Seat> findByFlightIdAndStatus(Long flightId, SeatStatus status);

    List<Seat> findByFlightId(Long flightId);

    long countByFlightId(Long flightId);
}