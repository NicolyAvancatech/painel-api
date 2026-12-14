# Painel de Publicações

Projeto desenvolvido com React, TypeScript e Vite para praticar requisições HTTP usando a API JSONPlaceholder.

## GET e POST

GET é utilizado para consultar informações de uma API. POST é utilizado para enviar dados, normalmente para criar um registro. Neste projeto, o formulário React controla os campos, transforma os dados em JSON com `JSON.stringify` e envia uma requisição POST usando `fetch`. A API recebe a rota, processa a solicitação e devolve um status HTTP e uma resposta JSON. O React converte essa resposta com `response.json()`, atualiza o estado com `setPosts` e mostra o resultado na tela.
