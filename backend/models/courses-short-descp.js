import mongoose from "mongoose"


const CourseShortDescpSchema = new mongoose.Schema({
    id: Number,
    category: String,
    isAvailable: Boolean,
    title: String,
    description: String,
    duration: String,
    thumbnail: String,
    totalModules: Number,
   
    
}, { collection: 'courseshortdescps' })

export const CourseShortDescp = mongoose.model("CourseShortDescp", CourseShortDescpSchema);
