const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
    {
        // Business identifier such as "CIS 3339". The unique index rejects duplicates.
        courseId: {
            type: String,
            required: [true, 'Course ID is required'],
            trim: true,
            uppercase: true,
            unique: true,
            match: [/^[A-Za-z0-9][A-Za-z0-9 _-]{0,19}$/, 'Course ID may contain letters, numbers, spaces, - and _ (max 20)'],
        },
        name: {
            type: String,
            required: [true, 'Course name is required'],
            trim: true,
            maxlength: [150, 'Course name must be 150 characters or fewer'],
        },
    },
    {
        timestamps: true,
        toJSON: {
            versionKey: false,
            transform(doc, ret) {
                ret.id = ret._id.toString();
                delete ret._id;
                return ret;
            },
        },
    }
);

module.exports = mongoose.model('Course', courseSchema);
