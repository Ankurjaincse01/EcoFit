import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Enrollment from '../models/enrollmentSchema.js';

dotenv.config();

async function run() {
    try {
        if (!process.env.MONGODB_URI) {
            console.error('MONGODB_URI is not set in environment');
            process.exit(1);
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const enrollment = {
            _id: "64f7a2c4a1b23c001234abcd",
            userId: "68a6cae06025d168d7ce6d13", // reference to a user
            courseIds: [
                "68a83046924ac3438a1b8561"  // Mindful Eating Meditation
            ],
            enrolledAt: new Date("2025-08-20T10:30:00Z"),
            status: "active",
            price: 79.98, // sum of both courses or bundle
            currency: "USD",
            paymentStatus: "paid",
            paymentMethod: "stripe",
            transactionId: "txn_9f823jh23h89f7",
            paymentDate: new Date("2025-08-20T10:31:00Z"),
            createdAt: new Date("2025-08-20T10:31:00Z"),
            updatedAt: new Date("2025-08-20T10:31:00Z")
        };

        // Insert enrollment
        await Enrollment.updateOne(
            { _id: enrollment._id },
            { $set: enrollment },
            { upsert: true }
        );
        
        console.log('Successfully inserted enrollment with ID:', enrollment._id);
        console.log('Enrolled courses:', enrollment.courseIds.join(', '));

        await mongoose.disconnect();
        console.log('Database connection closed');
        process.exit(0);
    } catch (err) {
        console.error('Seed enrollments error:', err);
        process.exit(1);
    }
}

run();

/* 
To use this script:
1. The script includes sample enrollment data with predefined IDs
2. Run using: node scripts/seedEnrollments.js

Example enrollment object structure:
{
    _id: String,           // MongoDB ObjectId
    userId: String,        // Reference to user
    courseIds: [String],   // Array of course IDs
    enrolledAt: Date,      // Enrollment timestamp
    status: String,        // "active" | "completed" | "dropped"
    price: Number,         // Total price for enrolled courses
    currency: String,      // Currency code (e.g., "USD")
    paymentStatus: String, // "paid" | "pending" | "failed"
    paymentMethod: String, // "stripe" | "paypal" etc.
    transactionId: String, // Payment processor transaction ID
    paymentDate: Date,     // Payment timestamp
    createdAt: Date,       // Record creation timestamp
    updatedAt: Date        // Record update timestamp
}
*/
