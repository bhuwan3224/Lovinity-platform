import jwtService from './jwtService.js';

export const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized', message: 'No token provided' });
    }
    const decoded = jwtService.validateToken(token);
    req.user = {
      internalUserId: decoded.internal_user_id,
      partnerId: decoded.partner_id,
      iat: decoded.iat,
      exp: decoded.exp,
    };
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Unauthorized', message: error.message });
  }
};
