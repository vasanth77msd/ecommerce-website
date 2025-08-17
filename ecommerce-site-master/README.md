# Fyndora

Fyndora is a full-stack e-commerce application built with a Spring Boot backend and a React frontend.

## Technology Stack

*   **Backend:** Java, Spring Boot, Maven
*   **Frontend:** React, Node.js (for development environment), npm, Bootstrap
*   **Database:** MySQL
*   **Search:** Elasticsearch

## Features

*   User authentication (signup and signin) with JWT
*   Product and category browsing
*   Product search powered by Elasticsearch
*   Product pagination
*   Automatic logout after 30 minutes of inactivity
*   Styled with Bootstrap and custom CSS

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Java 17 or later
*   Maven
*   Node.js and npm
*   MySQL
*   Elasticsearch

### Installation

1.  **Clone the repo**
    ```sh
    git clone https://github.com/gopikamuruganantham/ecommerce-site.git
    ```
2.  **Backend Setup**
    *   Navigate to the `backend` directory:
        ```sh
        cd backend
        ```
    *   Configure your MySQL and Elasticsearch connection details in `src/main/resources/application.properties`.
    *   Install Maven dependencies:
        ```sh
        mvn install
        ```
    *   Run the Spring Boot application:
        ```sh
        mvn spring-boot:run
        ```
    The backend will be running on `http://localhost:8080`.

3.  **Frontend Setup**
    *   Navigate to the `frontend` directory:
        ```sh
        cd frontend
        ```
    *   Install NPM packages:
        ```sh
        npm install
        ```
    *   Run the React application:
        ```sh
        npm run dev
        ```
    The frontend will be running on `http://localhost:5173`.

## Data Seeding

The application includes a data seeding mechanism to populate the database with initial data. This is handled by the `DataSeeder` class, which runs on application startup. The seeder will populate the database with sample categories and products, which are read from the `db.json` file in the `src/main/resources` directory.

## Usage

Once both the backend and frontend are running, you can access the application in your browser at `http://localhost:5173`.
