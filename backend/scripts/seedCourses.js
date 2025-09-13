import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { CourseShortDescp } from '../models/courses-short-descp.js';

dotenv.config();

async function run() {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('MONGODB_URI is not set in environment');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const sampleCourses = [
      {
        id: 1,
        category: 'Fitness',
        isAvailable: true,
        title: 'Intro to Vegan Fitness',
        description: 'Transform your body and mind with plant-based fitness fundamentals.',
        duration: '4h',
        thumbnail: '',
        totalModules: 5
      },
      {
        id: 2,
        category: 'Meditation',
        isAvailable: true,
        title: 'Mindful Living Essentials',
        description: 'Build daily mindfulness habits to reduce stress and increase clarity.',
        duration: '3h',
        thumbnail: '',
        totalModules: 4
      }
    ];

    // Upsert by id so existing docs are updated and new ones are inserted
    for (const course of sampleCourses) {
      await CourseShortDescp.updateOne(
        { id: course.id },
        { $set: course },
        { upsert: true }
      );
    }
    console.log('Upserted sample courseshortdescps documents');

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

run();


