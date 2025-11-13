const imovelModels = require('../models/imovelModels.js');

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
}

function getAll(req, res) {
    console.log('\nListando Imóveis...');
    imovelModels.getAll(function (err,resultado){
        if(err){
            throw err;
        }else {
            res.json(resultado);
        };
    });
}

function getById(req, res) {
    const codigo = req.params.id;
    console.log('Consultando Imóvel ID: ' + codigo);
    imovelModels.getById(codigo, function(err, resposta) {
        if(err) {
            throw err;
        } else {
            res.json(resposta);
        }
    });
}

function create(req, res) {
    var dados = req.body;
    console.log('\nAdicionando novo Imóvel...');
    console.log(req.body);
    imovelModels.create(dados, function(err, resultado){
        if(err){
            throw err;
        } else {
            console.log("\nNovo Imóvel Adicionado!");
            res.json(resultado);
        }
    });
}

function update(req, res) {
    console.log('\nAlterando Registro de Imóvel....');
    var codigo = req.params.id;
    var dados = req.body;
    console.log(req.body);
    console.log("Parâmetro: " + codigo);
    imovelModels.update(dados, codigo, function(err,resultado){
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
    console.log('\nExcluindo Imóvel... ', codigo);
    imovelModels.remove(codigo, function (err,resultado){
        if(err){
            throw err;
        }else {
            res.json(resultado);
            console.log("Registro " + codigo + " Excluído!");
        };
    });
}