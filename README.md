# FunFuzz Backend

The backend service for FunFuzz, an interactive educational platform that combines traditional learning methods with augmented reality (AR) technology to make education engaging and fun for children.

## Features

### 1. Math Practice Service
- Multiple difficulty levels (Easy, Medium, Hard)
- Dynamic question generation
- Progress tracking
- Strategy pattern for different difficulty implementations
- Caching for performance optimization

### 2. Word Practice Service
- Vocabulary management
- Multiple difficulty levels
- Custom word lists
- Strategy pattern for difficulty levels
- Caching implementation

### 3. AR Animals Service
- 3D model management (GLB format)
- File system integration
- Model metadata handling
- Caching for model data

### 4. Story Telling Service
- Multimedia content management
  - Images
  - Audio
  - Video
  - PDF
- User-specific story collections
- Content caching

### 5. User Management
- JWT-based authentication
- Role-based authorization (Admin/User)
- Profile management
- Password reset functionality
- User data caching

## Technology Stack

- Java 21
- Spring Boot 3.x
- Spring Security with JWT
- Spring Data JPA/Hibernate
- MySQL 8.0
- Maven
- Design Patterns:
  - Factory Pattern (Service management)
  - Strategy Pattern (Difficulty levels)
  - Observer Pattern (News notifications)
  - Singleton Pattern (Configuration)
  - Proxy Pattern (Logging)
  - Template Method Pattern (Math Practice, Word Practice)
  - Builder Pattern 
  
## Project Structure
```
src/main/java/com/app/backend/
├── config/         # Configuration classes
├── controller/     # REST API controllers
├── dto/           # Data Transfer Objects
│   ├── request/   # Request DTOs
│   └── response/  # Response DTOs
├── model/         # Entity models
├── repo/          # JPA repositories
├── service/       # Business logic
├── strategy/      # Strategy implementations
├── observer/      # Observer pattern classes
└── util/          # Utility classes
```

## Getting Started

### Prerequisites
- JDK 17 or higher
- Maven 3.8 or higher
- MySQL 8.0
- IDE (recommended: IntelliJ IDEA or Eclipse)

### Database Setup
1. Create MySQL database:
```sql
CREATE DATABASE funfuzz;
```

2. Configure database connection in `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/funfuzz
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Application Setup
1. Clone the repository:
```bash
git clone https://github.com/yourusername/funfuzz.git
cd funfuzz/backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

## API Documentation

Swagger UI documentation is available at:
```
http://localhost:8080/swagger-ui.html
```

### Key API Endpoints

#### Authentication
- POST `/api/v1/auth/signin` - User sign in
- POST `/api/v1/auth/signup` - User registration
- POST `/api/v1/auth/admin/signup` - Admin registration

#### Math Practice
- GET `/api/v1/math-quiz/{type}` - Get math questions by difficulty
- POST `/api/v1/math-quiz` - Add new math question
- PUT `/api/v1/math-quiz/{id}` - Update math question
- DELETE `/api/v1/math-quiz/{id}` - Delete math question

#### Word Practice
- GET `/api/v1/word-practice` - Get words by difficulty
- POST `/api/v1/word-practice` - Add new word
- PUT `/api/v1/word-practice/{id}` - Update word
- DELETE `/api/v1/word-practice/{id}` - Delete word

#### AR Animals
- GET `/api/v1/animal-ar/all` - Get all AR models
- POST `/api/v1/animal-ar` - Add new AR model
- PUT `/api/v1/animal-ar/{id}` - Update AR model
- DELETE `/api/v1/animal-ar/{id}` - Delete AR model

#### Story Telling
- GET `/api/v1/story-telling/all` - Get all stories
- POST `/api/v1/story-telling` - Create new story
- PUT `/api/v1/story-telling/{id}/images` - Update story images
- DELETE `/api/v1/story-telling/{id}` - Delete story

## Caching

The application implements caching for:
- Math queries by difficulty level
- Word lists by difficulty level
- User data and profiles
- AR model metadata
- Story content

## Security

- JWT token-based authentication
- Role-based access control
- Password encryption using BCrypt
- Protected API endpoints
- CORS configuration for frontend integration

## File Storage

- Profile pictures: `profile_pics/` directory
- AR models: `ar_models/` directory
- Supported formats:
  - Images: jpg, jpeg, png
  - AR Models: glb

## Error Handling

- Global exception handling
- Custom error responses
- Validation error handling
- File upload error handling

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
