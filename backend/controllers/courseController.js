import { CourseShortDescp } from '../models/courses-short-descp.js';
import { CourseLongDescp } from '../models/courses-long-descp.js';

// GET /api/courses
export const getCourses = async (req, res) => {
  try {
    const { category, isAvailable } = req.query;

    const query = {};
    if (category) query.category = category;
    if (typeof isAvailable !== 'undefined') {
      query.isAvailable = String(isAvailable).toLowerCase() === 'true';
    }
    try {
      const totalDocs = await CourseShortDescp.estimatedDocumentCount();
      console.log('[GET /api/courses] totalDocs in courseshortdescps:', totalDocs, 'query:', query);
    } catch (e) {
      console.log('[GET /api/courses] failed to get count');
    }

    const courses = await CourseShortDescp.find(query).lean();
    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error('Get courses error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch courses' });
  }
};

// GET /api/courses/:id (by document _id or by numeric id field) - short
export const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;

    let course = null;
    // Try by Mongo _id first
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      course = await CourseShortDescp.findById(id).lean();
    }

    // If not found, attempt by numeric id field
    if (!course && !Number.isNaN(Number(id))) {
      course = await CourseShortDescp.findOne({ id: Number(id) }).lean();
    }

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    return res.status(200).json({ success: true, course });
  } catch (error) {
    console.error('Get course by id error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch course' });
  }
};

// GET /api/courses/long
export const getCoursesLong = async (req, res) => {
  try {
    const { category, isAvailable } = req.query;

    const query = {};
    if (category) query.category = category;
    if (typeof isAvailable !== 'undefined') {
      query.isAvailable = String(isAvailable).toLowerCase() === 'true';
    }

    const courses = await CourseLongDescp.find(query).lean();
    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error('Get long courses error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch long courses' });
  }
};

// GET /api/courses/long/:id
export const getCourseLongById = async (req, res) => {
  try {
    const { id } = req.params;

    let course = null;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      course = await CourseLongDescp.findById(id).lean();
    }
    if (!course && !Number.isNaN(Number(id))) {
      course = await CourseLongDescp.findOne({ id: Number(id) }).lean();
    }

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    return res.status(200).json({ success: true, course });
  } catch (error) {
    console.error('Get long course by id error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch long course' });
  }
};


