const mongoose = require('mongoose');

const Usuario = mongoose.model('Usuario', {
    Name: String,
    Race: String,
    Level: Number
});

module.exports = Usuario;
