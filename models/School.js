const { pool } = require('../config/database');

class School {
    // Add a new school
    static async addSchool(name, address, latitude, longitude) {
        const query = `
            INSERT INTO schools (name, address, latitude, longitude)
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await pool.execute(query, [name, address, latitude, longitude]);
        return result.insertId;
    }

    // Get all schools
    static async getAllSchools() {
        const query = 'SELECT * FROM schools';
        const [rows] = await pool.execute(query);
        return rows;
    }

    // Calculate distance between two coordinates using Haversine formula
    static calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's radius in kilometers
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    // Get schools sorted by proximity to user's location
    static async getSchoolsByProximity(userLat, userLon) {
        const schools = await this.getAllSchools();
        
        // Calculate distance for each school
        const schoolsWithDistance = schools.map(school => ({
            ...school,
            distance: this.calculateDistance(
                userLat, 
                userLon, 
                school.latitude, 
                school.longitude
            )
        }));

        // Sort by distance (ascending)
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);

        return schoolsWithDistance;
    }
}

module.exports = School;
