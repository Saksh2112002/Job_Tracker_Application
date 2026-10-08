const registerMiddleware = (req,res,next) =>{
const { username, email, password } = req.body;

if ( !username || !email || !password) {
    return res.status(400).send({
       message: "Username and email are required"
    });
}

next();

};

module.exports = registerMiddleware;

