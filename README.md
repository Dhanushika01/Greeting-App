# Node.js Greeting Application - Plymouth Assignment

This project is a simple web application built using **Node.js** and **Express**. It demonstrates the flow of data between a client and a server using both POST and GET requests.

## Features
* **Landing Page:** A styled "Welcome" card where users can enter their name.
* **Data Handling:** Uses a **POST request** to send form data to the server.
* **Redirection:** The server processes the POST request and redirects the user to a new URL.
* **Dynamic Greeting:** A **GET request** retrieves the name from the URL query parameters and displays a personalized greeting.

## Project Structure
* `script.js`: The main server file using Express.
* `public/`: Contains the frontend assets (`index.html` and `style.css`).
* `README.md`: Project documentation.

## How to Run the Project
1.  Ensure you have [Node.js](https://nodejs.org/) installed.
2.  In your terminal, install the required dependency:
    ```bash
    npm install express
    ```
3.  Start the server:
    ```bash
    node script.js
    ```
4.  Open your browser and navigate to: `http://localhost:3000`