-- Create database
CREATE DATABASE IF NOT EXISTS school_management;

-- Use the database
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Central High School', '123 Main St, City Center', 40.7128, -74.0060),
('Westside Academy', '456 West Ave, West District', 40.7589, -73.9851),
('Eastside Elementary', '789 East Blvd, East Area', 40.7505, -73.9934),
('North Valley School', '321 North Rd, North Valley', 40.7614, -73.9776),
('South Hills Institute', '654 South St, South Hills', 40.7489, -73.9680);
