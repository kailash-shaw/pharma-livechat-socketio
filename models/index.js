const dbConfig = require( "../config/db.config.js" );

const Sequelize = require( "sequelize" );
const sequelize = new Sequelize( dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    operatorsAliases: false,

    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle
    }
} );

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.chats = require( "./chats.model" )( sequelize, Sequelize );
db.department = require( "./department.model" )( sequelize, Sequelize );
db.botQuestion = require( "./botQuestion.model" )( sequelize, Sequelize );
db.assignedAgent = require( "./assignedAgent.model" )( sequelize, Sequelize );

db.online = require( "./online.model" )( sequelize, Sequelize );

module.exports = db;