// check username, password in post
// if exists create new JWT
// send back 
// auth only based on request
const { StatusCodes } = require('http-status-codes')
const { BadRequest } = require('../errors/')
const jwt = require('jsonwebtoken')


const login = async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        throw new BadRequest("Please provide data")
    }
    const id = new Date().getDate()
    //payload, secret, options
    const token = jwt.sign(
        {
            id,
            username
        },
        process.env.JWT_SECRET,
        { expiresIn: '30d' }

    )

    res.status(200).json({ msg: "user created", token })
}

const dashboard = async (req, res) => {
    console.log("dash")
    const { user } = req
    const ln = Math.floor(Math.random() * 100)
    res.status(StatusCodes.OK).json({ msg: `hello, ${user.username}`, secret: `here is your data ${ln}` })

}

module.exports = {
    login,
    dashboard
}