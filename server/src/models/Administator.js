const mongoose = require('mongoose');

const administratorSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        trim: true
    },

    password_hash : {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model('Administrator', administratorSchema);