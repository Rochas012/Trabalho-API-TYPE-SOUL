const express = require('express');
const UsuarioRoutes = require('../src/routes/Usuario');

module.exports = (app) => {
    app.use(express.json());
    app.use('/api', UsuarioRoutes);
};
