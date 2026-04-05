# Outfit Weather - Spring Boot Backend

This is the Spring Boot migration of the Outfit Weather recommendation system.

## Technologies Used
- Spring Boot 3.2.4
- Spring Data JPA (MySQL)
- Spring Security + JWT
- Lombok
- Micrometer (Prometheus)

## Prerequisites
- Java 17
- MySQL Server (Database: `outfit_db`, User: `root`, Password: `password`)

## Setup & Run
1. Ensure MySQL is running and the database `outfit_db` exists (it will be created automatically if configured correctly).
2. Navigate to `backend-spring` directory.
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT.

### Products
- `GET /api/products`: List all outfits (Auto-seeded from `styles.csv`).
- `GET /api/products/recommend?temp=25&condition=Clear`: Get weather-based recommendations.

### Cart (Requires JWT)
- `GET /api/cart`: View cart.
- `POST /api/cart?productId=1`: Add product to cart.
- `DELETE /api/cart/{id}`: Remove item from cart.

## Data Seeding
The application automatically seeds the database with sample products from `src/main/resources/styles.csv` on the first run.
