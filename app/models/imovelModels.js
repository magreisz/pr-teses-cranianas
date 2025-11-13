var conexao = require("../../conexao/conexao")

console.log("Model Imóvel Carregado...")

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
}

function getAll (callback) {
    conexao.query('SELECT * FROM IMOVEL', callback);
}

function getById (id, callback) {
    conexao.query(
        'SELECT * FROM IMOVEL WHERE imo_codigo = ?',
        [id],
        callback
    );
}

function create (dados, callback) {
    var msql = "INSERT INTO IMOVEL SET ?"
    conexao.query(msql, dados, callback);
}

function update (dados, codigo, callback) {
    var msql = `UPDATE IMOVEL SET ? WHERE imo_codigo = ${codigo}`
    conexao.query(msql, dados, callback);
}

function remove (codigo, callback) {
    var msql = `DELETE FROM IMOVEL WHERE imo_codigo = ${codigo}`
    conexao.query(msql, codigo, callback);
}