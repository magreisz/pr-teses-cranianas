var conexao = require("../../conexao/conexao")
 
module.exports = {
    getById
 
}
 
const carros = require("../../public/carros.json");
console.log('Carros: ', carros);
 
function getById(pcodigo, callback) {
    console.log('Pesquisando o carro' + pcodigo + 'no Vetor de Carros')
    callback = carros.filter((car) => car.id == pcodigo)
    console.log('Retornando da Models \n', callback)
    return callback;
}