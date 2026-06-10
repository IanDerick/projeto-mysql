const connection = require('.');

require('dotenv').config();

const usuario = {nome: "Ian", email: "ian@gmail.com"};

connection.query(
    'INSERT INTO usuarios (nome, email) values (?, ?)', [usuario.nome, usuario.email],
    (err) => {
        if (err) {
            console.error('Erro ao inserir dados: ', err);
            return;
        }
        console.log('Usuario inserido com sucesso');
    }
)