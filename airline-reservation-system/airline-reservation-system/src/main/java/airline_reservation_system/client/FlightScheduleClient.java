
package airline_reservation_system.client;

import airline_reservation_system.dto.FlightSearchResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;

@Component
public class FlightScheduleClient {

    private final RestClient restClient;

    public FlightScheduleClient(
            @Value("${flight.schedule.url}") String scheduleUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(scheduleUrl)
                .build();
    }

    public List<FlightSearchResponse> searchFlights(
            String sourceCity,
            String destinationCity,
            String travelDate) {

        List<FlightSearchResponse> flights = restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/api/flights/search")
                        .queryParam("sourceCity", sourceCity)
                        .queryParam("destinationCity", destinationCity)
                        .build())
                .retrieve()
                .body(new ParameterizedTypeReference<List<FlightSearchResponse>>() {});

        if (flights == null) {
            return List.of();
        }

        for (FlightSearchResponse flight : flights) {
            flight.setTravelDate(travelDate);
        }

        return flights;
    }

    public FlightSearchResponse getFlightById(Long scheduleFlightId) {

        return restClient.get()
                .uri("/api/flights/{id}", scheduleFlightId)
                .retrieve()
                .body(FlightSearchResponse.class);
    }
}
