const express = require('express');
const router = express.Router();

const controllersProtesesCranianas = require('../controllers/protese_cranianaControllers.js');

router.get('/', controllersProtesesCranianas.getAll);
router.get('/ativoInativo/:id', controllersProtesesCranianas.ativoInativo);
router.get('/:id', controllersProtesesCranianas.getById);
router.post('/', controllersProtesesCranianas.create); 
router.put('/:id', controllersProtesesCranianas.update);
router.delete('/:id', controllersProtesesCranianas.remove);

module.exports = router;