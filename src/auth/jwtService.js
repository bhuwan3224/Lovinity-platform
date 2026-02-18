import jwt from 'jsonwebtoken';
import { config } from '../config/security.js';

class JwtService {
  constructor() {
    this.secret = config.jwt.secret;
    this.expiresIn = config.jwt.expiresIn;
  }

  createToken(internalUserId, partnerId) {
    const payload = {
      internal_user_id: internalUserId,
      partner_id: partnerId,
      iat: Math.floor(Date.now() / 1000),
    };
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  validateToken(token) {
    try {
      return jwt.verify(token, this.secret);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  getExpirationTime() {
    return 45 * 60 * 1000;
  }
}

export default new JwtService();
