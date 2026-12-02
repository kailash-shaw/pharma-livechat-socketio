var moment = require( 'moment' );
const {
    addChat,
    getChatLog,
    getQuestionByNumber,
    transferTo,
    agentChatEnd,
    userChatEnd,
    updateUnreadNotification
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
            /*botChat.to( userData.room ).emit( 'message', {
                name: 'System',
                // text: userData.name + ' has left!',
                text: userData.message_type+' '+userData.name + ' has left!',
                image:userData.image,
                timestamp: moment().valueOf()
            } );*/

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

        
        /*socket.broadcast.to( req.chanelId ).emit( 'message', {
            name: 'System',
            text: req.message_type+' '+req.name + ' has joined!',
            image:req.image,
            timestamp: moment().valueOf()
        } );*/

    } );


    // var x = 0;
    socket.on( 'message', async function ( message ) {
        console.log( 'Message Received: ' + JSON.stringify( message ) );

        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            message.timestamp = moment().valueOf();
            await addChat( message );

            // socket.emit( 'message', message );
            // botChat.to( message.chanelId ).emit( 'message', message );
            socket.broadcast.to( message.chanelId ).emit( 'message', message );

        }

    } );


    socket.on( 'allMsg', async function ( message ) {
        console.log( 'allMsg' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            let chatLog = await getChatLog( [ 1, 2,3,4 ], message.chanelId )
            socket.emit( 'allMsg', chatLog );
        }

    } );

    socket.on( 'welcomeMsg', async function ( message ) {
        console.log( 'welcomeMsg' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {

            var quest0 = await getQuestionByNumber( 7 );
            let time = moment().valueOf();

            var welcomeChatData = {
                name: "System",
                message_type: 'bot',
                // bot_quest_no: 0,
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

            /*var quest1 = await getQuestionByNumber( 1 );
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
            await addChat( chatData );*/
            //socket.emit( 'message', chatData );
        }

    } );

    /***:-want to transfer-:**/

    socket.on( 'transferTo', async function ( message ) {
        console.log( 'transferTo' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {
            await transferTo( message ).then( ( dd ) => {
                // socket.emit( 'transferTo', message);
                socket.broadcast.to( message.chanelId ).emit( 'transferTo', message );
                // socket.emit( 'transferTo', message );
                // botChat.to( message.chanelId ).emit( 'message', message );
            } );
        }

    } );

    /***:- agent want to chat end-:**/

    socket.on( 'agentChatEnd', async function ( message ) {
        console.log( 'agentChatEnd' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {
            await agentChatEnd( message ).then( ( dd ) => {
                // socket.emit( 'transferTo', message);
                socket.broadcast.to( message.chanelId ).emit( 'agentChatEnd', message );
                // socket.emit( 'transferTo', message );
                // botChat.to( message.chanelId ).emit( 'message', message );
            } );
        }

    } );

    /***:- user want to chat end-:**/

    socket.on( 'userChatEnd', async function ( message ) {
        console.log( 'userChatEnd' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {
            await userChatEnd( message ).then( ( dd ) => {
                // socket.emit( 'transferTo', message);
                socket.broadcast.to( message.chanelId ).emit( 'userChatEnd', message );
                // socket.emit( 'transferTo', message );
                // botChat.to( message.chanelId ).emit( 'message', message );
            } );
        }

    } );

    /***:- update unread notifications -:**/

    socket.on( 'updateUnreadNotification', async function ( message ) {
        console.log( 'updateUnreadNotification' + JSON.stringify( message ) );
        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {
            await updateUnreadNotification( message ).then( ( dd ) => {
                console.log( 'updateUnreadNotification', dd );
            } );
        }

    } );

}