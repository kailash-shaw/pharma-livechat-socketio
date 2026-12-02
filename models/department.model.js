module.exports = ( sequelize, Sequelize ) => {

    const Department = sequelize.define( "departments", {

        name: {

            type: Sequelize.STRING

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


    return Department;

};