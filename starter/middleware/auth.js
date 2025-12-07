const { unauth } = require('../errors')
const jwt = require('jsonwebtoken')
const auth = async (req, res, next) => {


    const authHeader = req.headers.authorization;
    if (!authHeader
        || !authHeader.startsWith('Bearer ')
    ) {
        throw new unauth("No Token provided")
    }
    const token = authHeader.split(' ')[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const { id, username } = decoded;
        req.user = { id, username };
        next();

    } catch (err) {
        throw new unauth("Not authorized to access")
    }


}

module.exports = auth