import sqlite from "node:sqlite";
import path from "node:path";

// Definitivamente, não sei utilizar a biblioteca node:path -_-
const SQLITE_FILEPATH = path.resolve(path.dirname("."), "database.sqlite");

// Escreve e lê no banco de dados SQLite de forma síncrona, ou seja,
// bloqueante de IO
const conn = new sqlite.DatabaseSync(SQLITE_FILEPATH);

// É melhor separar em uma interface do que executar puro
// SQL junto com a lógica de negócio.

function getProdutos() {
    return new Array(conn.prepare(`
        SELECT * FROM produtos;    
    `).all());
}

function addProduto(produto) {
    const stmt = conn.prepare("INSERT INTO produtos(nome, preco) VALUES (?, ?);");
    stmt.run(produto.nome, produto.preco);
}

export default {
    getProdutos,
    addProduto
};