const express = require('express')

const router = express.Router();

const controllersCarros = require('../controllers/CarrosControllers');

// var carros = ['fiesta', 'saveiro', 'civic', 'fox', 'corolla']

router.get('/', controllersCarros.getAll);
router.get('/:id', controllersCarros.getById);

module.exports = router;

