var conexao = require("../../conexao/conexao");

console.log("index models carregado")

module.exports = {
    loginvalidar
 
} 

function loginvalidar(p_login, p_senha, callback) {
    console.log("Consultando dados de login {MODEL}");

    m_sql = "SELECT * FROM usuarios WHERE usu_usuario = '" + p_login + "' AND usu_password = '" + p_senha + "' ";

    conexao.query(m_sql, callback);
}