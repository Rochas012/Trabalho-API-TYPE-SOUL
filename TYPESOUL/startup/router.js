const express = require('express');
const SoulRoutes = require('../src/routes/Usuario');

module.exports = (app) => {
    app.use(express.json());
    app.use('/api', SoulRoutes);
};
