require('dotenv').config();

const mysql = require('mysql2/promise');

async function main() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT
    });

    console.log('Conectado ao mysql com sucesso!');

    const [rows] = await connection.execute(
        'SELECT * FROM CLIENTES'
    );

    console.log(rows);

    await connection.end();
}

main().catch((err) => {
    console.error('Erro:', err.message);
});