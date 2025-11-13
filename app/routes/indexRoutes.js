const express = require('express')

const router = express.Router();

const controllerIndex = require('../controllers/indexControllers');


router.get('/', controllerIndex.index);
router.get('/sobre', controllerIndex.sobre);
router.get('/contato', controllerIndex.contato);
router.get('/missao', controllerIndex.contato);
router.get('/visao', controllerIndex.contato);
router.get('/equipe', controllerIndex.contato);
router.get('/valores', controllerIndex.contato);

router.get('/login', controllerIndex.indexLogin);
router.post('/loginValidar', controllerIndex.loginvalidar);

module.exports = router;

// pasta public