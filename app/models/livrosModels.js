var conexao = require("../../conexao/conexao")

console.log("Livros Models Carregado...")
 
module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    ativoInativo
 
} 
 
   
function getAll (callback) {
    conexao.query('select A.*, B.aut_apelido, B.aut_nome, C.edt_nome from livros A left join autores B on A.aut_codigo = B.aut_codigo left join editoras C on A.edt_codigo = C.edt_codigo ', callback);    
       
}

function getById (id, callback) {
conexao.query(
    'SELECT A.*, B.aut_apelido, B.aut_nome, C.edt_nome FROM livros A ' +
    'LEFT JOIN autores B ON A.aut_codigo = B.aut_codigo ' +
    'LEFT JOIN editoras C ON A.edt_codigo = C.edt_codigo ' +
    'WHERE A.liv_codigo = ?',
    [id],
    callback
  );
}  


function create (dados, callback) {
    var msql = "INSERT INTO LIVROS SET ?"
    conexao.query(msql, dados, callback);    
       
}

function update (dados, codigo, callback) {
    var msql = `UPDATE LIVROS SET ? WHERE LIV_CODIGO = ${codigo}`
    console.log(msql)
    conexao.query(msql, dados, callback); {
        if(erro){
            throw erro
        } else {
            console.log("Registro " + codigo + "Atualizado com Sucesso!!!")
        }
    }
}

function remove (codigo, callback) {
    var msql = `DELETE FROM LIVROS WHERE LIV_CODIGO = ${codigo}`
    console.log(msql)
    conexao.query(msql, codigo, callback); {
        if(erro){
            throw erro
        } else {
            console.log("Registro " + codigo + "Excluído com Sucesso!!!")
        }
    }
}    
       
function ativoInativo(codigo, ativo, callback){
    const m_sql = "UPDATE livros SET liv_ativoinativo = '" + ativo + "' WHERE liv_codigo = '"+ codigo +"'";

    conexao.query(m_sql, function(err, result){
    conexao.query(m_sql, callback)
    })
}   
    
//function ativoInativo(codigo, ativo, callback){
   // const m_sql = "UPDATE livros SET liv_ativoinativo = ? WHERE liv_codigo = ?";
    //conexao.query(m_sql, [ativo, codigo], callback);
//}
   
