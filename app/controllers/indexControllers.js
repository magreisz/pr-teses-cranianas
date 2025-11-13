const indexModels = require('../models/indexModels.js');

module.exports = {
    index,
    sobre,
    contato,
    missao,
    visao,
    equipe,
    valores,
    indexLogin,
    loginvalidar
}

function indexLogin(req, res) {
    console.log("Carregar formulário de login")
    res.render('login.ejs', {
        title: 'Login',
        mensagem: 'Acesso ao Sistema...'
    }); 
}

function index(req, res) {
    console.log("Rota Raiz do Projeto Encontrada!")
    res.send('<h2>Hello, World!<h2>' + 
            '<p>Bem-vindo ao meu Servidor Express!<p>')
}

function sobre(req, res) {
    console.log("Rota Sobre do Projeto Encontrada!")
    res.send('<h2>Sobre Nosso Projeto<h2>' +
            'O projeto tem o objetivo de facilitar o </p>' +
            '<p>controle financeiro pessoal de forma simples.</p>'
            )
}

function contato(req, res) {
    console.log("Rota Contato do Projeto Encontrada!")
    res.send('<h2>Nosso Contato<h2>' +
            '<p>Para entrar em contato, envie um e-mail para: </p>' +
            '<p>projetonode@gmail.com</p>' )
}

function missao(req, res) {
    console.log("Rota Missão do Projeto Encontrada!")
    res.send('<h1>Nossa Missão<h1>' +
            '<p>Nossa Missão é finalizar o projeto</p>'
            )
}

function visao(req, res) {
    console.log("Rota Visão do Projeto Encontrada!")
    res.send('<h2>Nossa Visão</h2>' +
            '<p>Entender a dor do cliente!!!</p>'
            )
}

function equipe(req, res) {
    console.log("Rota Equipe do Projeto Encontrada!")
    res.send('<h1>Nossa Equipe</h1>' +
            '<p>A seguir apresentaremos a nossa equipe.</p>'
            )
}

function valores(req, res) {
    console.log("Rota Valores do Projeto Encontrada!")
    res.send('<h1>Nossos Valores</h1>' +
            '<p>Responsabilidade, desempenho e eficiência!!!</p>'
            )
}

function loginvalidar(req, res) {
    var m_usuario = req.body.login 
    var m_senha = req.body.senha
    console.log("Dados Recebidos", m_usuario, "-", m_senha)

    indexModels.loginvalidar(m_usuario, m_senha, function (err, result){
        console.log(result);

        if(err) {
            throw err;
        }
        else {
            if (result.length >0) {

                console.log(req.method);
                console.log(req.originalUrl);
                console.log("Dados de login válidos!");

                res.render('index.ejs', {
                    title: 'Formulário',
                    cabecalho: 'Projeto Backend',

                    obj_usuario: result,
                });
              
            } else {
                console.log("Login Inválido");
                res.render('login.ejs', {
                    title: 'Login',
                    nomeFormulario: req.originalUrl,
                    usuario: result,
                    mensagem: 'Dados Inválidos..'
                });
            }
        }
    })
     
}