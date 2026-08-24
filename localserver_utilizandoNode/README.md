# Primeiro Servidor em Node.js

**Objetivo:** Compreender a estrutura base de um servidor web utilizando os recursos nativos do Node.js, sem a dependência de frameworks externos.

## Sobre o Projeto
Este projeto consiste em uma aplicação backend mínima que inicializa um servidor local, escuta requisições em uma porta de rede específica e devolve uma resposta de texto configurada corretamente para o navegador do cliente.

## Conceitos Aplicados
- Utilização do módulo nativo `http`.
- Entendimento do ciclo de Requisição e Resposta (Request/Response).
- Configuração de cabeçalhos HTTP (`writeHead`), definindo o status code 200 (Sucesso) e o tipo de conteúdo com codificação de caracteres (`text/plain; charset=utf-8`).
- Atribuição de portas de escuta de rede (`listen`).

## Como executar o projeto
1. Certifique-se de ter o Node.js instalado no sistema.
2. Abra o terminal (ou Git Bash) na raiz do diretório do projeto.
3. Inicie o servidor executando o comando:
   ```bash
   node servidor.js