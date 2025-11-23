const express = require('express');
const router = express.Router();
const receitaModel = require('../model/receitaModel');

router.get('/', (req, res) => {
    res.render('pesquisa', {
        title: 'Pesquisar Receitas',
        pesquisa: true,
        resultados: null,
        termo: ""
    });
});

router.post('/', (req, res) => {
    const termo = req.body.termo.toLowerCase();

    const resultados = receitaModel.listar().filter(r =>
        r.titulo.toLowerCase().includes(termo)
    );

    res.render('pesquisa', {
        title: 'Pesquisar Receitas',
        pesquisa: true,
        resultados,
        termo
    });
});

module.exports = router;
