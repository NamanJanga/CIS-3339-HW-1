const mongoose = require('mongoose');

class HttpError extends Error {
    constructor(status, message, details) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

const DUPLICATE_MESSAGES = {
    studentId: 'A student with this ID already exists',
    courseId: 'A course with this ID already exists',
    student: 'This student is already enrolled in this course',
    course: 'This student is already enrolled in this course',
};

function notFoundApi(req, res) {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Express 5 forwards rejected promises from async handlers here automatically.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
    if (err instanceof HttpError) {
        return res.status(err.status).json({ error: err.message, details: err.details });
    }

    if (err instanceof mongoose.Error.ValidationError) {
        const details = {};
        for (const [field, fieldError] of Object.entries(err.errors)) {
            details[field] = fieldError.message;
        }
        return res.status(400).json({ error: 'Validation failed', details });
    }

    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({ error: `Invalid value for ${err.path}` });
    }

    if (err && err.code === 11000) {
        const field = Object.keys(err.keyPattern || {})[0];
        return res.status(409).json({
            error: DUPLICATE_MESSAGES[field] || 'Duplicate record',
            details: field ? { [field]: DUPLICATE_MESSAGES[field] || 'Duplicate value' } : undefined,
        });
    }

    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Request body is not valid JSON' });
    }

    if (err instanceof mongoose.Error.MongooseServerSelectionError || err?.name === 'MongoNetworkError') {
        return res.status(503).json({ error: 'Database is unavailable' });
    }

    console.error('Unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
}

module.exports = { HttpError, notFoundApi, errorHandler };
