# Chariot Payments

## How to Run

To get this application up and running, follow these steps:

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm (Node Package Manager)

### Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository_url>
    cd chariot-payments
    ```
2.  **Install dependencies**:
    Navigate to the root of the project and install all dependencies for the monorepo:
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the Backend Server**:
    In the project root, start the backend server:
    ```bash
    npm run dev -w chariot-payments-backend
    ```
    The API will be running at `http://localhost:8081`.

2.  **Start the Frontend Development Server**:
    In a new terminal, from the project root, start the frontend:
    ```bash
    npm run dev -w chariot-payments-frontend
    ```
    The frontend application will be available at `http://localhost:5173`.

## Backend Routes

### GET /api/payments

This route retrieves a list of payments. It can be filtered by the following query parameters:

*   `recipient` (string): Filters payments by the recipient's name (case-insensitive).
*   `startDate` (string): Filters for payments scheduled on or after this date (format: YYYY-MM-DD).
*   `endDate` (string): Filters for payments scheduled on or before this date (format: YYYY-MM-DD).
*   `pending` (boolean): If `true`, returns only payments scheduled for a future date.

**Validation:**

*   If `pending` is set to `true`, `startDate` and `endDate` cannot be used.
*   `startDate` must be a date before `endDate`.

**Example Usage:**

*   `GET /api/payments?recipient=John%20Doe`
*   `GET /api/payments?startDate=2024-01-01&endDate=2024-12-31`
*   `GET /api/payments?pending=true`