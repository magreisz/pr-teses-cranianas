var conexao = require("../../conexao/conexao")

console.log("Model Corretor Carregado...")

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
}

function getAll (callback) {
    conexao.query('SELECT * FROM CARRETOR', callback);
}

function getById (id, callback) {
    conexao.query(
        'SELECT * FROM CARRETOR WHERE crt_codigo = ?',
        [id],
        callback
    );
}

function create (dados, callback) {
    var msql = "INSERT INTO CARRETOR SET ?"
    conexao.query(msql, dados, callback);
}

function update (dados, codigo, callback) {
    var msql = `UPDATE CARRETOR SET ? WHERE crt_codigo = ${codigo}`
    conexao.query(msql, dados, callback);
}

function remove (codigo, callback) {
    var msql = `DELETE FROM CARRETOR WHERE crt_codigo = ${codigo}`
    conexao.query(msql, codigo, callback);
}