require( 'dotenv' ).config();
var PORT = process.env.PORT || 3005;
var express = require( 'express' );
var app = express();
var http = require( 'http' ).Server( app );
//var io = require( 'socket.io' )( http );

const io = require( 'socket.io' )( http, {
    cors: {
        origin: process.env.URL,
        methods: [ "GET", "POST" ],
        credentials: false,
        transports: [ 'websocket', 'polling' ],
    },
    allowEIO3: true
} );
var moment = require( 'moment' );
const chatController = require( './controllers/chats.controller' );
const botChatController = require( './controllers/botChat.controller' );
const technicianController = require( './controllers/technicianChat.controller' );
app.use( express.static( __dirname + '/public' ) );

const db = require( "./models" );
//db.sequelize.sync();

// chatController.chat( io, socket );


var botChat = io.of( 'bot' );
botChat.on( 'connection', function ( socket ) {
    console.log( "User connected via socket.io!" );
    botChatController.chat( botChat, socket );
} );

var technicianChat = io.of( 'technician' );
technicianChat.on( 'connection', function ( socket ) {
    console.log( "technician connected via socket.io!" );
    technicianController.chat( technicianChat, socket );
} );

var doctorChat = io.of( 'doctors' );
doctorChat.on( 'connection', function ( socket ) {
    console.log( "technician connected via socket.io!" );
    technicianController.chat( doctorChat, socket );
} );


var physicianChat = io.of( 'physician' );
physicianChat.on( 'connection', function ( socket ) {
    console.log( "technician connected via socket.io!" );
    technicianController.chat( physicianChat, socket );
} );

var physicianChat = io.of( 'pharmacist' );
physicianChat.on( 'connection', function ( socket ) {
    console.log( "technician connected via socket.io!" );
    technicianController.chat( physicianChat, socket );
} );



http.listen( PORT, function () {
    console.log( "Server started on port " + PORT );
} );