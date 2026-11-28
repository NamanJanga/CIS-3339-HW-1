const path = require('path');
// The committed .env lives at the repository root.
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const { createApp } = require('./app');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';

async function start() {
    try {
        await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
        // Model.init() creates each collection and its indexes if they do not exist yet,
        // so an empty or nonexistent database needs no manual setup.
        await Promise.all([Student.init(), Course.init(), Enrollment.init()]);
        console.log(`Connected to MongoDB (${mongoose.connection.name})`);
    } catch (error) {
        console.error(`Could not connect to MongoDB at ${MONGODB_URI}`);
        console.error(`${error.message}\nMake sure MongoDB Community Edition is running locally.`);
        process.exit(1);
    }

    const server = createApp().listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });

    const shutdown = async () => {
        server.close();
        await mongoose.disconnect();
        process.exit(0);
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
}

start();
