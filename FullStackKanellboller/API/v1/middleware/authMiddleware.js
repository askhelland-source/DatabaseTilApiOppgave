const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY;

if (!SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined in environment variables");
}


// Middleware for authentication JWT tokens 
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({error: 'Unauthorized or Access Token not found'});
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({error: 'Invalid access token'});
        }

        req.user = user;
        next();
    });
    
}


// Authorization 
function authorizeRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.Role)) {
            return res.status(403).json({error: 'Access denied'});
        }
        next();
    };
}

module.exports = { authenticateToken, authorizeRole };