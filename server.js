import express from "express";

import db from "./db.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.get("/", (_, res) => {
    // Mostrar lista de produtos
    res.json(db.getProdutos());
});

app.get("/add", (req, res) => {
    // Cadastra um novo produto na tabela produtos
    const produto = {
        nome: req.query.nome,
        preco: parseFloat(req.query.preco)
    };

    db.addProduto(produto);

    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`> [EXPRESS] Ouvindo em http://0.0.0.0:${PORT}`);
});