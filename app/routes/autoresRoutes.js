const express = require('express')

const router = express.Router();

const controllersautores = require('../controllers/autoresControllers');

router.get('/', controllersautores.getAll);
router.get('/:id', controllersautores.getById);
router.post('/', controllersautores.create); 
router.put('/:id', controllersautores.update);
router.delete('/:id', controllersautores.remove);
router.get('/ai/:id', controllersautores.ativoInativo);

module.exports = router;

