const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollments');
const { notFoundApi, errorHandler } = require('./middleware/errors');

const DIST_DIR = path.join(__dirname, '..', 'frontend', 'dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');

function createApp() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    app.use('/api/students', studentRoutes);
    app.use('/api/courses', courseRoutes);
    app.use('/api/enrollments', enrollmentRoutes);
    app.use('/api', notFoundApi);

    // Serve the Vue production build.
    app.use(express.static(DIST_DIR));

    // History-mode fallback: any other GET returns index.html so refreshing /courses etc. works.
    app.get(/.*/, (req, res) => {
        if (!fs.existsSync(INDEX_FILE)) {
            return res
                .status(503)
                .type('text/plain')
                .send('The frontend has not been built yet. Run "npm run build" first.');
        }
        res.sendFile(INDEX_FILE);
    });

    app.use(errorHandler);
    return app;
}

module.exports = { createApp };
