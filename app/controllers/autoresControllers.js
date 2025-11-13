const autoresModels = require('../models/autoresModels');

module.exports = {
    getAll,  
    getById,
    create,
    update,
    remove,
    ativoInativo
}

  
function getAll(req, res) {
    console.log('\n'+'INICIANDO A ROTINA DE LEITURA DOS AUTORES DA TABELA ++++++++++++');
    autoresModels.getAll(function (err,resultado){        
        console.log('Listar Autores { MODEL } ')
        console.log(resultado)
        console.log('\n'+'FINALIZANDO A ROTINA DE LEITURA DOS AUTORES DA TABELA =============');
        if(err){
            throw err;
        } else {
            console.log("\nNovo Registro Adicionado!")

            res.json(resultado)
        }
        }
    )
}



function getById(req, res) {
    const codigo = req.params.id
    console.log('Parametro Esperado: ' + codigo);
    autoresModels.getById(codigo, function(err, resposta) {
        console.log('Retorno de Autores Id {M O D E L}', resposta)
        if(err) {
            throw err;
        } else {
            res.json(resposta);
        }
        }
    )
    
}



function create(req, res) {
    var dados = req.body;
    console.log('\n' + 'Adicionando novo autor...');
    console.log(req.body) 
    dados.aut_codigo = 0   
    autoresModels.create(dados, function(err, resultado){
        if(err){
            throw err;
        } else {
            console.log("\nNovo Registro Adicionado!")

            res.json(resultado)
        }
    })
}

function update(req, res) {
    console.log('\nAlterando Registro de Autores....');
    var codigo = req.params.id;
    var dados = req.body;
    console.log(req.body)
    console.log("Parametro: " + codigo)
    autoresModels.update(dados, codigo, function(err,resultado){
        if (err) {
            console.error("Erro:", err);
            return res.status(500).json({ erro: "Erro interno do servidor." });
        }
        else {
            res.json(resultado)
            console.log("Registro " + codigo + " Alterado!")   
            };
        }  
    )
}

function remove(req, res){
    var codigo = req.params.id;
    console.log('\nExcluindo Registro de Autores... ', codigo);
    autoresModels.remove(codigo, function (err,resultado){
        if (err) {
            console.error("Erro:", err);
            return res.status(500).json({ erro: "Erro interno do servidor." });
        }

        else {
            res.json(resultado)
            console.log("Registro " + codigo + " Excluído!")
        };
    })
}

function ativoInativo(req, res) {
    const codigo = req.params.id
    console.log('Parametro Esperado: ' + codigo)
    autoresModels.getById(codigo, function(err, resultado) {
        if(err) {
            throw err; 
        }
        
        console.log('Localizado Registro de Autores - Retorno na {MODEL} ')
        console.log('A/I: ', resultado[0].autores_ativoInativo)
        
        let p_ativo = resultado[0].aut_ativoinativo

        if (p_ativo == 'A') {
            p_ativo = 'I'
        } else {
            p_ativo = 'A'
        }
        
        console.log("Alterado A/I: ", p_ativo)
        
        autoresModels.ativoInativo(codigo, p_ativo, function(err, result){
            if(err) {
                console.log("Erro ... Verifique!")
                throw err
            } else{
                res.json(result)
            }
        })
    })
} 

