var moment = require( 'moment' );

module.exports.chat = function ( botChat, socket ) {
    var clientInfo = {};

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
        clientInfo[ socket.id ] = req;
        socket.join( req.room );
        socket.broadcast.to( req.room ).emit( 'message', {
            name: 'System',
            text: req.name + ' has joined!',
            timestamp: moment().valueOf()
        } );
    } );

    socket.on( 'message', function ( message ) {
        console.log( 'Message Received: ' + message.text );

        if ( message.text === '@currentUsers' ) {
            sendCurrentUsers( socket );
        } else {
            message.timestamp = moment().valueOf();

            botChat.to( clientInfo[ socket.id ].room ).emit( 'message', message ) //sends to everyone including sender

            //socket.broadcast.emit('message', message); //sends to everyone but the sender
        }

    } );

    socket.emit( 'message', {
        name: "System",
        text: 'Welcome to Sai\'s chat application',
        timestamp: moment().valueOf()
    } );
}