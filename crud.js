import mongoose from 'mongoose'
import express from 'express'
import { CourseShortDescp} from './models/courses/courses-short-descp.js'

console.log(mongoose)
let conn = await mongoose.connect("mongodb://localhost:27017/courses" )
const app = express()
const port = 3000

app.get('/', (req, res) => {
    const courseShortDescp = new CourseShortDescp({
  id: 1,
  category: "Fitness",
  isAvailable: true,
  title: "Vegan Strength Training",
  duration: "8 weeks",
  thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center",
  instructor: "Alex Johnson",
  instructorDetail: "Certified plant-based fitness coach with 10+ years of experience in strength training and nutrition.",
  totalModules: 3,
  studentsEnrolled: 120,
  price: 49.99,
  modules: [
    {
      id: 1,
      title: "Introduction to Vegan Fitness",
      description: "Overview of plant-based nutrition and fitness fundamentals.",
      duration: "1 week",
      thumbnail: "https://images.unsplash.com/photo-1514995669114-6081e934b693?w=800&h=600&fit=crop&crop=center",
      lessons: 5
    },
    {
      id: 2,
      title: "Strength Training Basics",
      description: "Learn resistance training techniques tailored for vegan athletes.",
      duration: "3 weeks",
      thumbnail: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=800&h=600&fit=crop&crop=center",
      lessons: 8
    },
    {
      id: 3,
      title: "Advanced Muscle Growth",
      description: "Optimizing training and recovery with plant-based strategies.",
      duration: "4 weeks",
      thumbnail: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&h=600&fit=crop&crop=center",
      lessons: 7
    }
  ]
}
)
courseShortDescp.save()
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(conn.db.courses.find());
  
})