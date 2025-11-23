var express = require('express');
var router = express.Router();

// redireciona para a listagem oficial
router.get('/', (req, res) => {
  res.redirect('/receitas');
});

router.get('/criar', (req, res) => {
  res.redirect('/receitas/criar');
});

module.exports = router;
