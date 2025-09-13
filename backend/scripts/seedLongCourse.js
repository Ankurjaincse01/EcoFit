import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { CourseLongDescp } from '../models/courses-long-descp.js';

dotenv.config();

async function run() {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('MONGODB_URI is not set in environment');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const course = { "id": 1,
  "__v": 0,
  "category": "Fitness",
  "title": "Vegan Strength Training",
  "description": "Transform your body and mind with our comprehensive vegan fitness program. Learn how to build muscle, lose fat, and increase energy levels while following a plant-based lifestyle. This course combines cutting-edge nutrition science with proven workout strategies designed specifically for vegans.",
  "duration": "8 weeks",
  "thumbnail": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center",
  "isAvailable": true,
  "instructor": "Alex Johnson",
  "instructorImage": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center",
  "instructorDetail": "Certified plant-based fitness coach with 10+ years of experience in strength training and nutrition.",
  "totalModules": 3,
  "studentsEnrolled": 120,
  "price": 49.99,
  "modules": [
    {
      "_id": {
        "$oid": "68a8426b072b2caf86a2b621"
      },
      "id": 1,
      "title": "Introduction to Vegan Fitness",
      "description": "Overview of plant-based nutrition and fitness fundamentals.",
      "duration": "1 week",
      "thumbnail": "https://images.unsplash.com/photo-1514995669114-6081e934b693?w=800&h=600&fit=crop&crop=center",
      "lessons": 5
    },
    {
      "_id": {
        "$oid": "68a8426b072b2caf86a2b622"
      },
      "id": 2,
      "title": "Strength Training Basics",
      "description": "Resistance training techniques tailored for vegan athletes.",
      "duration": "3 weeks",
      "thumbnail": "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=800&h=600&fit=crop&crop=center",
      "lessons": 8
    },
    {
      "_id": {
        "$oid": "68a8426b072b2caf86a2b623"
      },
      "id": 3,
      "title": "Advanced Muscle Growth",
      "description": "Optimizing training and recovery with plant-based strategies.",
      "duration": "4 weeks",
      "thumbnail": "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&h=600&fit=crop&crop=center",
      "lessons": 7
    }
  ]};

    await CourseLongDescp.updateOne({ id: course.id }, { $set: course }, { upsert: true });
    console.log('Upserted long course with id =', course.id);

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Seed long course error:', err);
    process.exit(1);
  }
}

run();


