import { Router } from 'express';
import { authenticateToken } from '../auth/jwtMiddleware.js';

const router = Router();

router.get('/profile', authenticateToken, (req, res) => {
  res.json({
    message: 'Welcome to Lovinity B2B Platform!',
    internal_user_id: req.user.internalUserId,
    partner_id: req.user.partnerId,
    timestamp: Date.now(),
  });
});

router.get('/dashboard', authenticateToken, (req, res) => {
  res.json({
    message: 'Protected Dashboard Data',
    user_id: req.user.internalUserId,
    partner_id: req.user.partnerId,
  });
});

export default router;
