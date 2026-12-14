# Painel de Publicações

Projeto desenvolvido com React, TypeScript e Vite para praticar requisições HTTP usando a API JSONPlaceholder.

## Como executar

1. Instale o Node.js.
2. Abra a pasta do projeto no terminal.
3. Execute `npm install`.
4. Execute `npm run dev`.
5. Abra no navegador o endereço indicado pelo Vite.

Para verificar a compilação, execute `npm run build`.

## Endpoints e métodos utilizados

- `GET https://jsonplaceholder.typicode.com/posts?_limit=10`: consulta e apresenta as dez primeiras publicações.
- `GET https://jsonplaceholder.typicode.com/posts/1`: consulta uma publicação específica pelo ID. No painel, é possível informar um número de 1 a 100.
- `POST https://jsonplaceholder.typicode.com/posts`: envia o título, o texto e o nome do autor em formato JSON.

## GET e POST

GET é utilizado para consultar informações de uma API. POST é utilizado para enviar dados, normalmente para criar um registro. Neste projeto, o formulário React controla os campos, transforma os dados em JSON com `JSON.stringify` e envia uma requisição POST usando `fetch`. A API recebe a rota, processa a solicitação e devolve um status HTTP e uma resposta JSON. O React converte essa resposta com `response.json()`, atualiza o estado com `setPosts` e mostra o resultado na tela.

O JSONPlaceholder é uma API de demonstração: ele simula a criação e devolve uma resposta com um ID, mas não persiste o novo registro em um banco de dados. Por isso, a publicação criada aparece na tela durante a sessão, mas desaparece quando a página é atualizada.

## Ciclo da requisição

Usuário preenche o formulário e clica em publicar → React executa `fetch` → a API recebe o endpoint e o método POST → o servidor responde com status e JSON → React converte a resposta → o estado é atualizado → a tela apresenta a publicação e a mensagem de confirmação.
