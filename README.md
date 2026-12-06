# Airline-Reservation-System

✈️ Airline Reservation System

A full-stack Airline Reservation System developed using Java, Spring Boot, React, and MySQL. The application allows users to search flights, view available seats, manage passenger information, and make flight bookings.
The project follows a layered backend architecture and uses JWT-based authentication to secure application access.



📌 Project Overview

The Airline Reservation System is designed to simplify the flight booking process through a user-friendly web application.
It consists of a React frontend, a Spring Boot backend, and a separate flight schedule service.



🚀 Key Features

\- User Registration and Login

\- JWT-Based Authentication

\- Role-Based Access Control (Customer and Admin)

\- User Profile Management

\- Flight Search by Source and Destination

\- Flight Details and Schedule Information

\- Seat Availability and Selection

\- Passenger Information Management

\- Flight Booking Management

\- MySQL Database Integration



&#x20;🛠️ Technology Stack

Frontend

\- React.js

\- JavaScript

\- HTML5

\- CSS3

\- Vite



Backend

\- Java

\- Spring Boot

\- Spring Data JPA

\- Hibernate

\- Spring Security

\- JWT Authentication

\- Maven

\- Bean Validation



&#x20;Database

\- MySQL



Tools

\- Eclipse / VS Code

\- Postman

\- Git and GitHub

\- Docker (development and containerization)



🏗️ Project Architecture

The project contains three major applications:
Airline-Reservation-System/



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



Application Flow

&#x20;         USER

&#x20;           |

&#x20;           v

&#x20;     React Frontend

&#x20;           |

&#x20;           v

&#x20;     REST API Requests

&#x20;           |

&#x20;           v

&#x20;    Spring Boot Backend

&#x20;           |

&#x20;           v

&#x20;    Spring Security + JWT

&#x20;           |

&#x20;           v

&#x20;      Controllers

&#x20;           |

&#x20;           v

&#x20;       Services

&#x20;           |

&#x20;           v

&#x20;      Repositories

&#x20;           |

&#x20;           v

&#x20;      MySQL Database



The flight schedule server provides flight search and schedule information to the main application.

🔐 Authentication and Security

\- JWT-based user authentication.

\- Password encryption using BCrypt.

\- Spring Security integration.

\- Role-based authorization.

\- Protected endpoints.

\- Input validation and centralized exception handling.



&#x20;🗄️ Database

The project uses MySQL for persistent data storage.
Main database configurations:

airline\_reservation\_db – Main application database.

flight\_schedule\_db – Flight schedule service database.

The application uses Spring Data JPA and Hibernate for database operations.

⚙️ Installation and Setup

Prerequisites

Install the following software:

\- Java JDK

\- Node.js and npm

\- MySQL Server

\- Maven

\- Git

&#x20;

1. Clone the Repository

git clone https://github.com/ManasaAligala/Airline-Reservation-System.git

cd Airline-Reservation-System


2\. Start the Main Backend

Navigate to:

cd airline-reservation-system

Run: ./mvnw spring-boot:run

On Windows: mvnw.cmd spring-boot:run

Main backend runs on: http://localhost:8080


3\. Start the Flight Schedule Server Navigate to:


cd flight-schedule-server

Run:

mvnw.cmd spring-boot:run

Flight schedule server runs on: http://localhost:8081

&#x20;


4. Start the React Frontend

Navigate to:

cd airline-frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Open the frontend URL displayed in your terminal.


5\. Database Configuration

Create the required MySQL databases and configure the database connection details in the respective Spring Boot application configuration files.
Update database username, password, and other environment-specific settings before starting the backend services.


🧪 Testing

Postman is used to test and verify backend REST API endpoints.

Testing includes:

\- User registration and login.

\- Authentication and authorization.

\- User profile operations.

\- Flight search.

\- Seat availability.

\- Booking operations.


🔮 Future Enhancements

\- Docker containerization.

\- Docker Compose for managing multiple services.

\- Online payment gateway integration.

\- Automated ticket generation.

\- Email notifications and booking confirmations.

\- Flight cancellation and refund management.

\- Improved admin dashboard.


👩‍💻 Developer

Manasa Aligala

Java Developer | Full Stack Developer

\- GitHub: \[ManasaAligala](https://github.com/ManasaAligala)

\- LinkedIn: \[Manasa Aligala](https://www.linkedin.com/in/manasa-aligala-527309365/)









