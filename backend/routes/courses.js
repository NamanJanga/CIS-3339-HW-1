const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { HttpError } = require('../middleware/errors');

const router = express.Router();

function requireValidId(id) {
    if (!mongoose.isValidObjectId(id)) {
        throw new HttpError(400, 'Invalid course id');
    }
}

router.get('/', async (req, res) => {
    const courses = await Course.find().sort({ courseId: 1 });
    res.json(courses);
});

router.post('/', async (req, res) => {
    const { courseId, name } = req.body ?? {};
    const course = await Course.create({ courseId, name });
    res.status(201).json(course);
});

// All students enrolled in one course.
router.get('/:id/students', async (req, res) => {
    requireValidId(req.params.id);
    const course = await Course.findById(req.params.id);
    if (!course) {
        throw new HttpError(404, 'Course not found');
    }
    const enrollments = await Enrollment.find({ course: course._id }).populate('student');
    const students = enrollments
        .map((enrollment) => enrollment.student)
        .filter(Boolean)
        .sort((a, b) => a.name.localeCompare(b.name));
    res.json({ course, students });
});

// Deleting a course also removes that course's enrollments.
router.delete('/:id', async (req, res) => {
    requireValidId(req.params.id);
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
        throw new HttpError(404, 'Course not found');
    }
    const { deletedCount } = await Enrollment.deleteMany({ course: course._id });
    res.json({ message: 'Course deleted', course, removedEnrollments: deletedCount });
});

module.exports = router;
