const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { HttpError } = require('../middleware/errors');

const router = express.Router();

router.get('/', async (req, res) => {
    const enrollments = await Enrollment.find().populate('student').populate('course');
    res.json(enrollments);
});

// Body: { student: <student document id>, course: <course document id> }
router.post('/', async (req, res) => {
    const { student: studentId, course: courseId } = req.body ?? {};

    const details = {};
    if (!studentId) details.student = 'Student is required';
    if (!courseId) details.course = 'Course is required';
    if (Object.keys(details).length) {
        throw new HttpError(400, 'Validation failed', details);
    }
    if (!mongoose.isValidObjectId(studentId) || !mongoose.isValidObjectId(courseId)) {
        throw new HttpError(400, 'Invalid student or course id');
    }

    // An enrollment may reference only an existing student and an existing course.
    const [student, course] = await Promise.all([Student.findById(studentId), Course.findById(courseId)]);
    if (!student) throw new HttpError(404, 'Student not found');
    if (!course) throw new HttpError(404, 'Course not found');

    // The unique (student, course) index rejects duplicates with a 409 via the error handler.
    const enrollment = await Enrollment.create({ student: student._id, course: course._id });
    res.status(201).json({ ...enrollment.toJSON(), student, course });
});

router.delete('/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        throw new HttpError(400, 'Invalid enrollment id');
    }
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) throw new HttpError(404, 'Enrollment not found');
    res.json({ message: 'Enrollment deleted' });
});

module.exports = router;
