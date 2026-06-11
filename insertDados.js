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
);

connection.query('select * from usuarios', (err, results) =>{
    if (err) throw err;
    console.log(results);
});

connection.query(
    'UPDATE usuarios SET nome = ? WHERE id = ?', ['Carlos', 1],
    (err) =>{
        if(err) throw err;
        console.log('Usuário atualizado com sucesso!');
    }
);

connection.query(
    'DELETE FROM usuarios WHERE id = ?', [1],
    (err) => {
        if (err) throw err;
        console.log('Usuario excluído com sucesso!');
    }
)