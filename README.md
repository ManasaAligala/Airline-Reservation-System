# ✈️ Airline Reservation System

A full-stack Airline Reservation System developed using **Java, Spring Boot, React.js, and MySQL**. The application enables users to search flights, view flight schedules, select available seats, manage passenger details, book tickets, and make payments through the Razorpay payment gateway.

The project follows a layered backend architecture and implements JWT-based authentication and role-based access control. Docker and Docker Compose are used to containerize and manage the application services.


## 📌 Project Overview

The Airline Reservation System is designed to simplify the flight booking process through a user-friendly web application.

The application consists of three major components:

- React.js frontend for the user interface.
- Spring Boot backend for business logic, authentication, and booking operations.
- Separate Spring Boot Flight Schedule Server for flight schedule and search information.

MySQL is used for persistent data storage.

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
- Razorpay Payment Gateway Integration (Test Mode)
- Payment Verification
- Payment Success and Receipt Display
- Payment Receipt Download and Print
- MySQL Database Integration
- Docker Containerization
- Docker Compose for Multi-Service Management

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Spring Security
- JWT Authentication
- BCrypt Password Encryption
- REST APIs
- Maven
- Bean Validation

### Database
- MySQL

### Payment Integration
- Razorpay Payment Gateway (Test Mode)

### DevOps and Tools
- Docker
- Docker Compose
- Git and GitHub
- Eclipse
- Visual Studio Code
- Postman

## 🏗️ Project Architecture

The project follows a frontend-backend architecture with a separate flight schedule service.

### High-Level Architecture

![System Architecture](Screenshots/Architecture.jpg)

### Project Structure

```text
Airline-Reservation-System/
│
├── airline-frontend/
│   └── React Frontend Application
│
├── airline-reservation-system/
│   └── airline-reservation-system/
│       └── Main Spring Boot Backend
│
├── flight-schedule-server/
│   └── Flight Schedule Service
│
├── docker-setup/
│   ├── Dockerfiles
│   ├── docker-compose.yml
│   ├── init-db.sql
│   └── Environment Configuration
│
├── Screenshots/
│   └── Application Screenshots
│
├── postman/
│
├── .gitignore
└── README.md
```

The Flight Schedule Server provides flight search and schedule information to the main backend application.

Docker Compose manages the frontend, backend, flight schedule server, and MySQL database containers.

## 🔐 Authentication and Security

- JWT-based user authentication.
- Password encryption using BCrypt.
- Spring Security integration.
- Role-based authorization.
- Protected REST API endpoints.
- Input validation and centralized exception handling.

## 🗄️ Database

The project uses MySQL for persistent data storage.

**Main database configurations:**

- `airline_reservation_db` – Main application database.
- `flight_schedule_db` – Flight schedule service database.

Spring Data JPA and Hibernate are used for database operations and entity management.

## 🖼️ Application Screenshots

### 1. System Architecture

![System Architecture](Screenshots/Architecture.jpg)

### 2. Home Page

![Home Page](Screenshots/Home_Page.jpeg)

### 3. Flight Search

![Flight Search](Screenshots/Flight_Search.jpeg)

### 4. Successful Payment Confirmation

![Successful Payment Confirmation](Screenshots/<img width="1600" height="900" alt="Payment (2)" src="https://github.com/user-attachments/assets/d513a7c0-0b58-4497-a7c8-35c7b8ad6b94" />
)

### 5. Razorpay Payment Gateway (Test Mode)

![Razorpay Payment Gateway](Screenshots/<img width="1600" height="900" alt="Razar_Pay" src="https://github.com/user-attachments/assets/e97f0eb8-4e47-4316-bfea-325911992005" />
)

### 6. Payment Receipt and Print Preview

![Payment Receipt Print Preview](Screenshots/<img width="1600" height="900" alt="Receipt_download" src="https://github.com/user-attachments/assets/f2d9803d-9674-4150-9a75-0b1d0c24f4dc" />
)

## 🐳 Docker Setup

The application is containerized using Docker and managed through Docker Compose.

The following services are configured:

| Service | Description |
|---|---|
| Frontend | React application served using Nginx |
| Backend | Main Spring Boot application |
| Flight Schedule Server | Separate Spring Boot service |
| MySQL | Relational database |

### Run the Application Using Docker

**1. Navigate to the Docker setup directory.**

```powershell
cd docker-setup
```

**2. Configure environment variables.**

Create the required `.env` file using your environment configuration template. Add the necessary database credentials, application secrets, and payment configuration.

**3. Build and start all services.**

```powershell
docker compose up --build -d
```

**4. Check running containers.**

```powershell
docker ps
```

**5. View application logs.**

```powershell
docker compose logs -f
```

**6. Access the application.**

- Frontend: http://localhost:5173
- Backend: http://localhost:8080

The schedule server and database are configured for internal Docker communication.

## ⚙️ Manual Installation and Setup

### Prerequisites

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
cd airline-reservation-system/airline-reservation-system
```

On Windows:

```powershell
mvnw.cmd spring-boot:run
```

Main backend runs on port `8080`.

### 3. Start the Flight Schedule Server

Navigate to the `flight-schedule-server` directory.

On Windows:

```powershell
mvnw.cmd spring-boot:run
```

Flight schedule server runs on port `8081`.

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

Open the frontend URL displayed in the terminal.

### 5. Database Configuration

Create the required MySQL databases and configure the database connection details in the respective Spring Boot application configuration files.

Update database username, password, and other environment-specific settings before starting the backend services.

## 🧪 Testing

Postman and application-level testing are used to verify the application functionality.

Testing covers:

- User registration and login.
- Authentication and authorization.
- User profile operations.
- Flight search and schedule information.
- Seat availability and selection.
- Passenger information.
- Booking operations.
- Payment processing and verification.

## 🔮 Future Enhancements

- Enhanced Admin Dashboard.
- Improved flight management features.
- Advanced booking and reporting features.
- Production payment gateway configuration.
- Enhanced automated testing and monitoring.

## 👩‍💻 Developer

**Manasa Aligala**

Java Developer | Full Stack Developer

- GitHub: [ManasaAligala](https://github.com/ManasaAligala)
- LinkedIn: [Manasa Aligala](https://www.linkedin.com/in/manasa-aligala-527309365/)

---

⭐ If you find this project interesting, feel free to explore the repository!
