const express = require("express");
const cors = require("cors");

const app = express();
const API_KEY = "1cb5f5f8";

app.use(cors());
app.use(express.json());

// "Banco de dados" em memória
let meusFavoritos = [];

// 1. [GET] - BUSCAR FILMES (OMDB)
app.get("/buscar/:filme", async (req, res) => {
    const filme = req.params.filme;
    try {
        const resposta = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${filme}`);
        const dados = await resposta.json();
        res.json(dados);
    } catch (erro) {
        console.error("Erro na API externa:", erro);
        res.status(500).json({ erro: "Erro ao buscar dados na OMDB" });
    }
});

// 2. [GET] - LISTAR FAVORITOS
app.get("/favoritos", (req, res) => {
    res.json(meusFavoritos);
});

// 3. [POST] - ADICIONAR FAVORITO
app.post("/favoritos", (req, res) => {
    const { titulo, poster } = req.body;

    const novoFavorito = {
        id: Date.now(), 
        titulo,
        poster,
        nota: 0 
    };

    meusFavoritos.push(novoFavorito);
    console.log("Adicionado:", titulo);
    res.status(201).json(novoFavorito);
});

// 4. [PUT] - ATUALIZAR NOTA
app.put("/favoritos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { nota } = req.body;

    const filme = meusFavoritos.find(f => f.id === id);

    if (filme) {
        filme.nota = nota;
        res.json({ mensagem: "Nota atualizada!", filme });
    } else {
        res.status(404).json({ erro: "Filme não encontrado" });
    }
});

// 5. [DELETE] - REMOVER FAVORITO
app.delete("/favoritos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    
    const inicialTamanho = meusFavoritos.length;
    meusFavoritos = meusFavoritos.filter(f => f.id !== id);

    if (meusFavoritos.length < inicialTamanho) {
        res.json({ mensagem: "Filme removido com sucesso!" });
    } else {
        res.status(404).json({ erro: "Filme não encontrado" });
    }
});

// INICIAR SERVIDOR
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`==========================================`);
    console.log(`   HBO SENAI API - RODANDO NA PORTA ${PORT}  `);
    console.log(`   http://localhost:${PORT}                 `);
    console.log(`==========================================`);
});