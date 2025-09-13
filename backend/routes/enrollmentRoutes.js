import express from 'express';
import { 
    getAllEnrollments, 
    getUserEnrollments, 
    getEnrollmentById,
    updateEnrollmentProgress,
    getEnrollmentsByEmail,
    checkEnrollment
} from '../controllers/enrollmentController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Protected routes - require authentication
router.get('/check/:courseId', authenticateToken, checkEnrollment);

// Get enrollments by email (debug endpoint)
router.get('/email/:email', authenticateToken, getEnrollmentsByEmail);

// Get enrollments for a specific user - must come before /:id route
router.get('/user/:userId', getUserEnrollments);

// Get all enrollments (admin route)
router.get('/', getAllEnrollments);

// Get specific enrollment by ID
router.get('/:id', getEnrollmentById);

// Update enrollment progress
router.patch('/:id/progress', updateEnrollmentProgress);

export default router;
