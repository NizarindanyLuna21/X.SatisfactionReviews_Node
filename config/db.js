// Configuracion de base de datos

// imports
import { Sequelize } from "sequelize";

const db = new Sequelize('rateflow', 'root', 'cisco123.21', {
    host: 'localhost',
    port: '3306',
    dialect: 'mysql',
    define: {
        timestamps: false
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    // operatorsAliases: false
});

export default db;