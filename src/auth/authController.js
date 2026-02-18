import { Router } from 'express';
import jwtService from './jwtService.js';
import { randomUUID } from 'crypto';

const router = Router();

router.post('/create-token', (req, res) => {
  try {
    const internalUserId = randomUUID();
    const partnerId = randomUUID();
    const token = jwtService.createToken(internalUserId, partnerId);
    res.json({
      token,
      tokenType: 'Bearer',
      expiresIn: jwtService.getExpirationTime(),
      internal_user_id: internalUserId,
      partner_id: partnerId,
      message: 'Token created successfully',
    });
  } catch (error) {
    res.status(500).json({ error: 'Token creation failed', message: error.message });
  }
});

export default router;
