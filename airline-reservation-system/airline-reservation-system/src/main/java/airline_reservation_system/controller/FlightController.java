
package airline_reservation_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import airline_reservation_system.dto.FlightSearchResponse;
import airline_reservation_system.entity.Flight;
import airline_reservation_system.service.FlightService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/flights")
public class FlightController {

    private final FlightService flightService;

    public FlightController(FlightService flightService) {
        this.flightService = flightService;
    }

    // Create Flight manually
    @PostMapping
    public ResponseEntity<Flight> createFlight(
            @Valid @RequestBody Flight flight) {

        Flight createdFlight = flightService.createFlight(flight);

        return new ResponseEntity<>(createdFlight, HttpStatus.CREATED);
    }

    // Get All Flights
    @GetMapping
    public ResponseEntity<List<Flight>> getAllFlights() {

        return ResponseEntity.ok(flightService.getAllFlights());
    }

    // Get Flight By Main Database ID
    @GetMapping("/{id}")
    public ResponseEntity<Flight> getFlightById(
            @PathVariable Long id) {

        return ResponseEntity.ok(flightService.getFlightById(id));
    }

    // Search flights from Schedule Server
    @GetMapping("/search")
    public ResponseEntity<List<FlightSearchResponse>> searchFlights(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam String date) {

        List<FlightSearchResponse> flights =
                flightService.searchFlights(from, to, date);

        return ResponseEntity.ok(flights);
    }

    // Connect selected Schedule Server flight to Main Database
    @PostMapping("/connect/{scheduleFlightId}")
    public ResponseEntity<Flight> connectScheduleFlight(
            @PathVariable Long scheduleFlightId) {

        Flight connectedFlight =
                flightService.connectScheduleFlight(scheduleFlightId);

        return ResponseEntity.ok(connectedFlight);
    }

    // Update Flight
    @PutMapping("/{id}")
    public ResponseEntity<Flight> updateFlight(
            @PathVariable Long id,
            @Valid @RequestBody Flight flight) {

        Flight updatedFlight =
                flightService.updateFlight(id, flight);

        return ResponseEntity.ok(updatedFlight);
    }

    // Delete Flight
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFlight(
            @PathVariable Long id) {

        flightService.deleteFlight(id);

        return ResponseEntity.ok("Flight deleted successfully");
    }
}
