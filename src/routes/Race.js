const express = require('express');
const router = express.Router();
const RaceController = require('../controllers/RaceController');

router
    .get('/Race', RaceController.getAll)
    .post('/Race', RaceController.create)
    .get('/Race/:id', RaceController.getById)
    .put('/Race/:id', RaceController.update)
    .delete('/Race/:id', RaceController.delete)

module.exports = router;
