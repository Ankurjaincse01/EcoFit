import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutConfirmation from '../Components/others/LogoutConfirmation.jsx';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Check for either _id or id in the user data
      const userId = parsedUser._id || parsedUser.id;
      if (!userId) {
        console.error('User ID not found in stored data');
        return;
      }

      // Fetch enrolled courses from the backend
      const fetchEnrollments = async () => {
        try {
          console.log('User Data:', parsedUser);
          console.log('User Email:', parsedUser.email);
          console.log('User ID:', userId);
          
          // Fetch by email instead of ID
          const response = await fetch('http://localhost:5000/api/enrollments/email/' + encodeURIComponent(parsedUser.email), {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          console.log('Response status:', response.status);
          const responseData = await response.json();
          console.log('Response data:', responseData);

          if (!response.ok) {
            throw new Error(`Failed to fetch enrollments: ${responseData.message || 'Unknown error'}`);
          }

          // The response now includes user and enrollments
          console.log('Full response:', responseData);
          
          if (!responseData.enrollments) {
            console.error('No enrollments found in response:', responseData);
            setEnrolledCourses([]);
            return;
          }

          const processedEnrollments = responseData.enrollments
            .map(enrollment => {
              console.log('Processing enrollment:', enrollment);
              
              // Get course data from the first courseId (now properly populated)
              const course = enrollment.courseIds?.[0];
              if (!course) {
                console.error('No course data found for enrollment:', enrollment);
                return null;
              }

              // Log the course data
              console.log('Course data:', course);
              
              return {
                id: enrollment._id,
                title: course.title || 'Unknown Course',
                description: course.description || '',
                thumbnail: course.thumbnail || '/default-thumbnail.jpg',
                category: course.category || 'Uncategorized',
                duration: course.duration || '',
                instructor: course.instructor || '',
                price: enrollment.price,
                currency: enrollment.currency,
                paymentStatus: enrollment.paymentStatus,
              paymentMethod: enrollment.paymentMethod,
              transactionId: enrollment.transactionId,
              enrolledAt: new Date(enrollment.enrolledAt).toLocaleDateString(),
              lastAccessed: new Date(enrollment.updatedAt).toLocaleDateString(),
              status: enrollment.status
            };
          });

          console.log('Processed enrollments:', processedEnrollments);
          setEnrolledCourses(processedEnrollments);
        } catch (error) {
          console.error('Error fetching enrollments:', error);
        }
      };

      fetchEnrollments();
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('registrationEmail');
    localStorage.removeItem('verifiedEmail');
    window.dispatchEvent(new Event('userLoggedOut'));
    navigate('/login');
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  const handleUpdateProfile = () => {
    // Navigate to update profile page or open modal
    console.log('Update profile clicked');
  };

  const handleChangePassword = () => {
    // Navigate to change password page or open modal
    console.log('Change password clicked');
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#06412e]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-8" style={{fontFamily: 'Lexend, "Noto Sans", sans-serif'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#06402a] mb-4">
            Welcome Back, {user.firstName}! 👋
          </h1>
          <p className="text-lg text-[#658665] max-w-2xl mx-auto">
            Continue your learning journey and track your progress here
          </p>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Profile & Actions */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-lg border p-6" style={{borderColor: '#f0f4f0'}}>
              <div className="text-center">
                {/* Profile Avatar - Similar to navbar */}
                <div className="w-24 h-24 mx-auto mb-4 relative">
                  <div className="w-full h-full bg-[#06402a] text-[#C8E6CA] rounded-full flex items-center justify-center text-2xl font-bold border-2 border-[#053019]">
                    {user.firstName.charAt(0).toUpperCase()}{user.lastName.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-[#121712] mb-1">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-[#658665] text-sm mb-4">{user.email}</p>
                
                {/* Profile Stats */}
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-[#06402a]">{enrolledCourses.length}</div>
                  <div className="text-sm text-[#658665]">Enrolled Courses</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg border p-6" style={{borderColor: '#f0f4f0'}}>
              <h3 className="text-lg font-semibold text-[#121712] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleUpdateProfile}
                  className="w-full text-left p-3 rounded-xl hover:bg-[#f0f4f0] transition-colors duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#C8E6CA] rounded-lg flex items-center justify-center group-hover:bg-[#06402a] transition-colors duration-200">
                      <svg className="w-5 h-5 text-[#06402a] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-[#121712]">Update Profile</div>
                      <div className="text-sm text-[#658665]">Edit your information</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={handleChangePassword}
                  className="w-full text-left p-3 rounded-xl hover:bg-[#f0f4f0] transition-colors duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#C8E6CA] rounded-lg flex items-center justify-center group-hover:bg-[#06402a] transition-colors duration-200">
                      <svg className="w-5 h-5 text-[#06402a] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-medium text-[#121712]">Change Password</div>
                      <div className="text-sm text-[#658665]">Update your security</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-white rounded-2xl shadow-lg border p-6" style={{borderColor: '#f0f4f0'}}>
              <h3 className="text-lg font-semibold text-[#121712] mb-4">Account Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[#658665]">Email Verified</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600 font-medium">Verified</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#658665]">Password Set</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600 font-medium">Set</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#658665]">Account Active</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600 font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Enrolled Courses */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border p-6" style={{borderColor: '#f0f4f0'}}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-[#121712]">My Courses</h3>
                <span className="text-sm text-[#658665]">{enrolledCourses.length} enrolled</span>
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#f0f4f0] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#658665]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.523 18.246 19 16.5 19c-1.746 0-3.332-.477-4.5-1.253" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-[#121712] mb-2">No courses yet</h4>
                  <p className="text-[#658665] mb-4">Start your learning journey by enrolling in courses</p>
                  <button
                    onClick={() => navigate('/courses')}
                    className="bg-[#06402a] text-white px-6 py-3 rounded-xl hover:bg-[#053019] transition-colors duration-200"
                  >
                    Browse Courses
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 grid-cols-1">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="border rounded-xl p-4 hover:shadow-md transition-shadow duration-200 bg-white" style={{borderColor: '#f0f4f0'}}>
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-full sm:w-48 h-32 sm:h-32 bg-center bg-cover rounded-lg flex-shrink-0" style={{backgroundImage: `url("${course.thumbnail}")`}}></div>
                        <div className="flex-1 min-w-0">
                          <div className="h-full flex flex-col justify-between">
                            <div>
                              <h4 className="text-lg font-semibold text-[#121712] mb-2">{course.title}</h4>
                              <p className="text-sm text-[#658665] mb-4 line-clamp-2">{course.description}</p>
                              <div className="flex flex-wrap items-center gap-2 text-xs mb-6">
                                <span className="px-3 py-1.5 bg-[#C8E6CA] text-[#06402a] rounded-full font-medium">
                                  {course.category}
                                </span>
                                <span className="px-3 py-1.5 bg-[#f0f4f0] text-[#658665] rounded-full" title={`Full ID: ${course.id}`}>
                                  ID: {course.id.substring(0, 8)}...
                                </span>
                                <span className="px-3 py-1.5 bg-[#f0f4f0] text-[#658665] rounded-full">
                                  Enrolled: {course.enrolledAt}
                                </span>
                                <span className={`px-3 py-1.5 rounded-full font-medium ${
                                  course.status === 'completed' ? 'bg-green-100 text-green-700' :
                                  course.status === 'active' ? 'bg-blue-100 text-blue-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                                </span>
                              </div>
                            </div>
                            <div className="flex justify-end">
                              <button
                                onClick={() => console.log('Continue learning', course.id)}
                                className="bg-[#06402a] text-white px-8 py-3 rounded-lg hover:bg-[#053019] transition-colors duration-200 text-sm font-medium hover:shadow-lg"
                              >
                                Continue Learning
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Logout Button - Bottom */}
        <div className="mt-12 text-center">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl transition-colors duration-200 font-medium flex items-center gap-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>

      <LogoutConfirmation 
        open={showLogoutConfirm} 
        onCancel={handleLogoutCancel} 
        onConfirm={handleLogoutConfirm} 
      />
    </div>
  );
};

export default Dashboard;