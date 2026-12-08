const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    job : {
        type: String,
        required: true,
        trim: true
    },

    company : {
        type: String,
        required: true,
        trim: true
    },

    start_date : {
        type: Date,
        required: true
    },

    end_date : {
        type: Date,
        required: true
    },

    description : {
        type: String,
        trim: true,
        required: true
    },

    skills : [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Skill'
        },
    ],
});

module.exports = mongoose.model('Experience', experienceSchema);