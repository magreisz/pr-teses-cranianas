const express = require('express');
const router = express.Router();

const imovelController = require('../controllers/imovelControllers.js');

router.get('/', imovelController.getAll);
router.get('/:id', imovelController.getById);
router.post('/', imovelController.create); 
router.put('/:id', imovelController.update);
router.delete('/:id', imovelController.remove);

module.exports = router;