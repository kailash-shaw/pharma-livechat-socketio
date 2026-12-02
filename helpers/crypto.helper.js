const crypto = require( 'crypto' );

exports.decrypt = ( text ) => {
    var mykey = crypto.createDecipher( 'aes-128-cbc', 'growthsayer_kailash' );
    var mystr = mykey.update( text, 'hex', 'utf8' )
    mystr += mykey.final( 'utf8' );

    return mystr;
};
exports.encrypt = ( text ) => {
    var mykey = crypto.createCipher( 'aes-128-cbc', 'growthsayer_kailash' );
    var mystr = mykey.update( text, 'utf8', 'hex' )
    mystr += mykey.final( 'hex' );
    return mystr;
}