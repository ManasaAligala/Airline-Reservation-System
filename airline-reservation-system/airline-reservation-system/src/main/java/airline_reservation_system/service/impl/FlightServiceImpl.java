
package airline_reservation_system.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import airline_reservation_system.client.FlightScheduleClient;
import airline_reservation_system.dto.FlightSearchResponse;
import airline_reservation_system.entity.Aircraft;
import airline_reservation_system.entity.Airport;
import airline_reservation_system.entity.Flight;
import airline_reservation_system.entity.Seat;
import airline_reservation_system.entity.SeatClass;
import airline_reservation_system.entity.SeatStatus;
import airline_reservation_system.repository.AircraftRepository;
import airline_reservation_system.repository.AirportRepository;
import airline_reservation_system.repository.FlightRepository;
import airline_reservation_system.repository.SeatRepository;
import airline_reservation_system.service.FlightService;

@Service
public class FlightServiceImpl implements FlightService {

    private final FlightRepository flightRepository;
    private final FlightScheduleClient flightScheduleClient;
    private final AirportRepository airportRepository;
    private final AircraftRepository aircraftRepository;
    private final SeatRepository seatRepository;

    public FlightServiceImpl(
            FlightRepository flightRepository,
            FlightScheduleClient flightScheduleClient,
            AirportRepository airportRepository,
            AircraftRepository aircraftRepository,
            SeatRepository seatRepository) {

        this.flightRepository = flightRepository;
        this.flightScheduleClient = flightScheduleClient;
        this.airportRepository = airportRepository;
        this.aircraftRepository = aircraftRepository;
        this.seatRepository = seatRepository;
    }

    // Search flights from Schedule Server only
    @Override
    public List<FlightSearchResponse> searchFlights(
            String from, String to, String date) {

        return flightScheduleClient.searchFlights(from, to, date);
    }

    // Connect only the selected Schedule Server flight
    @Override
    @Transactional
    public Flight connectScheduleFlight(Long scheduleFlightId) {

        // Check whether this flight is already connected
        Flight existingFlight = flightRepository
                .findByScheduleFlightId(scheduleFlightId)
                .orElse(null);

        if (existingFlight != null) {
            createSeatsIfMissing(existingFlight);
            return existingFlight;
        }

        // Retrieve selected flight from Schedule Server
        FlightSearchResponse scheduleFlight =
                flightScheduleClient.getFlightById(scheduleFlightId);

        if (scheduleFlight == null) {
            throw new RuntimeException(
                    "Flight not found in Schedule Server");
        }

        // Find departure airport
        Airport departureAirport = airportRepository
                .findAllByCityIgnoreCase(scheduleFlight.getSourceCity())
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException(
                        "Departure airport not found: "
                                + scheduleFlight.getSourceCity()));

        // Find arrival airport
        Airport arrivalAirport = airportRepository
                .findAllByCityIgnoreCase(scheduleFlight.getDestinationCity())
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException(
                        "Arrival airport not found: "
                                + scheduleFlight.getDestinationCity()));

        if (departureAirport.getId().equals(arrivalAirport.getId())) {
            throw new RuntimeException(
                    "Departure and arrival airports cannot be the same");
        }

        // Use default aircraft ID 3
        Aircraft aircraft = aircraftRepository.findById(3L)
                .orElseThrow(() -> new RuntimeException(
                        "Default aircraft with ID 3 not found"));

        // Convert duration from hours into minutes
        int durationMinutes = (int) Math.round(
                scheduleFlight.getDuration() * 60);

        // Create Main Database flight
        Flight flight = new Flight();

        flight.setScheduleFlightId(scheduleFlightId);
        flight.setFlightNumber(scheduleFlight.getFlightNumber());
        flight.setAirline(scheduleFlight.getAirline());
        flight.setDepartureAirport(departureAirport);
        flight.setArrivalAirport(arrivalAirport);
        flight.setAircraft(aircraft);
        flight.setDurationMinutes(durationMinutes);
        flight.setStatus("SCHEDULED");

        Flight savedFlight = flightRepository.save(flight);

        // Generate seats only for this selected flight
        createSeatsIfMissing(savedFlight);

        return savedFlight;
    }

    // Generate seats only when this flight has no seats
    private void createSeatsIfMissing(Flight flight) {

        if (seatRepository.countByFlightId(flight.getId()) > 0) {
            return;
        }

        int capacity = flight.getAircraft().getCapacity();

        String[] columns = {"A", "B", "C", "D", "E", "F"};

        List<Seat> seats = new java.util.ArrayList<>();

        for (int i = 0; i < capacity; i++) {

            int row = (i / 6) + 1;
            String column = columns[i % 6];

            String seatNumber = row + column;

            Seat seat = new Seat(
                    seatNumber,
                    SeatClass.ECONOMY,
                    SeatStatus.AVAILABLE,
                    flight
            );

            seats.add(seat);
        }

        seatRepository.saveAll(seats);
    }

    // Create a flight manually
    @Override
    public Flight createFlight(Flight flight) {

        if (flight.getDepartureAirport().getId()
                .equals(flight.getArrivalAirport().getId())) {

            throw new RuntimeException(
                    "Departure and arrival airports cannot be the same");
        }

        if (flight.getScheduleFlightId() != null &&
                flightRepository.findByScheduleFlightId(
                        flight.getScheduleFlightId()).isPresent()) {

            throw new RuntimeException(
                    "This schedule flight is already connected");
        }

        return flightRepository.save(flight);
    }

    // Get all flights
    @Override
    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    // Get flight by ID
    @Override
    public Flight getFlightById(Long id) {

        return flightRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Flight not found with id: " + id));
    }

    // Update flight
    @Override
    public Flight updateFlight(Long id, Flight flight) {

        Flight existingFlight = flightRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Flight not found with id: " + id));

        existingFlight.setScheduleFlightId(
                flight.getScheduleFlightId());

        existingFlight.setFlightNumber(flight.getFlightNumber());
        existingFlight.setAirline(flight.getAirline());
        existingFlight.setDepartureAirport(flight.getDepartureAirport());
        existingFlight.setArrivalAirport(flight.getArrivalAirport());
        existingFlight.setAircraft(flight.getAircraft());
        existingFlight.setDurationMinutes(flight.getDurationMinutes());
        existingFlight.setStatus(flight.getStatus());

        return flightRepository.save(existingFlight);
    }

    // Delete flight
    @Override
    public void deleteFlight(Long id) {

        if (!flightRepository.existsById(id)) {
            throw new RuntimeException(
                    "Flight not found with id: " + id);
        }

        flightRepository.deleteById(id);
    }
}
