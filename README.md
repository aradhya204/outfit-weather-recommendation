# Outfit Weather - Full Stack Recommendation System

This project is a comprehensive outfit recommendation system based on real-time weather conditions. It features a modern React frontend and a robust Spring Boot backend with global observability.

## 🚀 Tech Stack
- **Frontend**: React (Vite), Axios, JWT Auth, Vanilla CSS
- **Backend**: Spring Boot 3, JPA (MySQL), Spring Security, Actuator
- **Observability**: Prometheus, Micrometer, Grafana

## ✨ Features
1. **Weather Recommendation**: Input temperature and condition to get outfit suggestions.
2. **Global Auth**: JWT-based registration and login system.
3. **Product Catalog**: Grid view of outfits auto-seeded from CSV data.
4. **Digital Wardrobe**: View product details and manage a persistent shopping cart.
5. **Checkout MVP**: Place orders and clear your cart with one click.
6. **Observability**: Real-time metrics exposed for Prometheus scraping.

## 🛠️ How to Run

### 1. Backend (Spring Boot)
- **Prerequisites**: Java 17, MySQL Server.
- Create database `outfit_db`.
- Run:
  ```bash
  cd backend-spring
  mvn spring-boot:run
  ```
- **Actuator Endpoint**: `http://localhost:8080/actuator/prometheus`

### 2. Frontend (React)
- **Prerequisites**: Node.js.
- Run:
  ```bash
  cd frontend
  npm install
  npm run dev
  ```

### 3. Observability (Prometheus + Grafana)
- **Prometheus**:
  - Use the provided `prometheus.yml` at the project root.
  - Run Prometheus:
    ```bash
    prometheus --config.file=prometheus.yml
    ```
- **Grafana**:
  1. Start Grafana (usually at `localhost:3000`).
  2. Add Prometheus as a Data Source (`http://localhost:9090`).
  3. Create panels for:
     - `http_server_requests_seconds_count` (API Requests)
     - `http_server_requests_seconds_sum / http_server_requests_seconds_count` (Latency)

## 📁 Project Structure
- `backend-spring/`: Java Spring Boot source code.
- `frontend/`: React source code.
- `datasets/`: Dataset documentation.
- `prometheus.yml`: Monitoring configuration.
