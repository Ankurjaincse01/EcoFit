const coursesData = [
  {
    id: "#001",
    title: "Vegan Strength Training",
    description: "Build muscle and endurance with plant-based nutrition and expert guidance.",
    category: "Fitness",
    duration: "8 weeks",
    modules: "12",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#002", 
    title: "Mindful Eating Meditation",
    description: "Cultivate a deeper connection with your food and body through mindfulness.",
    category: "Meditation",
    duration: "4 weeks",
    modules: "20",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#003",
    title: "Yoga for Stress Relief",
    description: "Learn calming yoga poses and breathing exercises to manage daily stress.",
    category: "Yoga",
    duration: "6 weeks",
    modules: "15",
    image: "https://images.unsplash.com/photo-1554306274-f23873d9a26b?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#004",
    title: "Plant-Based Nutrition Basics",
    description: "Understand the essentials of vegan nutrition for optimal health and energy.",
    category: "Nutrition",
    duration: "5 weeks",
    modules: "10",
    image: "https://images.unsplash.com/photo-1506808547685-e2ba962dedf0?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#005",
    title: "Full Body HIIT Workout",
    description: "Burn calories and boost stamina with high-intensity interval training sessions.",
    category: "Fitness",
    duration: "4 weeks",
    modules: "8",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07c?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#006",
    title: "Introduction to Mindfulness",
    description: "Practice techniques for staying present and improving emotional well-being.",
    category: "Meditation",
    duration: "3 weeks",
    modules: "6",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#007",
    title: "JavaScript for Beginners",
    description: "Learn the fundamentals of JavaScript to build interactive websites.",
    category: "Programming",
    duration: "6 weeks",
    modules: "18",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=600&fit=crop&crop=center"
  },
  {
    id: "#008",
    title: "React Essentials",
    description: "Master the basics of React and build dynamic single-page applications.",
    category: "Programming",
    duration: "5 weeks",
    modules: "14",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&crop=center"
  }
];


  export const setcoursesData = () => {
    localStorage.setItem('courses', JSON.stringify(coursesData))
    
  }
  export const getcoursesData = () => {
   const data = JSON.parse(localStorage.getItem('courses'))
   return {data}
  }