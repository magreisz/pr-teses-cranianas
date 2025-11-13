const protese_cranianaModels = require('../models/protese_cranianaModels.js');

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    ativoInativo
}

function getAll(req, res) {
    console.log('\nListando Próteses Cranianas...');
    protese_cranianaModels.getAll(function (err,resultado){
        console.log('Listar Próteses Cranianas { MODEL }', resultado);
        if(err){
            throw err;
        }else {
            res.json(resultado);
        };
    });
}

function getById(req, res) {
    const codigo = req.params.id;
    console.log('Consultando Prótese Craniana ID: ' + codigo);
    protese_cranianaModels.getById(codigo, function(err, resposta) {
        console.log('Retorno de Prótese Craniana por Id {M O D E L}', resposta);
        if(err) {
            throw err;
        } else {
            res.json(resposta);
        }
    });
}

function create(req, res) {
    var dados = req.body;
    console.log('\nAdicionando nova Prótese Craniana...');
    console.log(req.body);
    dados.id_codigo = 0;
    protese_cranianaModels.create(dados, function(err, resultado){
        if(err){
            throw err;
        } else {
            console.log("\nNovo Registro de Prótese Craniana Adicionado!");
            res.json(resultado);
        }
    });
}

function update(req, res) {
    console.log('\nAlterando Registro de Prótese Craniana....');
    var codigo = req.params.id;
    var dados = req.body;
    console.log(req.body);
    console.log("Parâmetro: " + codigo);
    protese_cranianaModels.update(dados, codigo, function(err,resultado){
        if(err){
            throw err;
        } else {
            console.log("Registro de Prótese Craniana " + codigo + " Alterado!");
            return res.json(resultado);
        };
    });
}

function remove(req, res){
    var codigo = req.params.id;
    console.log('\nExcluindo Registro de Prótese Craniana... ', codigo);
    protese_cranianaModels.remove(codigo, function (err,resultado){
        if(err){
            throw err;
        }else {
            res.json(resultado);
            console.log("Registro de Prótese Craniana " + codigo + " Excluído!");
        };
    });
}

function ativoInativo(req, res) {
    const codigo = req.params.id;
    console.log('Parâmetro Esperado (A/I): ' + codigo);
    protese_cranianaModels.getById(codigo, function(err, resultado) {
        if(err) {
            throw err;
        }

        console.log('Localizado Registro da Prótese Craniana');
        
        let p_ativo = resultado[0].protese_craniana_ativoInativo;
        console.log('Status A/I original: ', p_ativo);

        if (p_ativo == 'A') {
            p_ativo = 'I';
        } else {
            p_ativo = 'A';
        }

        console.log("Status A/I Alterado para: ", p_ativo);

        protese_cranianaModels.ativoInativo(codigo, p_ativo, function(err, result){
            if(err) {
                console.log("Erro ao atualizar o status A/I... Verifique!");
                throw err;
            } else{
                res.json(result);
            }
        });
    });
}