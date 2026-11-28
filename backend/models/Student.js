const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [100, 'Name must be 100 characters or fewer'],
        },
        // Business identifier shown to users. The unique index rejects duplicates.
        studentId: {
            type: String,
            required: [true, 'Student ID is required'],
            trim: true,
            unique: true,
            match: [/^\d{1,12}$/, 'Student ID must contain digits only (max 12)'],
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true,
            match: [/^[0-9()+\-.\s]{7,20}$/, 'Phone number format is invalid'],
        },
        zip: {
            type: String,
            required: [true, 'ZIP code is required'],
            trim: true,
            match: [/^\d{5}(-\d{4})?$/, 'ZIP code must be 5 digits (or ZIP+4)'],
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

module.exports = mongoose.model('Student', studentSchema);
