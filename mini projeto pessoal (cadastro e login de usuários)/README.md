# Sistema de Autenticação (Simulação Local)

**Objetivo:** Praticar a captura de dados via formulário HTML, validação de lógica de autenticação e armazenamento de dados no navegador.

## 🚀 O que foi construído
Um mini-projeto de cadastro e login de usuários que roda inteiramente no lado do cliente. O sistema simula um banco de dados utilizando o `localStorage` da Web API para guardar as credenciais de forma temporária na máquina do usuário.

## 🧠 Funcionalidades e Boas Práticas Aplicadas
- **Cadastro:** Captura de usuário e senha, impedindo o envio de campos vazios.
- **Login:** Verificação e validação das credenciais salvas.
- **Segurança da Informação:** Retorno de mensagem genérica ("usuário ou senha não encontrado") no momento do erro, uma boa prática real para evitar fornecer dicas aos atacantes.
- **UI/UX Customizada:** Interface limpa construída com CSS puro, utilizando *Dark Mode* de alto contraste, bordas arredondadas e alinhamento centralizado dos elementos.

## 🛠️ Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript (DOM e localStorage)

## ⚙️ Como executar
Não é necessária a instalação de nenhuma dependência ou servidor. Basta abrir o arquivo `index.html` em qualquer navegador web e testar as funções de cadastro e acesso.