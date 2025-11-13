var conexao = require("../../conexao/conexao")

console.log("Prótese Craniana Models Carregado...")

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    ativoInativo

}


function getAll (callback) {
    conexao.query('SELECT * FROM PROTESE_CRANIANA', callback);

}

function getById (id, callback) {
    conexao.query(
        'SELECT * FROM PROTESE_CRANIANA WHERE pc_codigo = ?',
        [id],
        callback
    );
}


function create (dados, callback) {
    var msql = "INSERT INTO PROTESE_CRANIANA SET ?"
    conexao.query(msql, dados, callback);

}

function update (dados, codigo, callback) {
    var msql = `UPDATE PROTESE_CRANIANA SET ? WHERE pc_codigo = ${codigo}`
    console.log(msql)
    conexao.query(msql, dados, callback);
}

function remove (codigo, callback) {
    var msql = `DELETE FROM PROTESE_CRANIANA WHERE pc_codigo = ${codigo}`
    console.log(msql)
    conexao.query(msql, codigo, callback);
}

function ativoInativo(codigo, ativo, callback){
    console.log("Função ativoInativo chamada para PROTESE_CRANIANA")
    const m_sql = "UPDATE PROTESE_CRANIANA SET pc_ativoInativo = '"+ ativo +"' WHERE pc_codigo = '"+ codigo +"'";

    conexao.query(m_sql, callback)
}