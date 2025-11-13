const carrosModels = require('../models/carrosModels.js');

module.exports = {
    getAll,
    getById

}

const carros = require("../../public/carros.json");

function getAll(req, res) {
    console.log("Rota Todos os Carros Encontrados!")
    res.json(carros)
}



function getById(req, res) {
    console.log("Rota CarrosId Encontrada!")
    let p_codigo = req.params.id;
    //console.log("Parametro recebido", carros[p_codigo])
    //let p_codigo: any
    res.json(carrosModels.getById[p_codigo])
}