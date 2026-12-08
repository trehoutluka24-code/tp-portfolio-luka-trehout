const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    description : {
        type: String
    },

    lastname : {
        type: String,
        required: true,
        trim: true
    },

    firstname : {
        type: String,
        required: true,
        trim: true
    },

    contact_email : {
        type: String,
        required: true,
        trim: true
    },

    phone : {
        type: String,
        trim: true
    },

    picture : {
        type: String,
        required: true
    },

    linkedin_link : {
        type: String,
        trim: true
    },

    github_link : {
        type: String,
        trim: true
    },

    cv_link : {
        type: String,
        trim: true
    },

    job_title : {
        type: String,
        trim: true
    }
});

module.exports = mongoose.model('Profile', profileSchema);
