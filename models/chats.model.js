module.exports = ( sequelize, Sequelize ) => {

    const Chat = sequelize.define( "chats", {

        department_id: {
            type: Sequelize.INTEGER.UNSIGNED,
            allowNull: false

        },
        channel_id: {

            type: Sequelize.BIGINT( 20 ),
            allowNull: false

        },
        user_id: {

            type: Sequelize.INTEGER.UNSIGNED

        },

        message: {

            type: Sequelize.STRING

        },
        message_type: {

            type: Sequelize.STRING,

        },

        description: {

            type: Sequelize.STRING

        },

    }, {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        // indexes: [ {
        //     fields: [
        //         'department_id', 'channel_id','user_id', 'message'
        //         ]
        // } ]
    } );


    return Chat;

};