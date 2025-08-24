# Projeto Node.js: Fundamentos

Este projeto é uma API RESTful desenvolvida utilizando apenas bibliotecas nativas do Node.js, sem frameworks externos. O objetivo é praticar os fundamentos do Node, como manipulação de rotas, middlewares, persistência de dados e parsing de requisições.

## Rotas Disponíveis

-   `GET /users` — Lista todos os usuários cadastrados.
-   `POST /users` — Cria um novo usuário. Espera um JSON com os dados do usuário no corpo da requisição.
-   `PUT /users/:id` — Atualiza os dados de um usuário existente pelo `id`.
-   `DELETE /users/:id` — Remove um usuário pelo `id`.

### Exemplos de Uso das Rotas

**Criar usuário:**

```http
POST http://localhost:3333/users
Content-Type: application/json

{
    "name": "João Silva",
    "email": "joao@email.com"
}
```

**Listar usuários:**

```http
GET http://localhost:3333/users
```

**Atualizar usuário:**

```http
PUT http://localhost:3333/users/1
Content-Type: application/json

{
    "name": "João da Silva"
}
```

**Remover usuário:**

```http
DELETE http://localhost:3333/users/1
```

## Bibliotecas Nativas Utilizadas

-   `http`: Criação do servidor HTTP.
-   `fs`: Manipulação de arquivos para persistência dos dados.
-   `url`: Parseamento e manipulação de URLs.
-   `path`: Manipulação de caminhos de arquivos.
-   `querystring`: Extração e manipulação de parâmetros de query.

## Estratégia de Persistência de Dados

Os dados dos usuários são persistidos em um arquivo local chamado `database.json`. Todas as operações de leitura e escrita são feitas utilizando o módulo `fs` de forma síncrona ou assíncrona, garantindo que os dados sejam mantidos mesmo após o reinício do servidor.

## Organização do Projeto

-   `src/server.js`: Inicialização do servidor e configuração das rotas.
-   `src/routes.js`: Definição das rotas e seus handlers.
-   `src/database.js`: Lógica de leitura e escrita no arquivo de banco de dados.
-   `src/middlewares/`: Middlewares customizados, como parser de JSON.
-   `src/utils/`: Funções utilitárias para manipulação de rotas e parâmetros.

## Como Executar

1. Instale o Node.js (versão 22 ou superior recomendada).
2. Clone o repositório e navegue até a pasta do projeto.
3. Execute o servidor:
    ```fish
    node src/server.js
    ```
4. Utilize ferramentas como Insomnia, Postman ou o arquivo `requests.http` para testar as rotas.

### Dica: Testando com o REST Client do VS Code

Você pode instalar a extensão [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) no VS Code para testar as rotas diretamente pelo arquivo `requests.http` presente no projeto. Basta abrir o arquivo, clicar em "Send Request" acima de cada requisição e visualizar a resposta sem sair do editor.

---

Este projeto é um exercício prático para reforçar os conceitos fundamentais do Node.js sem dependências externas.
