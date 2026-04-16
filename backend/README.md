# FunFuzz Backend

The core service powering the FunFuzz ecosystem.

## 🚀 Quick Setup

### Prerequisites
- **Java**: JDK 21
- **Redis**: Required for caching.
- **Database**: MySQL/PostgreSQL (configured in `application.properties`).
- **Build Tool**: Maven (wrapper included).

### Installation

1. **Clone & Navigate**:
   ```bash
   cd backend
   ```

2. **Configure Environment**:
   - The app uses `src/main/resources/application.properties` for base config.
   - For local development, customize **`src/main/resources/application-local.properties`** with your specific database credentials, JWT secrets, and Redis host.
   - Ensure the `local` profile is active (set via `spring.profiles.active=local` in the main properties file).

3. **Install Dependencies & Build**:
   ```bash
   ./mvnw clean install
   ```

### Execution

- **Development Mode**:
  ```bash
  ./mvnw spring-boot:run
  ```

---

## 🛠 Features Summary
*For a full feature showcase, see the [Root README](../README.md).*

- **API Documentation**: Accessible at `/swagger-ui.html` when running.
- **Authentication**: JWT-based secure endpoints.
- **Caching**: Redis-backed performance optimizations.
- **File Management**: Dedicated handlers for `.glb` AR models and multimedia stories.
