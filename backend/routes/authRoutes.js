import express from 'express';
import {
  registerUser,
  verifyOTP,
  setPassword,
  loginUser,
  resendOTP,
  getMe,
  getUserPublic
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js'; // Add this import

const router = express.Router();

// Authentication routes
router.post('/register', registerUser);
router.post('/verify-otp', verifyOTP);
router.post('/set-password', setPassword);
router.post('/login', loginUser);
router.post('/resend-otp', resendOTP);
router.get('/me', authenticateToken, getMe); // Add middleware here
router.get('/public/:userId', getUserPublic);

export default router;