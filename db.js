const mysql = require('mysql2');


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',    
    password: 'alunolab',     
    database: 'use_cpf',
    port: 3303
});


db.connect(err => {
    if (err) {
        console.error("Erro ao conectar ao banco:", err.message);
        return;
    }
    console.log("Conectado ao banco de dados com sucesso!");
});


module.exports = db;