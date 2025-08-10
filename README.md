# School Management Backend API

A Node.js REST API for managing school data with MySQL database, built with Express.js framework.

## Features

- **Add School**: Add new schools with name, address, and geographic coordinates
- **List Schools**: Get all schools sorted by proximity to user's location
- **Distance Calculation**: Uses Haversine formula for accurate distance calculations
- **Validation**: Comprehensive input validation for all endpoints
- **Error Handling**: Robust error handling with meaningful error messages

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: mysql2 (with connection pooling)
- **Environment**: dotenv for environment variables
- **CORS**: Enabled for cross-origin requests

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-management-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL database**
   - Create a MySQL database named `school_management`
   - Run the SQL script in `database/schema.sql` to create the schools table and insert sample data

4. **Configure environment variables**
   - Copy `.env.example` to `.env` (if provided) or create `.env` file
   - Update the database configuration in `.env`:
   ```
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=school_management
   DB_PORT=3306
   PORT=3000
   ```

5. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### 1. Add School
- **URL**: `/addSchool`
- **Method**: `POST`
- **Content-Type**: `application/json`

**Request Body**:
```json
{
  "name": "New School Name",
  "address": "123 School Street, City",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Response**:
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "New School Name",
    "address": "123 School Street, City",
    "latitude": 40.7128,
    "longitude": -74.0060
  }
}
```

### 2. List Schools
- **URL**: `/listSchools`
- **Method**: `GET`
- **Query Parameters**: `latitude`, `longitude`

**Example Request**:
```
GET /listSchools?latitude=40.7128&longitude=-74.0060
```

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Central High School",
      "address": "123 Main St, City Center",
      "latitude": 40.7128,
      "longitude": -74.006,
      "distance": 0
    },
    {
      "id": 2,
      "name": "Westside Academy",
      "address": "456 West Ave, West District",
      "latitude": 40.7589,
      "longitude": -73.9851,
      "distance": 5.2
    }
  ],
  "total": 2
}
```

## Database Schema

### Schools Table
```sql
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Testing

### Using Postman
1. Import the provided Postman collection
2. Test the endpoints with sample data
3. Verify responses match expected formats

### Using curl
```bash
# Add a school
curl -X POST http://localhost:3000/addSchool \
  -H "Content-Type: application/json" \
  -d '{"name":"Test School","address":"123 Test St","latitude":40.7128,"longitude":-74.0060}'

# List schools
curl "http://localhost:3000/listSchools?latitude=40.7128&longitude=-74.0060"
```

## Deployment

### Using PM2 (Production)
```bash
npm install -g pm2
pm2 start app.js --name school-management-api
pm2 save
pm2 startup
```

### Environment Variables for Production
- Set all required environment variables on your production server
- Ensure MySQL is accessible from your production environment
- Use a process manager like PM2 for reliability

## Error Handling

The API provides detailed error messages for:
- Missing required fields
- Invalid data types
- Database connection issues
- Server errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
