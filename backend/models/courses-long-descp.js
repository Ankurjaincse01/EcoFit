import mongoose from "mongoose";

const CourseLongDescpSchema = new mongoose.Schema({
  id: Number,
   category: String,
    isAvailable: Boolean, 
    title: String,
    description: String,
     duration: String,
      thumbnail: String,
       instructor: String,
       instructorImage: String,
        instructorDetail: String, 
        totalModules: Number, 
        studentsEnrolled: Number, 
        price: Number, 
        modules: 
        [ { 
          id: Number,
           title: String,
            description: String, 
            duration: String, 
            thumbnail: String, 
            lessons: Number 
          } ]
});

export const CourseLongDescp = mongoose.model(
  "CourseLongDescp",
  CourseLongDescpSchema
);


