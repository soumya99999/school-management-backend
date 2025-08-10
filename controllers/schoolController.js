const School = require('../models/School');

// Validation helper
const validateSchoolData = (data) => {
    const errors = [];
    
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
        errors.push('Name is required and must be a non-empty string');
    }
    
    if (!data.address || typeof data.address !== 'string' || data.address.trim().length === 0) {
        errors.push('Address is required and must be a non-empty string');
    }
    
    if (data.latitude === undefined || isNaN(parseFloat(data.latitude))) {
        errors.push('Latitude is required and must be a valid number');
    } else {
        const lat = parseFloat(data.latitude);
        if (lat < -90 || lat > 90) {
            errors.push('Latitude must be between -90 and 90');
        }
    }
    
    if (data.longitude === undefined || isNaN(parseFloat(data.longitude))) {
        errors.push('Longitude is required and must be a valid number');
    } else {
        const lon = parseFloat(data.longitude);
        if (lon < -180 || lon > 180) {
            errors.push('Longitude must be between -180 and 180');
        }
    }
    
    return errors;
};

// Add a new school
const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;
        
        // Validate input data
        const validationErrors = validateSchoolData({ name, address, latitude, longitude });
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }
        
        // Add school to database
        const schoolId = await School.addSchool(
            name.trim(),
            address.trim(),
            parseFloat(latitude),
            parseFloat(longitude)
        );
        
        res.status(201).json({
            success: true,
            message: 'School added successfully',
            data: {
                id: schoolId,
                name: name.trim(),
                address: address.trim(),
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude)
            }
        });
        
    } catch (error) {
        console.error('Error adding school:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

// List schools sorted by proximity
const listSchools = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;
        
        // Validate query parameters
        if (!latitude || !longitude) {
            return res.status(400).json({
                success: false,
                message: 'Latitude and longitude are required as query parameters'
            });
        }
        
        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);
        
        if (isNaN(userLat) || isNaN(userLon)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid latitude or longitude format'
            });
        }
        
        // Get schools sorted by proximity
        const schools = await School.getSchoolsByProximity(userLat, userLon);
        
        res.json({
            success: true,
            data: schools,
            total: schools.length
        });
        
    } catch (error) {
        console.error('Error listing schools:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
};

module.exports = {
    addSchool,
    listSchools
};
