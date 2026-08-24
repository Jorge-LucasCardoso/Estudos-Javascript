# Sistema de Autenticação Fullstack

**Objetivo:** Construir uma aplicação ponta a ponta (Frontend e Backend), capturando dados de uma interface web, processando-os por meio de uma API construída em Node.js e armazenando-os de forma persistente em um banco de dados relacional.

## O que foi construído
O projeto evoluiu de uma simulação local (utilizando `localStorage`) para uma arquitetura cliente-servidor real. A interface em HTML/JS agora atua de forma assíncrona, enviando requisições HTTP para um servidor Node.js local. Este servidor processa regras de negócio, lida com permissões de acesso (CORS) e se comunica diretamente com um banco de dados MySQL para garantir a persistência segura das credenciais.

## Funcionalidades e Boas Práticas Aplicadas
- **Comunicação Assíncrona:** Utilização da API `fetch()` com `async/await` no frontend para enviar pacotes de dados sem recarregar a página.
- **Roteamento Backend:** Criação de rotas específicas (`/cadastrar` e `/entrar`) recebendo requisições do tipo POST.
- **Status Codes HTTP:** Tratamento correto de respostas do servidor, retornando 200 (Sucesso), 201 (Criado), 400 (Bad Request) ou 401 (Não Autorizado) de acordo com o resultado da operação.
- **Segurança da Informação:** Retorno de mensagem genérica ("usuário ou senha não encontrado") no momento do erro de login, evitando o vazamento de informações sobre o banco de dados.
- **Persistência de Dados:** Integração com MySQL utilizando o pacote `mysql2`, incluindo a geração automática de tabelas via script e prevenção de usuários duplicados (cláusula `UNIQUE`).

## Tecnologias Utilizadas
**Frontend:**
- HTML5 & CSS3 (Design customizado e responsivo)
- JavaScript (DOM, Fetch API, Tratamento de erros com Try/Catch)

**Backend:**
- Node.js (Módulo nativo `http`)
- Banco de Dados MySQL (via ambiente XAMPP)
- NPM (Gerenciamento do pacote `mysql2`)

## Como executar o projeto

Para rodar esta aplicação localmente, é necessário possuir o **Node.js** e o **XAMPP** (ou outro servidor MySQL) instalados na máquina.

1. **Configuração do Banco de Dados:**
   - Inicie os módulos Apache e MySQL no painel do XAMPP.
   - Acesse o `phpMyAdmin` e crie um banco de dados vazio chamado `sistema_login`. (As tabelas serão criadas automaticamente pelo sistema).

2. **Instalação de Dependências:**
   - Abra o terminal na raiz do projeto e execute o comando abaixo para baixar as ferramentas do banco de dados:
     ```bash
     npm install
     ```

3. **Inicialização do Servidor:**
   - No mesmo terminal, inicie o backend executando:
     ```bash
     node servidor.js
     ```
   - O terminal exibirá a mensagem de sucesso na conexão com o banco e na porta de escuta.

4. **Uso da Aplicação:**
   - Dê um duplo clique no arquivo `index.html` para abri-lo no seu navegador.
   - Teste o cadastro de novos usuários e tente realizar o login, observando o reflexo das ações no seu banco de dados.