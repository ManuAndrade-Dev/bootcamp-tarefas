# Bootcamp Gerenciador de Tarefas

Projeto de exemplo para cadastro e gerenciamento de tarefas, conforme o desafio técnico de front-end Angular e back-end ASP.NET Core Web API.

## Objetivo

Criar um CRUD completo para a entidade `Tarefa`, com persistência em SQL Server e comunicação via API REST em JSON.

## Tecnologias utilizadas

- Front-end: Angular
- Back-end: ASP.NET Core Web API (C#)
- Banco de dados: SQL Server
- ORM: Entity Framework Core
- Comunicação: HTTP/REST com JSON

## Estrutura do repositório

- `backend/` - Código da API ASP.NET Core
- `frontend/` - Aplicação Angular

## Funcionalidades implementadas

- Listar todas as tarefas
- Buscar tarefa por ID
- Criar nova tarefa
- Atualizar tarefa existente
- Excluir tarefa
- Formulário de criação e edição
- Filtro de tarefas por status
- Validação simples no formulário
- Mensagens de sucesso e erro

## Estrutura da entidade `Tarefa`

- `Id` (int) - gerado automaticamente
- `Titulo` (string)
- `Descricao` (string)
- `Status` (string) - `Pendente` ou `Concluída`
- `DataCriacao` (DateTime)

## Como executar

### 1. Executar o backend

1. Abra o terminal em `backend`
2. Verifique a string de conexão em `appsettings.json`

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=GerenciadorTarefasDb;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

3. Instale as dependências e execute:

```bash
dotnet restore
dotnet run
```

A API será iniciada em `https://localhost:5001` e `http://localhost:5000`.

### 2. Executar o frontend

1. Abra o terminal em `frontend`
2. Instale as dependências e execute:

```bash
npm install
npm start
```

A aplicação Angular será iniciada em `http://localhost:4200`.

## Endpoints da API

- `GET /api/tarefas` - lista todas as tarefas
- `GET /api/tarefas/{id}` - busca tarefa por ID
- `POST /api/tarefas` - cria nova tarefa
- `PUT /api/tarefas/{id}` - atualiza tarefa
- `DELETE /api/tarefas/{id}` - exclui tarefa

## Observações importantes

- A API habilita CORS para permitir chamadas do frontend em `http://localhost:4200`
- O frontend consome a API em `http://localhost:5000/api/tarefas`
- Ajuste a string de conexão se o seu SQL Server usar outro servidor, instância ou método de autenticação
- O projeto foi criado em pasta separada: `/Users/eas/bootcamp-tarefas`

## Conferência

Abra o arquivo local:

`file:///Users/eas/bootcamp-tarefas/README.md`

Ou acesse a pasta em VS Code:

`/Users/eas/bootcamp-tarefas`
