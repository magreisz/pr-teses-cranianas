var conexao = require("../../conexao/conexao")

console.log("Autores Models Carregado...")
 
module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    ativoInativo
 
} 
  
   
function getAll(callback) {
    conexao.query("SELECT * FROM AUTORES", callback);    
       
}

function getById (id, callback) {
conexao.query(
    'SELECT * FROM autores WHERE aut_codigo = ?',
    [id],
    callback
  );
}  


function create (dados, callback) {
    var msql = "INSERT INTO AUTORES SET ?"
    conexao.query(msql, dados, callback);    
       
}

function update (dados, codigo, callback) {
    var msql = `UPDATE AUTORES SET ? WHERE AUT_CODIGO = ${codigo}`
    console.log(msql)
    conexao.query(msql, dados, function (erro, resultados) {
    if (erro) {
        return callback(erro);
    } else {
        console.log("Registro " + codigo + " Atualizado com Sucesso!!!");
        return callback(null, resultados);
    }
    });
}


function remove (codigo, callback) {
    var msql = `DELETE FROM AUTORES WHERE AUT_CODIGO = ${codigo}`
    console.log(msql)
    conexao.query(msql, function (erro, resultados) {
        if (erro) {
            return callback(erro);
        } else {
            console.log("Registro " + codigo + " Excluído com Sucesso!!!");
            return callback(null, resultados);
        }
    });    
}   
      

function ativoInativo(codigo, ativo, callback){
    const m_sql = "UPDATE autores SET aut_ativoInativo = '" + ativo + "' WHERE aut_codigo = '"+ codigo +"'";

    conexao.query(m_sql, function(err, result){
        conexao.query(m_sql, callback)
    })
}    
    
