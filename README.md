# Exemplo de SQLite com Node.js e Express

Exemplo curto de uso do **SQLite** em um servidor HTTP com **Node.js** e **Express**.  
Criado para estudar como **ORMs** funcionam por baixo dos panos e como aplicar o **padrão Repository**.

## Tecnologias

- **Node.js** & **pnpm**
- **Express** & **SQLite**

## Documentação da API

### `GET /`
Lista todos os registros da tabela `produtos` armazenados no SQLite.

### `GET /add?nome=&preco=`
Insere um novo produto na tabela `produtos` e redireciona para `GET /` para exibir a lista atualizada com o novo item.

## Considerações e dúvidas de estudo

1. **Relação com o padrão Repository:** as queries SQL ficam soltas direto nas rotas. Em um Repository, você isola essas operações de leitura/escrita em uma classe ou módulo, deixando as rotas apenas para HTTP e facilitando trocar o SQLite por outro banco ou ORM depois.
2. **Biblioteca padrão do Node.js para MySQL / MariaDB:** o Node.js não traz um driver nativo embutido para MySQL ou MariaDB na biblioteca padrão (ao contrário do módulo `node:sqlite`, que existe no Node moderno). Na prática, utiliza-se pacotes externos como `mysql2` (ou `mariadb`).
3. **Interface unificada tipo PDO (do PHP):** o Node.js não tem uma abstração oficial idêntica ao PDO na *standard library*. O que mais se aproxima desse papel no ecossistema são query builders e ORMs (como **Knex**, **Prisma**, **Drizzle** ou **TypeORM**) ou wrappers próprios que padronizam métodos como `query` e `execute`.
4. **CRUD incompleto:** preguiça