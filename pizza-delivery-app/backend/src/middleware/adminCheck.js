import User from '../models/User.js';

export const adminCheck = async (req, res, next) => {
    try{
        const user = await User.findById(req.userId).select('role').lean();

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: User no longer exists'
            });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Forbidden: Access denied. Admin privileges required.'
            });
        }

        next();
    } catch (error) {
        console.error('Admin Check error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error during admin check'
        });
    }
}