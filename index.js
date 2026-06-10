require('dotenv').config();

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

connection.connect((err) =>{
    if (err) {
        console.error('Erro ao conectar ao mysql: ', err.message);
       return; 
    }

    console.log('Conectado ao MYSQL com sucesso!');
    
})

connection.query(
    'SELECT * FROM CLIENTES',
    (err, results) => {
        if (err) {
            console.error('Erro ao executar consulta: ', err);
            return;
        }
        console.log('Resultado: ', results);
        
        connection.end();
    }
)

module.exports = connection;