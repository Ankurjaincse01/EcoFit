import express from 'express';
import { createOrder, verifyPayment, getPaymentStatus } from '../controllers/paymentController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Create a new payment order
router.post('/create-order', authenticateToken, createOrder);

// Verify payment after completion
router.post('/verify', authenticateToken, verifyPayment);

// Get payment status
router.get('/status/:paymentId', authenticateToken, getPaymentStatus);

export default router;
