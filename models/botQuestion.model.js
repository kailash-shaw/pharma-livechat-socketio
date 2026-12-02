module.exports = ( sequelize, Sequelize ) => {

    const BotQuestion = sequelize.define( "bot_questions", {
        name: {
            type: Sequelize.STRING
        },
        serial_number: {
            type: Sequelize.INTEGER
        },

    }, {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        // indexes: [ {

        //     fields: [
        //         'name',
        //     ]
        // } ]
    } );


    return BotQuestion;

};