const express = require('express');
const path = require('path');
const app = express();


 
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.set('views', path.join(__dirname, '../app/views'));
app.set('view engine', 'ejs')
 
// Middleware (funções) para servir arquivos externos
//diretorio estatico é o public
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));
app.use(express.static('estilos'));
app.use(express.static('js'));
app.use(express.static('imagens'));
 

            
 
module.exports = app;