export function requireRole(...allowedRoles) {
    return function checkRole(req, res, next) {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access forbidden." });
        }

        return next();
    };
}
