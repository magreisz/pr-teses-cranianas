var mysql = require("mysql2");
var database = 'dados252';

// instanciar objeto de acesso ao banco de dados
var conexao = mysql.createConnection({
    user: 'root',
    password: 'fatec123*',
    host: 'localhost',
    port: 3306
})

conexao.connect((err) => {
    if(err) {
        console.log("Erro ao conectar ao Servidor Mysql...", err)
        return
    } else {
        conexao.query('USE ' + database);
        console.log("\nConexao Estabilizada com Sucesso")
    }
})

module.exports = conexao;
