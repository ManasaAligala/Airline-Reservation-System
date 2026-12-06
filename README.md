# ✈️ Airline Reservation System

A full-stack Airline Reservation System developed using **Java, Spring Boot, React, and MySQL**. The application allows users to search flights, view available seats, manage passenger information, and make flight bookings.

The project follows a layered backend architecture and uses JWT-based authentication to secure application access.

---

## 📌 Project Overview

The Airline Reservation System is designed to simplify the flight booking process through a user-friendly web application.

It consists of a React frontend, a Spring Boot backend, and a separate flight schedule service.

---

## 🚀 Key Features

- User Registration and Login
- JWT-Based Authentication
- Role-Based Access Control (Customer and Admin)
- User Profile Management
- Flight Search by Source and Destination
- Flight Details and Schedule Information
- Seat Availability and Selection
- Passenger Information Management
- Flight Booking Management
- MySQL Database Integration

---

## 🛠️ Technology Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Spring Security
- JWT Authentication
- Maven
- Bean Validation

### Database

- MySQL

### Tools

- Eclipse / VS Code
- Postman
- Git and GitHub
- Docker (development and containerization)

---

## 🏗️ Project Architecture

The project contains three major applications:

```text
Airline-Reservation-System/
│
├── airline-frontend/
│   └── React Application
│
├── airline-reservation-system/
│   └── Main Spring Boot Backend
│
├── flight-schedule-server/
│   └── Flight Schedule Service
│
├── postman/
│
├── .gitignore
└── README.md
```

---

## 💳 Razorpay Payment Integration

The Airline Reservation System integrates the **Razorpay Payment Gateway** to provide an online payment experience during flight booking.

### Key Features

- Razorpay payment gateway integration.
- Supports payment through the Razorpay checkout interface.
- Displays payment amount and booking information.
- Handles successful and failed payment flows in test mode.
- Displays transaction details after successful payment.
- Generates a payment receipt for the completed transaction.
- Provides an option to download or print the payment receipt.

### Payment Workflow

1. The customer selects a flight and completes passenger details.
2. A booking is created with a pending payment status.
3. The customer proceeds to the payment page.
4. The Razorpay checkout interface is opened.
5. The customer completes the payment using the test payment environment.
6. The application displays the payment result.
7. After successful payment, the application displays the transaction details and payment receipt.

### Payment Technology

- Razorpay Payment Gateway
- React.js
- Spring Boot
- Java

> The screenshots demonstrate the Razorpay test-mode payment flow. Live payment processing requires production credentials and configuration.

---

## 🛫 Flight Schedule Server

The Flight Schedule Server is a separate Spring Boot application responsible for retrieving flight schedule information.

It communicates with the main Airline Reservation backend to provide flight search results.

### Key Features

- Separate Spring Boot service for flight schedule management.
- Retrieves flight information based on departure and destination cities.
- Uses a locally maintained flight dataset.
- Supports flight search using source and destination cities.
- Provides flight schedule information to the frontend through the main backend.
- Uses MySQL for storing flight dataset information.

### Technology Stack

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Flight Search Workflow

1. The customer selects the departure city and destination city.
2. The React frontend sends the flight search request.
3. The main Airline Reservation backend communicates with the Flight Schedule Server.
4. The Flight Schedule Server retrieves matching flight records from its database.
5. The matching flight information is returned to the main backend.
6. The frontend displays the available flight results.

### Server Configuration

| Component | Configuration |
|---|---|
| Application | Flight Schedule Server |
| Framework | Spring Boot |
| Port | 8081 |
| Database | flight_schedule_db |
| Dataset table | flight_dataset_raw |
| Main backend port | 8080 |

### Flight Search Endpoint

```http
GET /api/flights/search
```

**Query Parameters:**

- `sourceCity` – Departure city
- `destinationCity` – Arrival city

**Example:**

```text
http://localhost:8081/api/flights/search?sourceCity=Delhi&destinationCity=Mumbai
```

The service retrieves matching flight records from the local flight dataset.

---

## 📊 Flight Dataset

The project uses a locally maintained flight dataset containing flight information such as:

- Airline name
- Flight number
- Source city
- Destination city
- Departure time
- Arrival time
- Number of stops
- Flight class
- Flight duration
- Days left
- Ticket price

This approach allows the application to retrieve flight information without depending on an external flight-search API.

---

## 🗄️ Database

The project uses MySQL for persistent data storage.

**Main database configurations:**

- `airline_reservation_db` – Main application database.
- `flight_schedule_db` – Flight schedule service database.

The application uses Spring Data JPA and Hibernate for database operations.

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following software:

- Java JDK
- Node.js and npm
- MySQL Server
- Maven
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ManasaAligala/Airline-Reservation-System.git
cd Airline-Reservation-System
```

### 2. Start the Main Backend

Navigate to:

```bash
cd airline-reservation-system
```

Run:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Main backend runs on: `http://localhost:8080`

### 3. Start the Flight Schedule Server

Navigate to:

```bash
cd flight-schedule-server
```

Run:

```bash
mvnw.cmd spring-boot:run
```

Flight schedule server runs on: `http://localhost:8081`

### 4. Start the React Frontend

Navigate to:

```bash
cd airline-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the frontend URL displayed in your terminal.

### 5. Database Configuration

Create the required MySQL databases and configure the database connection details in the respective Spring Boot application configuration files.

Update database username, password, and other environment-specific settings before starting the backend services.

---

## 🖼️ Application Screenshots

### 1. Architecture

![Architecture Diagram](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Architecture.jpg)

### 2. Home Page

![Home Page](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Home_Page.jpeg)

### 3. Flight Search

![Flight Search](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Flight_Search.jpeg)

### 4. Payment

![Payment Details](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Payment%20(2).jpeg)

### 5. Razorpay Payment Gateway

![Razorpay Demo Payment Page](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Razar_Pay.jpeg)

### 6. Receipt Download

![Payment Receipt](https://github.com/ManasaAligala/Airline-Reservation-System/blob/main/Screenshots/Receipt_download.jpeg)

---

## 🧪 Testing

Postman is used to test and verify backend REST API endpoints.

Testing includes:

- User registration and login.
- Authentication and authorization.
- User profile operations.
- Flight search.
- Seat availability.
- Booking operations.

---

## 🔮 Future Enhancements

- Docker containerization.
- Docker Compose for managing multiple services.
- Online payment gateway integration.
- Automated ticket generation.
- Email notifications and booking confirmations.
- Flight cancellation and refund management.
- Improved admin dashboard.

---

## 👩‍💻 Developer

**Manasa Aligala**
Java Developer | Full Stack Developer

- GitHub: [ManasaAligala](https://github.com/ManasaAligala)
- LinkedIn: [Manasa Aligala](https://www.linkedin.com/in/manasa-aligala-527309365/)