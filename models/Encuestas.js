// imports
import { Sequelize } from "sequelize";
import db from "../config/db.js";


export const Encuestas = db.define('encuestas_satisfaccion', {
    nombre: {
        type: Sequelize.STRING
    },
    correo: {
        type: Sequelize.STRING
    },
    calificacion: {
        type: Sequelize.TINYINT
    },
    comentarios: {
        type: Sequelize.STRING
    },
    created_at: {
        type: Sequelize.DATE
    },
    codigo_kiwi: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'KW-2027'
    }
}, {
    tableName: 'encuestas_satisfaccion',
    freezeTableName: true,  //Evita pluralizar la tabla
    timestamps: false
});
