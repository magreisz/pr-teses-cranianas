const corretorModels = require('../models/corretorModels.js');

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
}

function getAll(req, res) {
    console.log('\nListando Corretores...');
    corretorModels.getAll(function (err,resultado){
        if(err){
            throw err;
        }else {
            res.json(resultado);
        };
    });
}

function getById(req, res) {
    const codigo = req.params.id;
    console.log('Consultando Corretor ID: ' + codigo);
    corretorModels.getById(codigo, function(err, resposta) {
        if(err) {
            throw err;
        } else {
            res.json(resposta);
        }
    });
}

function create(req, res) {
    var dados = req.body;
    console.log('\nAdicionando novo Corretor...');
    console.log(req.body);
    corretorModels.create(dados, function(err, resultado){
        if(err){
            throw err;
        } else {
            console.log("\nNovo Corretor Adicionado!");
            res.json(resultado);
        }
    });
}

function update(req, res) {
    console.log('\nAlterando Registro de Corretor....');
    var codigo = req.params.id;
    var dados = req.body;
    console.log(req.body);
    console.log("Parâmetro: " + codigo);
    corretorModels.update(dados, codigo, function(err,resultado){
        if(err){
            throw err;
        } else {
            console.log("Registro " + codigo + " Alterado!");
            return res.json(resultado);
        };
    });
}

function remove(req, res){
    var codigo = req.params.id;
    console.log('\nExcluindo Corretor... ', codigo);
    corretorModels.remove(codigo, function (err,resultado){
        if(err){
            throw err;
        }else {
            res.json(resultado);
            console.log("Registro " + codigo + " Excluído!");
        };
    });
}