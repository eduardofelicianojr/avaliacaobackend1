const express = require('express');
const router = express.Router();
const receitaController = require('../controller/receitaController');

router.get('/', receitaController.listarReceitas);

router.get('/criar', receitaController.formCriarReceita);
router.post('/criar', receitaController.criarReceita);

router.get('/:id', receitaController.consultarReceita);

router.get('/:id/editar', receitaController.formEditarReceita);
router.post('/:id/editar', receitaController.editarReceita);

router.post('/:id/deletar', receitaController.deletarReceita);


module.exports = router;