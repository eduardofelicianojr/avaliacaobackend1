const receitaModel = require('../model/receitaModel');

function listarReceitas(req, res) {
    const receitas = receitaModel.listar();
    res.render('index', { title: 'Receitas', receitas, principal: true });
}

function formCriarReceita(req, res) {
    res.render('criarReceita', { title: 'Criar Receita', criar: true });
}

function criarReceita(req, res) {
    receitaModel.adicionarReceita(req.body);
    res.redirect('/');
}

function consultarReceita(req, res) {
    const id = Number(req.params.id);
    const receita = receitaModel.buscarPorId(id);

    if (!receita) return res.send('Receita não encontrada');

    res.render('visualizar', { title: receita.titulo, receita});
}

function formEditarReceita(req, res) {
    const id = Number(req.params.id);
    const receita = receitaModel.buscarPorId(id);

    if (!receita) return res.send('Receita não encontrada');
    res.render('editarReceita', { title: "Editar: " + receita.titulo, receita});
}

function editarReceita(req, res) {
    const id = Number(req.params.id);
    receitaModel.atualizarReceita(id, req.body);
    res.redirect('/');
}

function deletarReceita(req, res) {
    const id = Number(req.params.id);
    receitaModel.deletarReceita(id);
    res.redirect('/');
}
module.exports = {
    listarReceitas,
    formCriarReceita,
    criarReceita,
    consultarReceita,
    formEditarReceita,
    editarReceita,
    deletarReceita
};