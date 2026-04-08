const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/UsuarioController');

router
    .get('/Usuario', UsuarioController.getAll)
    .post('/Usuario', UsuarioController.create)
    .get('/Usuario/:id', UsuarioController.getById)
    .put('/Usuario/:id', UsuarioController.update)
    .delete('/Usuario/:id', UsuarioController.delete)

module.exports = router;
