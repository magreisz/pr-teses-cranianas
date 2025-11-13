const livrosModels = require('../models/livrosModels');

module.exports = {
    getAll,  
    getById,
    create,
    update,
    remove,
    ativoInativo,
    listar
}

 
function getAll(req, res) {
    console.log('\n'+'INICIANDO A ROTINA DE LEITURA DOS LIVROS DA TABELA ++++++++++++');
    livrosModels.getAll(function (err,resultado){        
        console.log('Listar Livros { MODEL } ')
        console.log(resultado)
        console.log('\n'+'FINALIZANDO A ROTINA DE LEITURA DOS LIVROS DA TABELA =============');
        if(err){
            throw err;
        }else {
            res.json(resultado)

            };
        }
    )
}

function getById(req, res) {
    const codigo = req.params.id
    console.log('Parametro Esperado: ' + codigo);
    livrosModels.getById(codigo, function(err, resposta) {
        console.log('Retorno de Livros Id {M O D E L}', resposta)
        if(err) {
            throw err;
        } else {
            res.json(resposta);
        }
    })
}



function create(req, res) {
    var dados = req.body;
    console.log('\n' + 'Adicionando novo livro...');
    console.log(req.body)
    dados.liv_codigo = 0 
    livrosModels.create(dados, function(err, resultado){
        if(err){
            throw err;
        } else {
            console.log("\nNovo Registro Adicionado!")

            res.json(resultado)
        }
    })
}

function update(req, res) {
    console.log('\nAlterando Registro de Livros....');
    var codigo = req.params.id;
    var dados = req.body;
    console.log(req.body)
    console.log("Parametro: " + codigo)
    livrosModels.update(dados, codigo, function(err,resultado){
        if(err){
            throw err
        } else {
            res.json(resultado)
            console.log("Registro " + codigo + " Alterado!")   
        };
        }  
    )
}

function remove(req, res){
    var codigo = req.params.id;
    console.log('\nExcluindo Registro de Livros... ', codigo);
    livrosModels.remove(codigo, function (err,resultado){
        if(err){
            throw err;

        }else {
            res.json(resultado)
            console.log("Registro " + codigo + " Excluído!")
        };
    })
}


function ativoInativo(req, res) {
    const codigo = req.params.id
    console.log('Parametro Esperado: ' + codigo)
    livrosModels.getById(codigo, function(err, resultado) {
        if(err) {
            throw err; 
        }
        
        console.log('Localizado Registro de Livros - Retorno na {MODEL} ')
        console.log('A/I: ', resultado[0].livro_ativoInativo)
        
        let p_ativo = resultado[0].liv_ativoinativo

        if (p_ativo == 'A') {
            p_ativo = 'I' 
        } else {
            p_ativo = 'A'
        }
        
        console.log("Alterado A/I: ", p_ativo)
        
        livrosModels.ativoInativo(codigo, p_ativo, function(err, result){
            if(err) {
                console.log("Erro ... Verifique!")
                throw err
            } else{
                res.redirect('/livros/listar')
            }
        })
    })
}    

function listar(req, res) {
    console.log('\n'+'INICIANDO A ROTINA DE LEITURA DOS LIVROS DA TABELA ++++++++++++');
    var lerlivros;
    console.time(lerlivros);
    livrosModels.getAll(function (err,resultado){
        console.log('Listar Livros { MODEL } ')
        console.log(resultado)
        console.log('\n'+'FINALIZANDO A ROTINA DE LEITURA DOS LIVROS DA TABELA =============');
        console.timeEnd(lerlivros);
 
        if(err){
            throw err;
        }else {
            res.render('livrosListar.ejs',
                {title: 'NodeJs-Livros',
                obj_livros: resultado,
                caminho: req.originalUrl
 
            });
        }
    })
}