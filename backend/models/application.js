const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true
        },

        position: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        status: {
            type: String,
            default: "Applied"
        },

        jobType: {
            type: String,
            default: "Full Time"
        },

        applicationdate: {
            type: Date,
            default: Date.now
        },

        salary: {
            type: String
        },

        notes: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Application",
    applicationSchema
);