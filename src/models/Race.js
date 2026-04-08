const mongoose = require('mongoose');

const Race = mongoose.model('Race', {
    Clan: String,
    Race: String,
    Grade: Number,
    mode: string
});

module.exports = Race;
