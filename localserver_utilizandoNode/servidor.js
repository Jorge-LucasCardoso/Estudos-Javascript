// 1. Importa o módulo nativo 'http' do Node.js para lidar com redes
const http = require('http');

// 2. Cria o servidor. Toda vez que alguém acessar, essa função roda.
const servidor = http.createServer((requisicao, resposta) => {
    
    // Configura o cabeçalho (Status 200 = Sucesso)
    resposta.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    
    // Entrega a resposta final para quem pediu
    resposta.end('Servidor Backend online!');
});

// 3. Diz para o servidor ficar "escutando" a porta 3000 do seu computador
servidor.listen(3000, () => {
    console.log('Servidor rodando! Abra o navegador e acesse: http://localhost:3000');
});