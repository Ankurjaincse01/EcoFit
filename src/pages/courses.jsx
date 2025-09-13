import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch courses from backend (short description)
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        // Adjust the URL to your backend endpoint for short description courses
        const res = await axios.get('http://localhost:5000/api/courses');
        // Defensive: ensure courses is always an array
        let data = res.data;
        if (Array.isArray(data)) {
          setCourses(data);
        } else if (data && typeof data === 'object' && Array.isArray(data.courses)) {
          setCourses(data.courses);
        } else if (data && typeof data === 'object') {
          // If backend returns a single object, wrap in array
          setCourses([data]);
        } else {
          setCourses([]);
        }
      } catch (err) {
        setError('Failed to load courses.');
        setCourses([]); // Defensive: ensure courses is always an array
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getCategoryColor = (category) => {
    const colors = {
      'Fitness': 'bg-green-100 text-green-800',
      'Meditation': 'bg-green-50 text-green-700',
      'Activism': 'bg-green-200 text-green-900'
    }
    return colors[category] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Lexend, \"Noto Sans\", sans-serif' }}>
      <div className="px-4 sm:px-6 lg:px-12 xl:px-20 flex flex-1 justify-center py-8">
        <div className="layout-content-container flex flex-col max-w-7xl flex-1">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: '#C8E6CA', color: '#06402a' }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#06402a' }}></div>
              Transform Your Life
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: '#121712' }}>
              Empower Your Vegan Journey
            </h1>
            <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: '#658665' }}>
              Discover expertly crafted courses designed to enhance your compassionate lifestyle
            </p>
          </div>

          {/* Category Tags */}
          <div className="flex gap-3 justify-center flex-wrap mb-12">
            {['Fitness', 'Meditation'].map((category) => (
              <div key={category} className="group cursor-pointer">
                <div
                  className="flex h-10 items-center justify-center gap-x-2 rounded-full shadow-md hover:shadow-lg border px-6 transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: 'white', borderColor: '#f0f4f0' }}
                >
                  <p
                    className="text-sm font-semibold group-hover:transition-colors"
                    style={{ color: '#658665' }}
                    onMouseEnter={(e) => e.target.style.color = '#06402a'}
                    onMouseLeave={(e) => e.target.style.color = '#658665'}
                  >
                    {category}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Loading/Error States */}
          {loading && (
            <div className="text-center text-lg text-gray-500 py-12">Loading courses...</div>
          )}
          {error && (
            <div className="text-center text-lg text-red-500 py-12">{error}</div>
          )}

          {/* Course Cards Grid */}
          {!loading && !error && Array.isArray(courses) && courses.length > 0 && (
            <div className="grid gap-8 lg:gap-10">
              {courses.map((course, index) => (
                <div key={course._id || course.id || index} className="group">
                  <div
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border hover:border-green-200 transform hover:-translate-y-2"
                    style={{ borderColor: '#f0f4f0' }}
                  >
                    <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} h-auto lg:h-80`}>
                      {/* Content Section */}
                      <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                        <div>
                          <div className="flex items-center gap-3 mb-4">
                            <span
                              className="font-mono text-sm font-bold px-3 py-1 rounded-lg"
                              style={{ color: '#06402a', backgroundColor: '#C8E6CA' }}
                            >
                              {course.id || (course._id ? course._id.slice(-6) : `Course ${index + 1}`)}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(course.category)}`}>
                              {course.category || 'General'}
                            </span>
                          </div>

                          <h3
                            className="text-2xl sm:text-3xl font-bold mb-4 group-hover:transition-colors"
                            style={{ color: '#121712' }}
                            onMouseEnter={(e) => e.target.style.color = '#06402a'}
                            onMouseLeave={(e) => e.target.style.color = '#121712'}
                          >
                            {course.title || 'Course Title'}
                          </h3>

                          {/* Show only short description fields from DB */}
                          <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: '#658665' }}>
                            {course.description || 'No description available.'}
                          </p>

                          <div className="flex flex-wrap gap-4 mb-6 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#06402a' }}></div>
                              <span style={{ color: '#658665' }}>{course.duration || 'Duration not specified'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#658665' }}></div>
                              <span style={{ color: '#658665' }}>
                                {course.totalModules || 0} modules
                              </span>
                            </div>
                          </div>
                        </div>

                        <button 
                          className="group/btn inline-flex items-center justify-center gap-3 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                          style={{ backgroundColor: '#06402a', color: '#C8E6CA' }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#053019'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#06402a'}
                          onClick={() => navigate(`/coursedescp#${course.id || course._id}`)}
                        >
                          <span>Start Learning</span>
                          <svg className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </button>
                      </div>

                      {/* Image Section */}
                      <div className="flex-1 relative overflow-hidden">
                        <div
                          className="w-full h-64 sm:h-80 lg:h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-110"
                          style={{
                            backgroundImage: course.thumbnail
                              ? `url("${course.thumbnail}")`
                              : 'linear-gradient(135deg, #C8E6CA, #658665)'
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:bg-gradient-to-r"></div>
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00ff40ff' }}></div>
                              <span className="text-sm font-semibold" style={{ color: '#121712' }}>
                                {course.isAvailable ? 'Available Now' : 'Coming Soon'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* If no courses found */}
          {!loading && !error && Array.isArray(courses) && courses.length === 0 && (
            <div className="text-center text-lg text-gray-500 py-12">No courses found.</div>
          )}

          {/* Call to Action */}
          <div className="text-center mt-16 p-8 rounded-2xl" style={{ backgroundColor: '#06402a', color: '#C8E6CA' }}>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Transform Your Life?</h3>
            <p className="mb-6 max-w-2xl mx-auto" style={{ color: '#C8E6CA' }}>Join thousands of students who have already started their journey towards a healthier, more compassionate lifestyle.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Courses;