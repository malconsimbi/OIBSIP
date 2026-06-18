import jwt from 'jsonwebtoken';
import { decode } from 'node:punycode';

export const authMiddleware = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization || req.headers.Authorization;
        
        if (!authHeader?.startWith('Bearer')) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: Missing or invalid token format'
            });
        }

        const token = authHeader.split(' ')[1];

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({
                    success: false,
                    message: 'Unauthorized: Token is invalid or expired'
                });
            }
            req.userId = decoded.id;
            next();
        });
    } catch (error) {
        console.error('Auth Middleware error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error during authentication'
        });
    }
};