const express = require('express');
const router = express.Router();

const corretorController = require('../controllers/corretorControllers.js');

router.get('/', corretorController.getAll);
router.get('/:id', corretorController.getById);
router.post('/', corretorController.create); 
router.put('/:id', corretorController.update);
router.delete('/:id', corretorController.remove);

module.exports = router;