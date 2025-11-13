const express = require('express')

const router = express.Router();

const controllersLivros = require('../controllers/LivrosControllers');

router.get('/', controllersLivros.getAll);
router.get('/ativoInativo/:id', controllersLivros.ativoInativo);
router.get('/listar', controllersLivros.listar);
router.get('/:id', controllersLivros.getById);
router.post('/', controllersLivros.create); 
router.put('/:id', controllersLivros.update);
router.delete('/:id', controllersLivros.remove);


module.exports = router;

