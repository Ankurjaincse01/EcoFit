import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CoursedescpDynamic = () => {
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const courseId = useMemo(() => {
    const hash = window.location.hash || '';
    return hash.startsWith('#') ? hash.slice(1) : hash;
  }, []);

  const [isEnrolled, setIsEnrolled] = useState(false);

  // Check enrollment status
  const checkEnrollmentStatus = async (token, courseId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/enrollments/check/${courseId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setIsEnrolled(response.data.isEnrolled);
      return response.data.isEnrolled;
    } catch (error) {
      console.error('Error checking enrollment:', error);
      return false;
    }
  };

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        setError(null);
        // console.log('Fetching course with ID:', courseId);
        const url = `http://localhost:5000/api/courses/long/${courseId}`;
        // console.log('API URL:', url);
        const res = await axios.get(url);
        // console.log('API Response:', res.data);
        const data = res.data && res.data.course ? res.data.course : res.data;
        setCourseData(data || null);

        // Check enrollment status if user is logged in
        const token = localStorage.getItem('authToken');
        if (token) {
          await checkEnrollmentStatus(token, courseId);
        }
      } catch (err) {
        // console.error('Error fetching course:', err);
        if (
          err.response &&
          err.response.data &&
          typeof err.response.data === 'string' &&
          err.response.data.includes('<!DOCTYPE')
        ) {
          setError(
            'Received HTML instead of JSON. Check if backend is running and API endpoint is correct.'
          );
        } else {
          setError(`Failed to load course details: ${err.message}`);
        }
      } finally {
        setLoading(false);
      }
    };
    if (courseId) {
      // console.log('Course ID found:', courseId);
      fetchCourse();
    } else {
      // console.log('No course ID found in hash');
      setError('No course ID provided');
      setLoading(false);
    }
  }, [courseId]);

  const getCategoryColor = (category) => {
    const colors = {
      Fitness: 'bg-green-100 text-green-800',
      Meditation: 'bg-green-50 text-green-700',
      Activism: 'bg-green-200 text-green-900',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const handleEnrollClick = async () => {
    // Check if user is logged in
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');

    console.log('Token:', token ? 'Present' : 'Missing');
    console.log('User Data:', userData ? 'Present' : 'Missing');

    if (!token || !userData) {
      console.log('User not logged in, redirecting to login...');
      // Save current course page URL to localStorage
      localStorage.setItem('redirectAfterLogin', window.location.href);
      navigate('/login');
      return;
    }

    try {
      setProcessing(true);
      console.log('Creating order for course:', courseData.id);
      console.log('Course price:', courseData.price);
      
      // Convert USD to INR for processing
      const usdToInrRate = 83;
      const amountInInr = Math.round(courseData.price * usdToInrRate);
      
      // Create order
      const orderResponse = await axios.post(
        'http://localhost:5000/api/payments/create-order',
        {
          courseId: courseData.id,
          amount: amountInInr // Send amount in INR
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('Order created:', orderResponse.data);

      const { orderId, amount, currency, keyId } = orderResponse.data;

      // Initialize Razorpay
      const options = {
        key: keyId,
        amount: amount,
        currency: 'INR',
        name: 'EcoFit',
        description: `Payment for ${courseData.title}`,
        notes: {
          courseId: courseData.id
        },
        prefill: {
          name: JSON.parse(userData).firstName + ' ' + JSON.parse(userData).lastName,
          email: JSON.parse(userData).email,
          contact: JSON.parse(userData).phone || ''
        },
        config: {
          display: {
            blocks: {
              utib: { //axis block
                name: "Pay using Axis Bank",
                instruments: [
                  {
                    method: "card",
                    channels: ["card"]
                  },
                  {
                    method: "netbanking"
                  },
                  {
                    method: "upi"
                  }
                ]
              },
              other: { //other block
                name: "Other Payment Methods",
                instruments: [
                  {
                    method: "card",
                    channels: ["card"]
                  },
                  {
                    method: "netbanking"
                  },
                  {
                    method: "upi"
                  }
                ]
              }
            },
            sequence: ["block.utib", "block.other"],
            preferences: {
              show_default_blocks: false
            }
          }
        },
        modal: {
          confirm_close: true,
          escape: false,
          animation: true
        },
        retry: {
          enabled: true,
          max_count: 3
        },
        theme: {
          color: "#06402a",
          backdrop_color: "rgba(0,0,0,0.7)"
        },
        name: "EcoFit",
        description: `Enrollment for ${courseData.title}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            console.log('Payment success response:', response);
            
            // Verify payment
            const verifyResponse = await axios.post(
              'http://localhost:5000/api/payments/verify',
              {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                courseId: courseData.id,
                amount: amount
              },
              {
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              }
            );

            console.log('Verification response:', verifyResponse.data);

            // Show success toast
            toast.success('🎉 Payment successful! You are now enrolled in the course.', {
              position: "top-center",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });

            // Navigate to dashboard after a short delay to allow toast to be seen
            setTimeout(() => {
              navigate('/dashboard');
            }, 2000);
          } catch (error) {
            console.error('Payment verification failed:', error);
            let errorMessage = 'Payment verification failed. ';
            
            if (error.response) {
              console.error('Error response:', error.response.data);
              errorMessage += error.response.data.message || '';
            }
            
            // Show error toast
            toast.error(errorMessage + ' Please contact support if the issue persists.', {
              position: "top-center",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            
            // Log additional details for debugging
            console.log('Full error details:', {
              status: error.response?.status,
              data: error.response?.data,
              headers: error.response?.headers
            });
          }
        },
        prefill: {
          email: JSON.parse(userData).email,
          contact: JSON.parse(userData).phone || ''
        },
        theme: {
          color: "#06402a"
        }
      };

      const rzp = new window.Razorpay(options);

      // Handle payment failure
      rzp.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        toast.error(`Payment failed: ${response.error.description}`, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      });

      // Handle modal closing
      rzp.on('modal.closed', function () {
        setProcessing(false);
      });

      rzp.open();

      // Handle payment timeout
      setTimeout(() => {
        if (processing) {
          setProcessing(false);
        }
      }, 300000); // 5 minutes timeout
    } catch (error) {
      console.error('Error initiating payment:', error);
      toast.error('Failed to initiate payment. Please try again.', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }
  if (error || !courseData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error || 'Course not found'}
      </div>
    );
  }

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <div
        className="min-h-screen bg-white"
        style={{ fontFamily: 'Lexend, "Noto Sans", sans-serif' }}
      >
      <div className="px-4 sm:px-6 lg:px-12 xl:px-32 2xl:px-64 flex flex-1 justify-center py-8">
        <div className="layout-content-container flex flex-col w-full max-w-6xl 2xl:max-w-7xl flex-1">
          {/* Course Header */}
          <div className="grid lg:grid-cols-3 gap-8 xl:gap-12 2xl:gap-16 mb-12">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-mono text-sm font-bold px-3 py-1 rounded-lg"
                  style={{ color: '#06402a', backgroundColor: '#C8E6CA' }}
                >
                  {courseData.id}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                    courseData.category
                  )}`}
                >
                  {courseData.category}
                </span>
              </div>
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold leading-tight mb-6"
                style={{ color: '#121712' }}
              >
                {courseData.title}
              </h1>
              <p
                className="text-lg lg:text-xl 2xl:text-2xl leading-relaxed mb-8"
                style={{ color: '#658665' }}
              >
                {courseData.overview ||
                  courseData.description ||
                  'No description available'}
              </p>
              <div className="flex flex-wrap gap-6 xl:gap-10 mb-8">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: '#06402a' }}
                  ></div>
                  <span style={{ color: '#658665' }}>
                    {courseData.duration}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: '#658665' }}
                  ></div>
                  <span style={{ color: '#658665' }}>
                    {courseData.totalModules} modules
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: '#00ff40ff' }}
                  ></div>
                  <span style={{ color: '#658665' }}>
                    {courseData.studentsEnrolled} students
                  </span>
                </div>
              </div>
            </div>
            {/* Course Card */}
            <div className="lg:col-span-1 flex">
              <div className="bg-white rounded-2xl shadow-lg border p-6 xl:p-8 2xl:p-10 w-full flex flex-col justify-between" style={{ borderColor: '#f0f4f0' }}>
                <div
                  className="w-full h-48 xl:h-56 2xl:h-64 bg-center bg-cover rounded-xl mb-6 relative"
                  style={{ backgroundImage: `url("${courseData.thumbnail}")` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                </div>
                <div className="text-center mb-6">
                  <div className="text-3xl xl:text-4xl font-bold mb-2" style={{ color: '#06402a' }}>
                    ${courseData.price} USD
                  </div>
                  <p className="text-sm xl:text-base" style={{ color: '#658665' }}>
                    One-time payment (Processed in USD)
                  </p>
                </div>
                <button
                  className="w-full font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 mb-4 text-base xl:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ 
                    backgroundColor: isEnrolled ? '#658665' : '#06402a', 
                    color: '#C8E6CA' 
                  }}
                  onClick={isEnrolled ? () => navigate('/dashboard') : handleEnrollClick}
                  disabled={processing || isEnrolled}
                >
                  {processing ? 'Processing...' : 
                   isEnrolled ? 'Already Enrolled - Go to Dashboard' : 
                   'Enroll Now'}
                </button>
                <div className="text-center text-sm xl:text-base" style={{ color: '#658665' }}>
                  <p>30-day money-back guarantee</p>
                  <p>Lifetime access included</p>
                </div>
              </div>
            </div>
          </div>
          {/* Course Modules */}
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-bold" style={{ color: '#121712' }}>
                Course Modules
              </h2>
              <div
                className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold"
                style={{ backgroundColor: '#C8E6CA', color: '#06402a' }}
              >
                {courseData.modules?.length || 0} modules
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4 xl:space-y-6">
              {(courseData.modules || []).map((module, index) => (
                <div
                  key={module.id || index}
                  className="bg-white rounded-lg sm:rounded-xl border shadow-sm hover:shadow-md transition-all duration-300"
                  style={{ borderColor: '#f0f4f0' }}
                >
                  <div className="p-4 sm:p-6 xl:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 xl:gap-8">
                      <div
                        className="w-full h-32 sm:w-20 sm:h-20 xl:w-32 xl:h-32 bg-center bg-cover rounded-lg flex-shrink-0 order-1 sm:order-none"
                        style={{ backgroundImage: `url("${module.thumbnail}")` }}
                      ></div>
                      <div className="flex-1 order-2 sm:order-none">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                          <span
                            className="font-mono text-xs xl:text-sm font-bold px-2 py-1 rounded"
                            style={{ color: '#06402a', backgroundColor: '#C8E6CA' }}
                          >
                            Module {index + 1}
                          </span>
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm xl:text-base" style={{ color: '#658665' }}>
                            <span>{module.duration}</span>
                            <span>{module.lessons} lessons</span>
                          </div>
                        </div>
                        <h3
                          className="text-base sm:text-lg xl:text-xl font-semibold mb-2"
                          style={{ color: '#121712' }}
                        >
                          {module.title}
                        </h3>
                        <p className="text-sm xl:text-base leading-relaxed" style={{ color: '#658665' }}>
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Instructor Section */}
          <div className="bg-white rounded-lg sm:rounded-2xl border p-4 sm:p-6 lg:p-8 xl:p-12 mb-8 sm:mb-12" style={{ borderColor: '#f0f4f0' }}>
            <h3 className="text-xl sm:text-2xl xl:text-3xl font-bold mb-4 sm:mb-6" style={{ color: '#121712' }}>
              Meet Your Instructor
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 xl:gap-10">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 xl:w-32 xl:h-32 bg-center bg-cover rounded-full flex-shrink-0 mx-auto sm:mx-0"
                style={{ backgroundImage: `url("${courseData.instructorImage}")` }}
              ></div>
              <div className="text-center sm:text-left">
                <h4 className="text-lg sm:text-xl xl:text-2xl font-semibold mb-2" style={{ color: '#06402a' }}>
                  {courseData.instructor}
                </h4>
                <p className="text-sm sm:text-base xl:text-lg leading-relaxed" style={{ color: '#658665' }}>
                  {courseData.instructorDetail}
                </p>
              </div>
            </div>
          </div>
          {/* Call to Action */}
          <div className="text-center p-6 sm:p-8 xl:p-12 rounded-lg sm:rounded-2xl" style={{ backgroundColor: '#06402a', color: '#C8E6CA' }}>
            <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-3 sm:mb-4">
              Ready to Start ?
            </h3>
            <p className="mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base xl:text-lg">
              {courseData.studentsEnrolled} people are already learning through this course.
            </p>
            <button
              className="font-semibold py-3 sm:py-4 xl:py-5 px-6 sm:px-8 xl:px-12 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base xl:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#C8E6CA', color: '#06402a' }}
              onClick={handleEnrollClick}
              disabled={processing}
            >
              {processing ? 'Processing...' : `              Enroll Now - ${courseData.price} USD`}
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CoursedescpDynamic;
