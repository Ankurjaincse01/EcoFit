import mongoose from 'mongoose';
import Enrollment from '../models/enrollmentSchema.js';
import User from '../models/usersData.js';

// Get all enrollments
export const getAllEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate('userId', 'firstName lastName email') // Updated to match User model fields
            .populate({
                path: 'courseIds',
                select: 'title description thumbnail category'
            });
        res.status(200).json(enrollments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching enrollments", error: error.message });
    }
};

// Check if user is enrolled in a specific course
export const checkEnrollment = async (req, res) => {
    try {
        const courseId = parseInt(req.params.courseId);
        const userId = req.user.id; // From auth middleware

        const enrollment = await Enrollment.findOne({
            userId: userId,
            courseIds: { $in: [courseId] }
        });

        res.json({
            isEnrolled: !!enrollment,
            enrollmentId: enrollment?._id
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Error checking enrollment status", 
            error: error.message 
        });
    }
};

// Get enrollments by user ID
export const getUserEnrollments = async (req, res) => {
    try {
        const userId = req.params.userId;
        console.log('Fetching enrollments for userId:', userId);
        
        // First, let's check if user exists and their enrollments without population
        const rawEnrollments = await Enrollment.find({ userId });
        console.log('Raw enrollments found:', rawEnrollments);

        // Now get populated enrollments
        const enrollments = await Enrollment.find({ userId })
            .populate('userId', 'firstName lastName email')
            .populate({
                path: 'courseIds',
                select: 'title description thumbnail category'
            });
        
        console.log('Populated enrollments:', enrollments);
        
        console.log('Found enrollments:', enrollments);
        res.status(200).json(enrollments);
    } catch (error) {
        console.error('Error in getUserEnrollments:', error);
        res.status(500).json({ message: "Error fetching user enrollments", error: error.message });
    }
};

// Get enrollment by ID
export const getEnrollmentById = async (req, res) => {
    try {
        const enrollment = await Enrollment.findById(req.params.id)
            .populate('userId', 'firstName lastName email')
            .populate({
                path: 'courseIds',
                select: 'title description thumbnail category'
            });
        
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        
        res.status(200).json(enrollment);
    } catch (error) {
        res.status(500).json({ message: "Error fetching enrollment", error: error.message });
    }
};

// Update enrollment progress
// Debug endpoint to find enrollments by email
export const getEnrollmentsByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        console.log('Looking up enrollments for email:', email);

        // First find the user
        const user = await User.findOne({ email: email.toLowerCase() });
        console.log('Found user:', user);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Import course model
        const CourseLongDescp = mongoose.model('CourseLongDescp');
        
        // Find enrollments for this user
        const enrollments = await Enrollment.find({ userId: user._id })
            .populate('userId', 'firstName lastName email');

        console.log('Found raw enrollments:', JSON.stringify(enrollments, null, 2));
        
        // Manually populate course data since courseIds are Numbers
        const populatedEnrollments = await Promise.all(enrollments.map(async (enrollment) => {
            try {
                const coursePromises = enrollment.courseIds.map(async courseId => {
                    try {
                        console.log('Looking up course ID:', courseId);
                        const course = await CourseLongDescp.findOne({ id: courseId })
                            .select('title description thumbnail category duration price instructor');
                        console.log(`Found course for ID ${courseId}:`, course);
                        return course;
                    } catch (courseError) {
                        console.error(`Error finding course ${courseId}:`, courseError);
                        return null;
                    }
                });
                
                const courses = await Promise.all(coursePromises);
                const validCourses = courses.filter(c => c !== null);
                console.log('Valid courses found:', JSON.stringify(validCourses, null, 2));
                
                return {
                    ...enrollment.toObject(),
                    courseIds: validCourses
                };
            } catch (enrollmentError) {
                console.error('Error processing enrollment:', enrollmentError);
                return null;
            }
        }));

        // Filter out any null enrollments
        const validEnrollments = populatedEnrollments.filter(e => e !== null);
        console.log('Final populated enrollments:', JSON.stringify(validEnrollments, null, 2));
        
        res.status(200).json({
            user: {
                id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            },
            enrollments: validEnrollments
        });
    } catch (error) {
        console.error('Error in getEnrollmentsByEmail:', error);
        res.status(500).json({ message: "Error fetching enrollments by email", error: error.message });
    }
};

export const updateEnrollmentProgress = async (req, res) => {
    try {
        const { progress, status } = req.body;
        const enrollment = await Enrollment.findByIdAndUpdate(
            req.params.id,
            { progress, status },
            { new: true }
        );
        
        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found" });
        }
        
        res.status(200).json(enrollment);
    } catch (error) {
        res.status(500).json({ message: "Error updating enrollment", error: error.message });
    }
};
