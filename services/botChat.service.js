const db = require( "../models" );
const sequelize = db.sequelize;
const Chat = db.chats;
const AssignedAgent = db.assignedAgent;
const BotQuestion = db.botQuestion;
const Online = db.online;
const Op = db.Sequelize.Op;

/*
exports.addChat = async ( data ) => {
    Chat.create( {
        user_id: data.user_id,
        channel_id: data.chanelId,
        department_id: data.departmentId,
        message: data.text,
        message_type: data.message_type
    } ).then( chat => {
        console.log( "The chat added successfully." );
    } ).catch( err => {
        console.log( err );
    } );
};*/


exports.addChat = async ( data ) => new Promise( async ( resolve, reject ) => {

    console.log( 'data', data );
    Chat.create( {
        user_id: data.userId,
        channel_id: data.chanelId,
        department_id: data.departmentId,
        message: data.text,
        message_type: data.message_type
    } ).then( async data => {
        let allData = await data;
        return resolve( allData );
    } ).catch( err => {
        let msg = `faild to insert chat msg : ${err.message}`;
        return reject( msg );
    } );
} );

/***:- want to transfer service -:***/
exports.transferTo = async ( data ) => new Promise( async ( resolve, reject ) => {

    console.log( 'data', data );
    Chat.create( {
        user_id: data.userId,
        channel_id: data.chanelId,
        department_id: data.departmentId,
        // message: data.text,
        description: data.description,
        message_type: data.message_type
    } ).then( async res => {
        let allData = await res;
        let dd = await unassignAgentFromChat( data );
        console.log( 'dd', dd );
        return resolve( allData );
    } ).catch( err => {
        let msg = `faild to insert chat msg : ${err.message}`;
        return reject( msg );
    } );
} );



/***:- agent want to chat end service -:***/
exports.agentChatEnd = async ( data ) => new Promise( async ( resolve, reject ) => {
    await unassignAgentFromChat( data ).then( async res => {
        let allData = await res;
        return resolve( allData );
    } ).catch( err => {
        let msg = `faild to unassign agent from chat chat : ${err.message}`;
        return reject( msg );
    } );
} );


/***:- user want to chat end service -:***/
exports.userChatEnd = async ( data ) => new Promise( async ( resolve, reject ) => {
    await unassignUserFromChat( data ).then( async res => {
        let allData = await res;
        return resolve( allData );
    } ).catch( err => {
        let msg = `faild to unassign agent from chat chat : ${err.message}`;
        return reject( msg );
    } );
} );






/***:- want to unassign from the current department -:***/
const unassignUserFromChat = async ( data ) => new Promise( async ( resolve, reject ) => {


    /***:-find online sessions-:****/
    await AssignedAgent.findOne( {
        where: {
            user_id: data.userId,
            channel_id: data.chanelId,
            department_id: data.departmentId
        },
        raw: true
    } ).then( async assignedAgentData => {

        await AssignedAgent.destroy( {
            where: {
                agent_id: assignedAgentData.agent_id,
                user_id: data.userId,
                channel_id: data.chanelId,
                department_id: data.departmentId,
            }
        } ).then( async dd => {

            //let allData = await data;



            /***:-find online sessions-:****/
            await Online.findOne( {
                where: {
                    sessions: {
                        [ Op.gt ]: 0
                    },
                    agent_id: assignedAgentData.agent_id,
                    department_id: data.departmentId,
                },
                raw: true
            } ).then( async onlineData => {


                if ( onlineData ) {
                    /***:- reduce online sessions-:****/
                    await Online.update( {
                        sessions: onlineData.sessions - 1
                    }, {
                        where: {
                            id: {
                                [ Op.eq ]: onlineData.id
                            },
                        }
                    } ).then( async data => {
                        return resolve( 'unassigned successfully.' );
                    } ).catch( err => {

                        let msg = `online session ecreament error: ${err.message}`;
                        console.log( 'online error', msg );
                        return reject( msg );
                    } );
                } else {
                    console.log( 'Online agent not found.' );
                    return resolve( 'Online agent not found.' );
                }


            } ).catch( err => {

                let msg = `online session find error: ${err.message}`;
                console.log( 'online error', msg );
                return reject( msg );
            } );




        } ).catch( err => {

            let msg = `aggent unassign failed: ${err.message}`;

            console.log( 'unassigned error', msg );
            return reject( msg );
        } );

        return resolve( 'unassigned successfully.' );


    } ).catch( err => {
        let msg = `AssignedAgent find error: ${err.message}`;
        return reject( msg );
    } );


} );



/***:- want to unassign from the current department -:***/
const unassignAgentFromChat = async ( data ) => new Promise( async ( resolve, reject ) => {

    console.log( 'data', data );
    await AssignedAgent.destroy( {
        where: {
            agent_id: data.userId,
            user_id: data.transfer_user_id,
            channel_id: data.chanelId,
            department_id: data.departmentId,
        }
    } ).then( async AssignedAgentData => {

        //let allData = await data;



        /***:-find online sessions-:****/
        await Online.findOne( {
            where: {
                sessions: {
                    [ Op.gt ]: 0
                },
                agent_id: data.userId,
                department_id: data.departmentId,
            },
            raw: true
        } ).then( async onlineData => {


            if ( onlineData ) {
                /***:- reduce online sessions-:****/
                await Online.update( {
                    sessions: onlineData.sessions - 1
                }, {
                    where: {
                        id: {
                            [ Op.eq ]: onlineData.id
                        },
                    }
                } ).then( async data => {
                    return resolve( 'unassigned successfully.' );
                } ).catch( err => {

                    let msg = `online session ecreament error: ${err.message}`;
                    console.log( 'online error', msg );
                    return reject( msg );
                } );
            } else {
                console.log( 'Online agent not found.' );
                return resolve( 'Online agent not found.' );
            }


        } ).catch( err => {

            let msg = `online session find error: ${err.message}`;
            console.log( 'online error', msg );
            return reject( msg );
        } );




    } ).catch( err => {

        let msg = `aggent unassign failed: ${err.message}`;

        console.log( 'unassigned error', msg );
        return reject( msg );
    } );
} );



exports.updateUserChat = async ( data ) => new Promise( async ( resolve, reject ) => {

    console.log( 'data', data );
    Chat.update( {
        user_id: data.userId
    }, {
        where: {
            department_id: 1,
            user_id: 0,
            channel_id: data.chanelId,
        },
    } ).then( async data => {
        let allData = await data;
        return resolve( allData );
    } ).catch( err => {
        let msg = `faild to insert chat msg : ${err.message}`;
        return reject( msg );
    } );
} );






exports.getChatLog = async ( departmentId = [], channelId ) => new Promise( async ( resolve, reject ) => {

    await db.sequelize.query( "SELECT chats.*, users.profile_image as user_profile_image, agents.profile_image as agent_profile_image  FROM `chats` left JOIN users ON users.id=chats.user_id and chats.message_type='user' left JOIN agents ON agents.id=chats.user_id and chats.message_type !='user' where chats.channel_id=:channel_id and chats.message IS NOT NULL and chats.department_id in (:department_id)",

        {
            replacements: {
                department_id: departmentId,
                channel_id: channelId
            },
            type: db.sequelize.QueryTypes.SELECT
        }

    ).then( async data => {
        let allData = await data;
        return resolve( allData );
    } ).catch( err => {
        let msg = `getChatLog fetch error : ${err.message}`;
        return reject( msg );
    } );

    /*Chat.findAll( {
        where: {
            department_id: {
                [ Op.in ]: departmentId
            },
            channel_id: {
                [ Op.eq ]: channelId
            },
            message: {
                [ Op.ne ]: null
            }
        },
        order: [
            [ "id", "ASC" ],
        ],
        raw: true,
    } ).then( async data => {
        let allData = await data;
        return resolve( allData );
    } ).catch( err => {
        let msg = `getChatLog fetch error : ${err.message}`;
        return reject( msg );
    } );*/
} );


exports.getQuestionByNumber = async ( questNumber = 0 ) => new Promise( async ( resolve, reject ) => {
    await BotQuestion.findOne( {
        where: {
            serial_number: {
                [ Op.eq ]: questNumber
            }
        },
        raw: true,
    } ).then( async quest => {
        let data = await quest;
        return resolve( data.name );
    } ).catch( err => {
        let msg = `question list fetch error : ${err.message}`;
        return reject( msg );
    } );
} );
exports.getQuestionCount = async ( questNumber = 0 ) => new Promise( async ( resolve, reject ) => {
    await BotQuestion.count( {
        where: {
            serial_number: {
                [ Op.gt ]: questNumber
            }
        },

    } ).then( async quest => {
        let data = await quest;
        return resolve( data );
    } ).catch( err => {
        let msg = `question count error : ${err.message}`;
        return reject( msg );
    } );
} );





/***:- user want to chat end service -:***/
exports.updateUnreadNotification = async ( data ) => new Promise( async ( resolve, reject ) => {
    /***:- reduce online sessions-:****/

    let q = {
        agent_id: data.agentId,
        user_id: data.userId,
        channel_id: data.chanelId,
        department_id: data.departmentId,
    };

    console.log( q );
    await AssignedAgent.update( {
        notification_read: true
    }, {
        where: q
    } ).then( async updateData => {
        let h = await updateData;
        console.log( 'updateData', h );
        return resolve( 'update notification successfully.' );
    } ).catch( err => {

        let msg = `online session ecreament error: ${err.message}`;
        console.log( 'online error', msg );
        return reject( msg );
    } );
} );