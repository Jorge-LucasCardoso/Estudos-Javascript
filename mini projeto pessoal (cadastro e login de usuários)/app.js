// O "async" avisa que essa função vai ter que esperar uma resposta da rede
async function cadastrar() {
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === "" || senha === ""){
        window.alert("preencha todos os campos!");
        return;
    }

    try {
        // O "await" faz o código pausar aqui até o servidor Node.js responder
        const resposta = await fetch('http://localhost:3000/cadastrar', {
            method: 'POST', // O mesmo método que configuramos no servidor
            headers: {
                'Content-Type': 'application/json' // Avisa que estamos mandando um JSON
            },
            body: JSON.stringify({ usuario: usuario, senha: senha }) // Empacota os dados
        });

        // Desempacota a resposta que o Node.js mandou de volta
        const dados = await resposta.json();

        // Se o status HTTP for de sucesso (200 ou 201)
        if (resposta.ok) {
            window.alert(dados.mensagem);
        } else {
            // Se der erro (ex: usuário já existe)
            window.alert(dados.erro);
        }
    } catch (erro) {
        window.alert("Servidor offline. Verifique o terminal.");
        console.error(erro);
    }
}

async function entrar() {
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === "" || senha === ""){
        window.alert("preencha todos os campos!");
        return;
    }

    try {
        const resposta = await fetch('http://localhost:3000/entrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ usuario: usuario, senha: senha })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            window.alert(dados.mensagem);
        } else {
            // A nossa regra de segurança: "Usuário ou senha não encontrado"
            window.alert(dados.erro);
        }
    } catch (erro) {
        window.alert("Servidor offline. Verifique o terminal.");
        console.error(erro);
    }
}