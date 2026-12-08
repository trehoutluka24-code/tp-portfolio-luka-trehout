const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        trim: true
    },

    description : {
        type: String,
        required: true,
        trim: true
    },

    date_realisation : {
        type: Date
    },

    picture : {
        type: String
    },

    link : {
        type: String
    },

    skills : [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
    },
],
});

module.exports = mongoose.model('Project', projectSchema);