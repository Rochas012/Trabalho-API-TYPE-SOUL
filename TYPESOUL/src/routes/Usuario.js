const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/UsuarioController');

router
    .get('/people', UsuarioController.getAll)
    .post('/people', UsuarioController.create)
    .get('/people/:id', UsuarioController.getById)
    .put('/people/:id', UsuarioController.update)
    .delete('/people/:id', UsuarioController.delete)

module.exports = router;
