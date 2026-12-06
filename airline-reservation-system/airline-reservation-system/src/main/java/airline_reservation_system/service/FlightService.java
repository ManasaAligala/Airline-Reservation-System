
package airline_reservation_system.service;

import java.util.List;

import airline_reservation_system.dto.FlightSearchResponse;
import airline_reservation_system.entity.Flight;

public interface FlightService {

    Flight createFlight(Flight flight);

    List<Flight> getAllFlights();

    Flight getFlightById(Long id);

    Flight updateFlight(Long id, Flight flight);

    void deleteFlight(Long id);

    List<FlightSearchResponse> searchFlights(
            String from,
            String to,
            String date
    );

    // Connect the selected Schedule Server flight
    Flight connectScheduleFlight(Long scheduleFlightId);
}
