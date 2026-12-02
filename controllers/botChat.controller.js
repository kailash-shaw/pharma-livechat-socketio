var moment = require( 'moment' );
const {
    addChat,
    getChatLog,
    getQuestionByNumber,
    getQuestionCount,

    updateUserChat
} = require( '../services/botChat.service' );
module.exports.chat = async function ( botChat, socket ) {
    var clientInfo = {};
    var chanelId = '';


    // Sends current users to provided socket
    function sendCurrentUsers( socket ) {
        var info = clientInfo[ socket.id ];
        var users = [];

        if ( typeof info === 'undefined' ) {
            return;
        }

        Object.keys( clientInfo ).forEach( function ( socketId ) {
            var userInfo = clientInfo[ socketId ];

            if ( info.room === userInfo.room ) {
                users.push( userInfo.name );
            }
        } );

        socket.emit( 'message', {
            name: 'System',
            text: 'Current Users: ' + users.join( ', ' ),
            timestamp: moment().valueOf()
        } )
    }

    //When a user disconnects from a room
    socket.on( 'disconnect', function () {
        var userData = clientInfo[ socket.id ];
        if ( typeof userData !== 'undefined' ) {
            socket.leave( userData.room );
            botChat.to( userData.room ).emit( 'message', {
                name: 'System',
                text: userData.name + ' has left!',
                timestamp: moment().valueOf()
            } );

            delete clientInfo[ socket.id ];
        }
    } );

    socket.on( 'joinRoom', function ( req ) {


        /***:- Comment -:***/
        console.log( 'joinRoom', req );
        chanelId = req.chanelId;
        clientInfo[ socket.id ] = req;

        console.log( 'clientInfo', clientInfo );
        socket.join( req.room );

        socket.broadcast.to( req.room ).emit( 'message', {
            name: 'System',
            text: req.name + ' has joined!',
            timestamp: moment().valueOf()
        } );

    } );


    // var x = 0;
    socket.on( 'message', async function ( message ) {
        console.log( 'Message Received: ' + JSON.stringify( message ) );

        if ( message.text === '@currentUsers' ) {

            sendCurrentUsers( socket );

        } else {
            message.timestamp = moment().valueOf();
            await addChat( message );
            //botChat.to( clientInfo[ socket.id ].room ).emit( 'message', message ) //sends to everyone including sender

            var textMsg = '';
            x = parseInt( message.bot_quest_no );

            var count = await getQuestionCount();

            console.log( 'count', count );

            //process.kill( 11 );
            /*if ( x == 1 ) {
                textMsg = await getQuestionByNumber( 2 );
            } else if ( x == 2 ) {
                textMsg = await getQuestionByNumber( 3 );
            } else if ( x == 3 ) {
                textMsg = await getQuestionByNumber( 4 );
            } else if ( x == 4 ) {
                textMsg = await getQuestionByNumber( 5 );
            }*/



            if ( x >= count ) {
                console.log( typeof message.userId, message.userId == 0 );
                if ( message.userId == 0 ) {
                    textMsg = `<a href="${process.env.SERVER_PATH}/user/login?type=guestLogin">Thank you! Please click here to be routed to an agent.</a>`;
                } else {
                    textMsg = `<a href="${process.env.SERVER_PATH}/user-login" target="_blank">Please wait our technician will join soon.</a>`;

                    // You are now transferred to our technician .

                    var chatData = {
                        departmentId: message.departmentId,
                        bot_quest_no: x + 1,
                        chanelId: message.chanelId,
                        // userId: message.userId,
                        name: "System",
                        text: 'You are now being transferred to technician',
                        message_type: 'bot',
                        timestamp: moment().valueOf(),

                    };

                    socket.emit( 'message', chatData );

                    socket.emit( 'loginCheck', {
                        departmentId: message.departmentId,
                        bot_quest_no: x + 1,
                        chanelId: message.chanelId,
                        name: "System",
                        text: textMsg,
                        message_type: 'bot',
                        timestamp: moment().valueOf(),
                    } );
                    return;
                }


            } else {
                textMsg = await getQuestionByNumber( x + 1 );
            }

            console.log( 'message', message );

            var chatData = {
                departmentId: message.departmentId,
                bot_quest_no: x + 1,
                chanelId: message.chanelId,
                // userId: message.userId,
                name: "System",
                text: textMsg,
                message_type: 'bot',
                timestamp: moment().valueOf(),

            };
            await addChat( chatData );
            if ( message.departmentId == 1 ) {
                setTimeout( () => {
                    socket.emit( 'message', chatData );
                }, 1000 );
            } else {
                botChat.to( clientInfo[ socket.id ].room ).emit( 'message', chatData )
            }
            // 

            x++;


            //socket.broadcast.emit('message', message); //sends to everyone but the sender
        }

    } );


    socket.on( 'allMsg', async function ( message ) {
        console.log( 'allMsg' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            let chatLog = await getChatLog( [ 1 ], message.chanelId );
            socket.emit( 'allMsg', chatLog );
        }

    } );



    /***:- not required now -:***/
    socket.on( 'guestLogin', async function ( message ) {
        console.log( 'guestLogin' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            textMsg = await getQuestionByNumber( 6 );
            bot_quest_no = parseInt( message.bot_quest_no ) + 1;
            var chatData = {
                departmentId: message.departmentId,
                bot_quest_no: bot_quest_no,
                chanelId: message.chanelId,
                // userId: message.userId,
                name: "System",
                text: textMsg,
                message_type: 'bot',
                timestamp: moment().valueOf(),

            };
            await addChat( chatData );
            await updateUserChat( message );



            socket.emit( 'loginCheck', chatData );
        }

    } );



    socket.on( 'welcomeMsg', async function ( message ) {
        console.log( 'welcomeMsg' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            var quest0 = await getQuestionByNumber( 0 );
            let time = moment().valueOf();

            var welcomeChatData = {
                name: "System",
                message_type: 'bot',
                bot_quest_no: 0,
                departmentId: message.departmentId,
                chanelId: message.chanelId,
                // userId: message.userId,
                text: quest0,
                timestamp: time
            };
            await addChat( welcomeChatData ).then( ( dd ) => {
                //console.log( 'dd', dd );
                socket.emit( 'message', welcomeChatData );
            } );

            /***:- checking for first question -:***/
            var count = await getQuestionCount();
            if ( count > 0 ) {
                var quest1 = await getQuestionByNumber( 1 );
                var chatData = {
                    name: "System",
                    message_type: 'bot',
                    bot_quest_no: 1,
                    departmentId: message.departmentId,
                    chanelId: message.chanelId,
                    // userId: message.userId,
                    text: quest1,
                    timestamp: time
                };
                await addChat( chatData );
                socket.emit( 'message', chatData );
            } else {

                /***:- direct transfer to technician -:***/
                console.log( typeof message.userId, message.userId == 0 );
                if ( message.userId == 0 ) {
                    textMsg = `<a href="${process.env.SERVER_PATH}/user/login?type=guestLogin">Thank you! Please click here to be routed to an agent.</a>`;
                } else {
                    textMsg = `<a href="${process.env.SERVER_PATH}/user-login" target="_blank">Please wait our technician will join soon.</a>`;

                    // You are now transferred to our technician .

                    var chatData = {
                        departmentId: message.departmentId,
                        bot_quest_no: 1,
                        chanelId: message.chanelId,
                        // userId: message.userId,
                        name: "System",
                        text: 'You are now being transferred to technician',
                        message_type: 'bot',
                        timestamp: moment().valueOf(),

                    };

                    socket.emit( 'message', chatData );

                    setTimeout( () => {
                        socket.emit( 'loginCheck', {
                            departmentId: message.departmentId,
                            bot_quest_no: 1,
                            chanelId: message.chanelId,
                            name: "System",
                            text: textMsg,
                            message_type: 'bot',
                            timestamp: moment().valueOf(),
                        } );
                    }, 2000 );
                    return;
                }
            }
        }

    } );



    /* if ( x == 0 ) {

         console.log( '55555555555555555555555555555555555555555', x );
         console.log( 'chanelId', chanelId );
         var quest0 = await getQuestionByNumber( 0 );

         console.log( 'quest0', quest0 );
         socket.emit( 'message', {
             name: "System",
             text: quest0,
             timestamp: moment().valueOf()
         } );

         let quest1 = await getQuestionByNumber( 1 );
         let time = moment().valueOf();
         var chatData = {
             department_id: 1,
             bot_quest_no: x + 1,
             chanel_id: chanelId,
             name: "System",
             text: quest1,
             message_type: 'bot',
             timestamp: time,

         };
         await addChat( chatData );
         socket.emit( 'message', chatData );

         x++;
     }*/

}