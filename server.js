const express = require('express');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const db = require('./db'); 

const app = express();
app.use(bodyParser.json());

app.post('/cpf', async (req, res) => {
    const { cpf } = req.body;

    if (!cpf) return res.status(400).send("CPF é obrigatório.");

    try {
        const salt = await bcrypt.genSalt(10);
        const cpfCriptografado = await bcrypt.hash(cpf, salt);

        const sql = "INSERT INTO usuarios (cpf) VALUES (?)";

        db.query(sql, [cpfCriptografado], (err, result) => {
            if (err) return res.status(500).send(err);
            res.status(201).send("CPF salvo com segurança!");
        });
    } catch (error) {
        res.status(500).send("Erro no servidor.");
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});