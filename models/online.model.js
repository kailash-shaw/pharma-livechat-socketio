module.exports = ( sequelize, Sequelize ) => {

    const Onlines = sequelize.define( "onlines", {
        agent_id: {
            type: Sequelize.BIGINT
        },
        department_id: {
            type: Sequelize.BIGINT
        }, 
        sessions: {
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


    return Onlines;

};