const JWT  = require('jsonwebtoken');
const secret = 'tarun@101#1211';


function createTokenForUser(user){
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageUrl: user.profileImageUrl,
        role: user.role
    }

    const token = JWT.sign(payload, secret);
    return token; 
}

function verifiedToken (token){
    const payload = JWT.verify(token, secret);
    return payload;

}


module.exports = {
    createTokenForUser,
    verifiedToken
}