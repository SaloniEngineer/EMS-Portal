const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Authorization header missing"
        });
    }

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Bearer token required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "your_super_secret_key");

        req.user = decoded;

        next();

    } catch (err) {

        return res.status(403).json({
            message: "Invalid Token",
            error: err.message
        });

    }
};

module.exports = { authenticate };