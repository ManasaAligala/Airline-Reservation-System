
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchFlights } from "../services/flightService";
import "./FlightSearch.css";

const cities = [
    { code: "DEL", name: "Delhi" },
    { code: "BOM", name: "Mumbai" },
    { code: "BLR", name: "Bangalore" },
    { code: "HYD", name: "Hyderabad" },
    { code: "CCU", name: "Kolkata" },
    { code: "MAA", name: "Chennai" }
];

const getToday = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

const getDepartureTime = (flight) =>
    flight.departureTime ??
    flight.departure_time ??
    flight.scheduledDepartureTime ??
    flight.scheduled_departure_time ??
    flight.departure ??
    "";

const getArrivalTime = (flight) =>
    flight.arrivalTime ??
    flight.arrival_time ??
    flight.scheduledArrivalTime ??
    flight.scheduled_arrival_time ??
    flight.arrival ??
    "";

const formatTime = (value) => {
    if (!value) return "Time unavailable";

    const text = String(value).trim();

    // Convert HH:mm or HH:mm:ss into a readable 12-hour time.
    const match = text.match(/(?:T|\s)?(\d{1,2}):(\d{2})(?::\d{2})?/);

    if (match) {
        let hour = Number(match[1]);
        const minute = match[2];

        if (hour > 23) return text;

        const period = hour >= 12 ? "PM" : "AM";
        hour = hour % 12 || 12;

        return `${String(hour).padStart(2, "0")}:${minute} ${period}`;
    }

    return text;
};

const getDeparturePeriod = (departureTime) => {
    if (!departureTime) return "Not specified";

    const value = String(departureTime).toLowerCase().trim();

    if (value.includes("morning")) return "Morning";
    if (value.includes("afternoon")) return "Afternoon";
    if (value.includes("evening")) return "Evening";
    if (value.includes("night")) return "Night";

    const match = value.match(/(\d{1,2}):?(\d{2})?\s*(am|pm)?/);

    if (!match) return "Not specified";

    let hour = Number(match[1]);
    const meridiem = match[3];

    if (meridiem === "pm" && hour !== 12) hour += 12;
    if (meridiem === "am" && hour === 12) hour = 0;

    if (hour >= 5 && hour < 12) return "Morning";
    if (hour >= 12 && hour < 17) return "Afternoon";
    if (hour >= 17 && hour < 21) return "Evening";

    return "Night";
};

const getStopCategory = (stops) => {
    if (stops === null || stops === undefined) return "Not specified";

    const value = String(stops).toLowerCase().trim();

    if (["zero", "0", "non-stop", "nonstop"].includes(value)) {
        return "Non-stop";
    }

    if (["one", "1", "1 stop"].includes(value)) return "1 stop";

    if (value.includes("two") || value.includes("2") || value.includes("more")) {
        return "2+ stops";
    }

    return stops;
};

const getFlightClass = (flight) =>
    flight.flightClass || flight.class || "Not specified";

const getFlightDuration = (flight) => {
    const duration = Number(flight.duration);
    return Number.isFinite(duration) ? duration : Infinity;
};

const formatDuration = (duration) => {
    const value = Number(duration);

    if (!Number.isFinite(value)) return "Not available";

    const totalMinutes = Math.round(value * 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours} hr ${minutes} min`;
};

const getFlightPrice = (flight) => {
    const price = Number(flight.price);
    return Number.isFinite(price) ? price : 0;
};

const FlightSearch = () => {
    const navigate = useNavigate();

const handleSelectFlight = (flight) => {
    if (!flight.id) {
        alert("Flight ID is missing. Cannot continue with booking.");
        return;
    }

    navigate(`/flights/${flight.id}`, {
        state: {
            flight,
            date,
            from,
            to
        }
    });
};
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState("");

    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [selectedPeriod, setSelectedPeriod] = useState("All");
    const [selectedStops, setSelectedStops] = useState("All");
    const [selectedClass, setSelectedClass] = useState("All");

    const [sortBy, setSortBy] = useState("price-high");
    const [visibleCount, setVisibleCount] = useState(10);

    const handleSearch = async (e) => {
        e.preventDefault();

        setError("");
        setFlights([]);
        setVisibleCount(10);

        setSelectedPeriod("All");
        setSelectedStops("All");
        setSelectedClass("All");

        if (!from || !to || !date) {
            setError("Please select departure, destination and travel date.");
            return;
        }

        if (from === to) {
            setError("Departure and destination must be different.");
            return;
        }

        if (date < getToday()) {
            setError("Travel date cannot be in the past.");
            return;
        }

        const fromCity = cities.find(city => city.code === from)?.name;
        const toCity = cities.find(city => city.code === to)?.name;

        setLoading(true);

        try {
            const data = await searchFlights(fromCity, toCity, date);

            setFlights(Array.isArray(data) ? data : []);

            if (!Array.isArray(data) || data.length === 0) {
                setError("No flights found for this route. Please try another route.");
            }
        } catch (err) {
            console.error("Flight search failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to search flights. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredFlights = flights.filter(flight => {
        const period = getDeparturePeriod(getDepartureTime(flight));
        const stops = getStopCategory(flight.stops);
        const flightClass = getFlightClass(flight);

        return (
            (selectedPeriod === "All" || period === selectedPeriod) &&
            (selectedStops === "All" || stops === selectedStops) &&
            (selectedClass === "All" ||
                String(flightClass).toLowerCase() === selectedClass.toLowerCase())
        );
    });

    const sortedFlights = [...filteredFlights].sort((a, b) => {
        if (sortBy === "price-low") {
            return getFlightPrice(a) - getFlightPrice(b);
        }

        if (sortBy === "duration") {
            return getFlightDuration(a) - getFlightDuration(b);
        }

        if (sortBy === "departure") {
            return String(getDepartureTime(a)).localeCompare(
                String(getDepartureTime(b))
            );
        }

        return getFlightPrice(b) - getFlightPrice(a);
    });

    const visibleFlights = sortedFlights.slice(0, visibleCount);

    return (
        <div className="flight-page">
            <header className="flight-header">
                <div className="flight-brand">SKYLINE <span>✈</span></div>
                <div className="flight-header-text">CUSTOMER BOOKING</div>
            </header>

            <section className="flight-hero">
                <div className="flight-hero-content">
                    <p className="flight-tagline">DISCOVER • EXPLORE • FLY</p>
                    <h1>Your journey starts here.</h1>
                    <p>Find your destination and enjoy a comfortable journey with Skyline Airlines.</p>
                </div>
            </section>

            <main className="flight-main">
                <section className="flight-search-panel">
                    <div className="search-heading">
                        <div>
                            <h2>Search Flights</h2>
                            <p>Choose your journey details below.</p>
                        </div>
                        <span className="one-way-label">ONE WAY</span>
                    </div>

                    <form onSubmit={handleSearch}>
                        <div className="flight-form-grid">
                            <div className="flight-field">
                                <label htmlFor="from">FROM</label>
                                <select id="from" value={from} onChange={e => setFrom(e.target.value)} required>
                                    <option value="">Select departure city</option>
                                    {cities.map(city => (
                                        <option key={city.code} value={city.code}>
                                            {city.name} ({city.code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flight-field">
                                <label htmlFor="to">TO</label>
                                <select id="to" value={to} onChange={e => setTo(e.target.value)} required>
                                    <option value="">Select destination city</option>
                                    {cities.map(city => (
                                        <option key={city.code} value={city.code}>
                                            {city.name} ({city.code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flight-field">
                                <label htmlFor="date">DEPARTURE DATE</label>
                                <input
                                    id="date"
                                    type="date"
                                    value={date}
                                    min={getToday()}
                                    onChange={e => setDate(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="flight-search-button" disabled={loading}>
                            {loading ? "Searching..." : "Search Flights →"}
                        </button>
                    </form>

                    {error && <p className="flight-error" role="alert">{error}</p>}
                </section>

                <section className="available-cities">
                    <h2>Available Destinations</h2>
                    <p>Explore the cities included in our flight schedule.</p>

                    <div className="city-list">
                        {cities.map(city => (
                            <button
                                type="button"
                                className="city-chip"
                                key={city.code}
                                onClick={() => {
                                    setTo(city.code);
                                    setError("");
                                }}
                            >
                                <span>{city.name}</span>
                                <small>{city.code}</small>
                            </button>
                        ))}
                    </div>
                </section>

                {loading && <p className="flight-loading">Finding flights for your journey...</p>}

                {flights.length > 0 && (
                    <section className="flight-results">
                        <h2>Available Flights</h2>

                        <p className="results-subtitle">
                            Flights from {cities.find(c => c.code === from)?.name}
                            {" "}to{" "}
                            {cities.find(c => c.code === to)?.name}
                        </p>

                        <div className="flight-filter-panel">
                            <h3>Compare flights</h3>
                            <p>Compare departure time, arrival time, stops, class, journey duration and dataset price.</p>

                            <div className="flight-filter-grid">
                                <div className="flight-filter-field">
                                    <label htmlFor="periodFilter">Departure time</label>
                                    <select id="periodFilter" value={selectedPeriod} onChange={e => setSelectedPeriod(e.target.value)}>
                                        <option value="All">All times</option>
                                        <option value="Morning">Morning</option>
                                        <option value="Afternoon">Afternoon</option>
                                        <option value="Evening">Evening</option>
                                        <option value="Night">Night</option>
                                    </select>
                                </div>

                                <div className="flight-filter-field">
                                    <label htmlFor="stopsFilter">Stops</label>
                                    <select id="stopsFilter" value={selectedStops} onChange={e => setSelectedStops(e.target.value)}>
                                        <option value="All">All stops</option>
                                        <option value="Non-stop">Non-stop</option>
                                        <option value="1 stop">1 stop</option>
                                        <option value="2+ stops">2+ stops</option>
                                    </select>
                                </div>

                                <div className="flight-filter-field">
                                    <label htmlFor="classFilter">Flight class</label>
                                    <select id="classFilter" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                                        <option value="All">All classes</option>
                                        <option value="Economy">Economy</option>
                                        <option value="Business">Business</option>
                                    </select>
                                </div>
                            </div>

                            <div className="sort-control">
                                <label htmlFor="sortFlights">Sort flights by</label>
                                <select id="sortFlights" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                                    <option value="price-high">Highest price</option>
                                    <option value="price-low">Cheapest price</option>
                                    <option value="duration">Fastest journey</option>
                                    <option value="departure">Earliest departure</option>
                                </select>
                            </div>

                            <p className="filter-count">
                                Showing {visibleFlights.length} of {sortedFlights.length} matching flights
                                {" "}({flights.length} total)
                            </p>
                        </div>

                        {sortedFlights.length === 0 ? (
                            <p className="filtered-empty">No flights match these filters. Try changing your selection.</p>
                        ) : (
                            <>
                                {visibleFlights.map((flight, index) => {
                                    const departure = getDepartureTime(flight);
                                    const arrival = getArrivalTime(flight);
                                    const stopCategory = getStopCategory(flight.stops);
                                    const flightClass = getFlightClass(flight);

                                    return (
                                        <div className="flight-result-card" key={flight.id ?? index}>
                                            <div className="result-card-top">
                                                <div className="result-airline">
                                                    <h3>{flight.airline || "Airline"}</h3>
                                                    <span>{flight.flightNumber || flight.flight || "Flight number unavailable"}</span>
                                                </div>
                                                <strong className="flight-price">
                                                    ₹{getFlightPrice(flight).toLocaleString("en-IN")}
                                                </strong>
                                            </div>

                                            <div className="result-timeline">
                                                <div className="time-location">
                                                    <strong>{formatTime(departure)}</strong>
                                                    <span>{flight.sourceCity || cities.find(c => c.code === from)?.name}</span>
                                                    <small>Departure</small>
                                                </div>

                                                <div className="timeline-middle">
                                                    <span>{formatDuration(flight.duration)}</span>
                                                    <div className="timeline-line"><span>✈</span></div>
                                                    <small>{stopCategory}</small>
                                                </div>

                                                <div className="time-location arrival-location">
                                                    <strong>{formatTime(arrival)}</strong>
                                                    <span>{flight.destinationCity || cities.find(c => c.code === to)?.name}</span>
                                                    <small>Arrival</small>
                                                </div>
                                            </div>

                                            <div className="flight-category-details">
                                                <span className="flight-category-badge">{getDeparturePeriod(departure)}</span>
                                                <span className="flight-category-badge">{flightClass}</span>
                                                <span className="flight-category-badge">{stopCategory}</span>
                                            </div>

                                            <p className="result-date">Selected travel date: {date}</p>
                                            
                                                    <button
                                                        type="button"
                                                        className="select-flight-button"
                                                        onClick={() => handleSelectFlight(flight)}>
                                                         Select Flight →
                                                    </button>
                                        </div>
                                    );
                                })}

                                {visibleCount < sortedFlights.length && (
                                    <button
                                        type="button"
                                        className="show-more-button"
                                        onClick={() => setVisibleCount(count => count + 10)}
                                    >
                                        Show More Flights
                                    </button>
                                )}
                            </>
                        )}
                    </section>
                )}
            </main>

            <footer className="flight-footer">
                © 2026 Skyline Airlines. All rights reserved.
            </footer>
        </div>
    );
};

export default FlightSearch;

