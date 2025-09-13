import express from 'express';
import { getCourses, getCourseById, getCoursesLong, getCourseLongById } from '../controllers/courseController.js';

const router = express.Router();

router.get('/long/list', getCoursesLong);
router.get('/long/:id', getCourseLongById);
router.get('/', getCourses);
router.get('/:id', getCourseById);

export default router;


