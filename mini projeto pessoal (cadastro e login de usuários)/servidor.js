const http = require('http');
const mysql = require('mysql2'); // Importa a biblioteca do MySQL

// 1. Configura a conexão com o MySQL do XAMPP
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',             // Usuário padrão do XAMPP
    password: '',             // Senha padrão do XAMPP (vazia)
    database: 'sistema_login' // O banco que você acabou de criar no phpMyAdmin
});

// 2. Conecta ao banco e cria a tabela automaticamente
db.connect((erro) => {
    if (erro) {
        console.error('Erro ao conectar no MySQL:', erro.message);
        return;
    }
    console.log('MySQL do XAMPP conectado com sucesso!');
    
    const sqlCriarTabela = `CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        usuario VARCHAR(255) UNIQUE,
        senha VARCHAR(255)
    )`;
    
    db.query(sqlCriarTabela, (err) => {
        if (err) console.error('Erro ao criar tabela:', err.message);
    });
});

// 3. O Servidor Web
const servidor = http.createServer((requisicao, resposta) => {
    resposta.setHeader('Access-Control-Allow-Origin', '*');
    resposta.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    resposta.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (requisicao.method === 'OPTIONS') {
        resposta.writeHead(204);
        return resposta.end();
    }

    const rota = requisicao.url;

    // Rota de Cadastro
    if (rota === '/cadastrar' && requisicao.method === 'POST') {
        let corpo = '';
        requisicao.on('data', chunk => corpo += chunk.toString());
        requisicao.on('end', () => {
            const dados = JSON.parse(corpo);

            const sql = `INSERT INTO usuarios (usuario, senha) VALUES (?, ?)`;
            
            // db.query é o comando do mysql2 para executar o SQL
            db.query(sql, [dados.usuario, dados.senha], (erro) => {
                if (erro) {
                    resposta.writeHead(400, { 'Content-Type': 'application/json' });
                    resposta.end(JSON.stringify({ erro: 'Usuário já existe ou erro no banco.' }));
                } else {
                    resposta.writeHead(201, { 'Content-Type': 'application/json' });
                    resposta.end(JSON.stringify({ mensagem: 'Usuário cadastrado com sucesso!' }));
                }
            });
        });
    }
    
    // Rota de Login
// Rota de Login
    else if (rota === '/entrar' && requisicao.method === 'POST') {
        let corpo = '';
        requisicao.on('data', chunk => corpo += chunk.toString());
        requisicao.on('end', () => {
            const dados = JSON.parse(corpo);
            
            const sql = `SELECT * FROM usuarios WHERE usuario = ?`;
            
            db.query(sql, [dados.usuario], (erro, resultados) => {
                const linhaDoBanco = resultados[0];

                if (!linhaDoBanco || linhaDoBanco.senha !== dados.senha) {
                    // CORREÇÃO: Enviamos o status 401 (Não Autorizado) em caso de erro
                    resposta.writeHead(401, { 'Content-Type': 'application/json' });
                    resposta.end(JSON.stringify({ erro: 'Usuário ou senha não encontrado' }));
                } else {
                    // Mantemos o status 200 (Sucesso) apenas se deu tudo certo
                    resposta.writeHead(200, { 'Content-Type': 'application/json' });
                    resposta.end(JSON.stringify({ mensagem: 'Login realizado com sucesso' }));
                }
            });
        });
    }
    
    else {
        resposta.writeHead(404, { 'Content-Type': 'application/json' });
        resposta.end(JSON.stringify({ erro: 'Rota não encontrada' }));
    }
});

servidor.listen(3000, () => {
    console.log('Servidor rodando na porta 3000!');
});