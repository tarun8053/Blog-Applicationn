const { verifiedToken } = require('../services/authentication');
const { user: User } = require('../models/user');

function checkForAuthenticationCookies(cookieToken) {
  return async (req, res, next) => {
    const tokenCookieValue = req.cookies[cookieToken];

    if (!tokenCookieValue) {
      return next();
    }

    try {
      const userPayload = verifiedToken(tokenCookieValue);
      const fullUser = await User.findById(userPayload._id);
      req.user = fullUser || userPayload;
    } catch (error) {
      req.user = null;
    }

    return next();
  };
}

module.exports = {
  checkForAuthenticationCookies
};
