import React from 'react';

const coursedescp = () => {
  // Sample course data - in real app this would come from props or API
  const courseData = {
    id: "VF101",
    category: "Fitness",
    title: "Complete Vegan Fitness Transformation",
    description: "Transform your body and mind with our comprehensive vegan fitness program. Learn how to build muscle, lose fat, and increase energy levels while following a plant-based lifestyle. This course combines cutting-edge nutrition science with proven workout strategies designed specifically for vegans.",
    duration: "8 weeks",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    instructor: "Sarah Green",
    instructorDetail: "Certified plant-based nutrition specialist and fitness coach with over 8 years of experience helping people transform their lives through vegan fitness. Sarah has helped thousands of students achieve their health and fitness goals while living compassionately.",
    totalModules: 12,
    studentsEnrolled: 2847,
    rating: 4.8,
    price: "$149",
    modules: [
      {
        id: 1,
        title: "Introduction to Vegan Fitness",
        description: "Understanding the fundamentals of plant-based nutrition for athletic performance and body transformation.",
        duration: "45 min",
        thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 6
      },
      {
        id: 2,
        title: "Plant-Based Protein Mastery",
        description: "Complete guide to getting optimal protein from plants. Learn about amino acid profiles, timing, and supplementation.",
        duration: "60 min",
        thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 8
      },
      {
        id: 3,
        title: "Strength Training Fundamentals",
        description: "Build a solid foundation with proper form, progressive overload, and compound movements for maximum muscle growth.",
        duration: "75 min",
        thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 10
      },
      {
        id: 4,
        title: "Cardiovascular Training for Vegans",
        description: "Optimize your cardio training with plant-based fueling strategies for endurance and fat loss.",
        duration: "50 min",
        thumbnail: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 7
      },
      {
        id: 5,
        title: "Meal Planning & Prep Strategies",
        description: "Master the art of vegan meal planning with batch cooking, macro tracking, and budget-friendly recipes.",
        duration: "90 min",
        thumbnail: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 12
      },
      {
        id: 6,
        title: "Recovery & Sleep Optimization",
        description: "Learn how proper recovery, sleep, and stress management accelerate your transformation results.",
        duration: "40 min",
        thumbnail: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        lessons: 5
      }
    ]
  };



  const getCategoryColor = (category) => {
    const colors = {
      'Fitness': 'bg-green-100 text-green-800',
      'Meditation': 'bg-green-50 text-green-700', 
      'Activism': 'bg-green-200 text-green-900'
    }
    return colors[category] || 'bg-gray-100 text-gray-700'
  }



  return (
    <div className="min-h-screen bg-white" style={{fontFamily: 'Lexend, "Noto Sans", sans-serif'}}>
      <div className="px-4 sm:px-6 lg:px-12 xl:px-20 flex flex-1 justify-center py-8">
        <div className="layout-content-container flex flex-col max-w-6xl flex-1">
          
          

          {/* Course Header */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span 
                  className="font-mono text-sm font-bold px-3 py-1 rounded-lg"
                  style={{color: '#06402a', backgroundColor: '#C8E6CA'}}
                >
                  {courseData.id}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(courseData.category)}`}>
                  {courseData.category}
                </span>
              </div>
              
              <h1 
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6" 
                style={{color: '#121712'}}
              >
                {courseData.title}
              </h1>
              
              <p className="text-lg leading-relaxed mb-8" style={{color: '#658665'}}>
                {courseData.description}
              </p>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#06402a'}}></div>
                  <span style={{color: '#658665'}}>{courseData.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#658665'}}></div>
                  <span style={{color: '#658665'}}>{courseData.totalModules} modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#00ff40ff'}}></div>
                  <span style={{color: '#658665'}}>{courseData.studentsEnrolled} students</span>
                </div>

              </div>
            </div>

            {/* Course Thumbnail & Enrollment */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border p-6" style={{borderColor: '#f0f4f0'}}>
                <div 
                  className="w-full h-48 bg-center bg-cover rounded-xl mb-6"
                  style={{backgroundImage: `url("${courseData.thumbnail}")`}}
                >
                  <div className="absolute bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                </div>
                
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold mb-2" style={{color: '#06402a'}}>
                    {courseData.price}
                  </div>
                  <p className="text-sm" style={{color: '#658665'}}>One-time payment</p>
                </div>

                <button 
                  className="w-full font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 mb-4"
                  style={{backgroundColor: '#06402a', color: '#C8E6CA'}}
                >
                  Enroll Now
                </button>

                <div className="text-center text-sm" style={{color: '#658665'}}>
                  <p>30-day money-back guarantee</p>
                  <p>Lifetime access included</p>
                </div>
              </div>
            </div>
          </div>

          {/* Course Modules */}
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold" style={{color: '#121712'}}>
                Course Modules
              </h2>
              <div 
                className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold"
                style={{backgroundColor: '#C8E6CA', color: '#06402a'}}
              >
                {courseData.modules.length} modules
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {courseData.modules.map((module, index) => (
                <div 
                  key={module.id}
                  className="bg-white rounded-lg sm:rounded-xl border shadow-sm hover:shadow-md transition-all duration-300"
                  style={{borderColor: '#f0f4f0'}}
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                      <div 
                        className="w-full h-32 sm:w-16 sm:h-16 bg-center bg-cover rounded-lg flex-shrink-0 order-1 sm:order-none"
                        style={{backgroundImage: `url("${module.thumbnail}")`}}
                      ></div>
                      
                      <div className="flex-1 order-2 sm:order-none">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                          <span 
                            className="font-mono text-xs font-bold px-2 py-1 rounded"
                            style={{color: '#06402a', backgroundColor: '#C8E6CA'}}
                          >
                            Module {index + 1}
                          </span>
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm" style={{color: '#658665'}}>
                            <span>{module.duration}</span>
                            <span>{module.lessons} lessons</span>
                          </div>
                        </div>
                        
                        <h3 
                          className="text-base sm:text-lg font-semibold mb-2"
                          style={{color: '#121712'}}
                        >
                          {module.title}
                        </h3>
                        
                        <p className="text-sm leading-relaxed" style={{color: '#658665'}}>
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructor Info */}
          <div className="bg-white rounded-lg sm:rounded-2xl border p-4 sm:p-6 lg:p-8 mb-8 sm:mb-12" style={{borderColor: '#f0f4f0'}}>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6" style={{color: '#121712'}}>
              Meet Your Instructor
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
              <div 
                className="w-16 h-16 sm:w-20 sm:h-20 bg-center bg-cover rounded-full flex-shrink-0 mx-auto sm:mx-0"
                style={{backgroundImage: 'url("https://www.shutterstock.com/image-photo/head-shot-portrait-confident-businessman-260nw-1714666162.jpg")'}}
              ></div>
              <div className="text-center sm:text-left">
                <h4 className="text-lg sm:text-xl font-semibold mb-2" style={{color: '#06402a'}}>
                  {courseData.instructor}
                </h4>
                <p className="text-sm sm:text-base leading-relaxed" style={{color: '#658665'}}>
                  {courseData.instructorDetail}
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center p-6 sm:p-8 rounded-lg sm:rounded-2xl" style={{backgroundColor: '#06402a', color: '#C8E6CA'}}>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Ready to Start ?</h3>
            <p className="mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base">
             {courseData.studentsEnrolled} peoples are already learning through this course.
            </p>
            <button 
              className="font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
              style={{backgroundColor: '#C8E6CA', color: '#06402a'}}
            >
              Enroll Now - {courseData.price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default coursedescp;