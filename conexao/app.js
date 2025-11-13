const express = require('express');
const path = require('path');
const app = express();

const port = 3000;

const indexRouter = require('../app/routes/indexRoutes.js');
const carrosRouter = require('../app/routes/carrosRoutes.js');
const proteses_cranianasRouter = require('../app/routes/protese_cranianaRoutes.js');
const corretorRouter = require('../app/routes/corretorRoutes.js');
const imovelRouter = require('../app/routes/imovelRoutes.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter); 
app.use('/carros', carrosRouter);
app.use('/proteses_cranianas', proteses_cranianasRouter);

app.use('/corretores', corretorRouter);
app.use('/imoveis', imovelRouter);

app.use(express.static(path.join(__dirname, '../public'))); 
app.use(express.static(path.join(__dirname, '../estilos')));
app.use(express.static(path.join(__dirname, '../js')));
app.use(express.static(path.join(__dirname, '../imagens')));

app.set("views", path.join(__dirname, '../app/views'));

app.use((req, res) => {
    return res.status(404).sendFile(path.join(__dirname, '../app/views/erro404.html'));
});

try {
    app.listen(port, () => {
        console.log(`\nServidor Rodando em http://localhost:${port}/`);
    });
} catch (error) {
    console.log("Ocorreu um ERRO ao inicializar o servidor web");
}
