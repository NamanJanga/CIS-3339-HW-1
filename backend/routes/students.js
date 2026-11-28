const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');
const { HttpError } = require('../middleware/errors');

const router = express.Router();

function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function requireValidId(id) {
    if (!mongoose.isValidObjectId(id)) {
        throw new HttpError(400, 'Invalid student id');
    }
}

// GET /api/students            -> all students
// GET /api/students?name=john  -> students whose name or student ID contains the text
router.get('/', async (req, res) => {
    const term = typeof req.query.name === 'string' ? req.query.name.trim() : '';
    const filter = {};
    if (term) {
        const pattern = new RegExp(escapeRegex(term), 'i');
        filter.$or = [{ name: pattern }, { studentId: pattern }];
    }
    const students = await Student.find(filter).sort({ name: 1, studentId: 1 });
    res.json(students);
});

router.post('/', async (req, res) => {
    const { name, studentId, phone, zip } = req.body ?? {};
    const student = await Student.create({
        name,
        studentId: studentId === undefined || studentId === null ? studentId : String(studentId),
        phone,
        zip,
    });
    res.status(201).json(student);
});

// Deleting a student also removes that student's enrollments.
router.delete('/:id', async (req, res) => {
    requireValidId(req.params.id);
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
        throw new HttpError(404, 'Student not found');
    }
    const { deletedCount } = await Enrollment.deleteMany({ student: student._id });
    res.json({ message: 'Student deleted', student, removedEnrollments: deletedCount });
});

module.exports = router;
