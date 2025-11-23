let receitas = [];

function gerarId() {
    return receitas.length > 0 ? receitas[receitas.length - 1].id + 1 : 1;
}

function listar() {
    return receitas;
}

function buscarPorId(id) {
    return receitas.find(receita => receita.id === id);
}

function adicionarReceita(dados) {
    const adicionar = {
        id: gerarId(),
        titulo: dados.titulo,
        ingredientes: dados.ingredientes,
        modoPreparo: dados.modoPreparo,
        tempo: Number(dados.tempo)
    };

    receitas.push(adicionar);
    return adicionar;
}

function atualizarReceita(id, dados) {
    const atualizar = buscarPorId(id);
    if (!atualizar) {
        return null;
    }

    atualizar.titulo = dados.titulo;
    atualizar.ingredientes = dados.ingredientes;
    atualizar.modoPreparo = dados.modoPreparo;
    atualizar.tempo = Number(dados.tempo);

    return atualizar;
}

function deletarReceita(id) {
    receitas = receitas.filter(receita => receita.id !== id);
}

module.exports = {
    listar,
    buscarPorId,
    adicionarReceita,
    atualizarReceita,
    deletarReceita
};
