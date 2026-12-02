module.exports = ( sequelize, Sequelize ) => {

    const AssignedAgents = sequelize.define( "assigned_agents", {
        agent_id: {
            type: Sequelize.BIGINT
        },
        channel_id: {
            type: Sequelize.BIGINT
        },
         agent_sessions: {
            type: Sequelize.INTEGER
        },
        
        department_id: {
            type: Sequelize.BIGINT
        }, 
        user_id: {
            type: Sequelize.BIGINT
        },
        notification_read: {
            type: Sequelize.BOOLEAN,
            defaultValue:false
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


    return AssignedAgents;

};