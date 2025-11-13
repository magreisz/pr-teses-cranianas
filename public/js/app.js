const http = require('http');
const app = require('../../conexao/server.js');
const path = require('path')

// Importar as rotas
const indexRoutes = require('../../app/routes/indexRoutes.js');
const carrosRoutes = require('../../app/routes/carrosRoutes.js');
const proteses_cranianasRouter = require('./app/routes/proteses_cranianasRoutes.js');
const livrosRoutes = require('../../app/routes/livrosRoutes.js');
const autoresRoutes = require('../../app/routes/autoresRoutes.js');
const corretorRoutes = require('./app/routes/corretorRoutes');
const imovelRoutes = require('./app/routes/imovelRoutes');

// Configurar as rotas
app.use('/', indexRoutes);
app.use('/carros', carrosRoutes);
app.use('/proteses_cranianas', proteses_cranianasRouter);
app.use('/livros', livrosRoutes);
app.use('/autores', autoresRoutes);
app.use('/corretores', corretorRoutes);
app.use('/imoveis', imovelRoutes);

// Instanciar o servidor Web
const port = app.get('port') || 3000;

// Rota para página erro 404
app.use((req, res) => {
    return res.status(404).sendFile(path.join(__dirname, '/app/views/erro404.html'));
}); 

try {
    app.listen(port, () => {
        console.log(`\nAplicativo rodando em http://localhost:${port}/`);
    });
} catch (error) {
    console.log("Ocorreu um ERRO ao inicializar o servidor WEB:", error.message);
}