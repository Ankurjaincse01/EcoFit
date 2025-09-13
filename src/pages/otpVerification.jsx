import React, { useState, useRef, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Simple error page component
const ErrorPage = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
      <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
      <p className="text-gray-700 mb-6">
        This page is only accessible after registration.<br />
        Please register first to verify your email.
      </p>
      <Link to="/register" className="text-[#06412e] underline font-medium hover:text-[#083d29] transition-colors">
        Go to Registration
      </Link>
    </div>
  </div>
);

const OtpVerification = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(600);
  const [canResend, setCanResend] = useState(false);
  const [showError, setShowError] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Derive userId from query params and fetch email from backend
  const searchParams = new URLSearchParams(location.search);
  const userId = searchParams.get('uid');
  const [userEmail, setUserEmail] = useState('');
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  // If no registrationEmail, show error page
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/');
      return;
    }

    if (!userId) {
      setShowError(true);
      setIsLoadingUser(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/auth/public/${userId}`);
        const json = await res.json();
        if (json.success && json.user && !json.user.isVerified) {
          setUserEmail(json.user.email);
          setShowError(false);
        } else {
          setShowError(true);
        }
      } catch (e) {
        setShowError(true);
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchUser();
  }, [userId, navigate]);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitted }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      otp1: '',
      otp2: '',
      otp3: '',
      otp4: '',
      otp5: '',
      otp6: ''
    }
  });

  const watchedValues = watch();

  // Countdown timer for resend OTP
  useEffect(() => {
    if (showError) return;
    let timer;
    if (countdown > 0 && !canResend) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [countdown, canResend, showError]);

  // Auto-focus and move to next input
  const handleInputChange = (index, value, onChange) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    
    if (numericValue.length <= 1) {
      onChange(numericValue);
      
      if (numericValue && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  // Handle backspace to move to previous input
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !watchedValues[`otp${index + 1}`] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste functionality
  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text');
    const numericPaste = paste.replace(/[^0-9]/g, '').slice(0, 6);
    
    numericPaste.split('').forEach((digit, index) => {
      if (index < 6) {
        setValue(`otp${index + 1}`, digit);
      }
    });
    
    const nextEmptyIndex = numericPaste.length < 6 ? numericPaste.length : 5;
    inputRefs.current[nextEmptyIndex]?.focus();
  };

  const onSubmit = async (data) => {
    const isFormValid = await trigger();
    
    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);
    
    // Show loading toast
    const loadingToast = toast.loading("Verifying your code...", {
      position: "top-center",
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
    });
    
    try {
      const otpValue = Object.values(data).join('');
      
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          otp: otpValue
        }),
      });

      const result = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success('🎉 OTP verified successfully!', {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          onClose: () => {
            navigate(`/pwd?uid=${userId}`);
          }
        });
        
        // Also navigate after a short delay in case onClose doesn't fire
        setTimeout(() => {
          navigate(`/pwd?uid=${userId}`);
        }, 2000);
      } else {
        toast.error(result.message || 'Invalid OTP. Please try again.', {
          position: "top-center",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    } catch (error) {
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      console.error('OTP verification error:', error);
      toast.error('Verification failed. Please check your connection and try again.', {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    
    // Show loading toast
    const loadingToast = toast.loading("Sending new OTP...", {
      position: "top-center",
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
    });
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail
        }),
      });

      const result = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success('📧 OTP sent successfully to your email!', {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        setCountdown(60);
        setCanResend(false);
      } else {
        toast.error(result.message || 'Failed to resend OTP. Please try again.', {
          position: "top-center",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    } catch (error) {
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      console.error('Resend OTP error:', error);
      toast.error('Failed to resend OTP. Please check your connection and try again.', {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getOtpValue = () => {
    return Object.values(watchedValues).join('');
  };

  if (isLoadingUser) {
    return null;
  }

  if (showError) {
    return <ErrorPage />;
  }

  return (
    <>
      <div className="flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-40 xl:px-60 py-8">
        <div className="w-full max-w-[400px] sm:max-w-[480px] md:max-w-[512px] mx-auto">
          <h2 className="text-[#111816] tracking-light text-xl sm:text-2xl md:text-[28px] font-bold leading-tight px-4 text-center pb-3">
            Verify Your Email
          </h2>
          
          <p className="text-[#61897d] text-base font-normal leading-normal px-4 text-center pb-6">
            We've sent a 6-digit verification code to
            <br />
            <span className="font-medium text-[#111816]">{userEmail}</span>
          </p>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex w-full flex-wrap items-center gap-4 px-4 py-3">
              <label className="flex flex-col flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-4 text-center">
                  Enter Verification Code
                </p>
                <div className="flex justify-center gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5, 6].map((index) => (
                    <Controller
                      key={index}
                      name={`otp${index}`}
                      control={control}
                      rules={{
                        required: 'All digits are required',
                        pattern: {
                          value: /^[0-9]$/,
                          message: 'Please enter a valid digit'
                        }
                      }}
                      render={({ field: { onChange, value } }) => (
                        <input
                          ref={el => inputRefs.current[index - 1] = el}
                          type="text"
                          inputMode="numeric"
                          maxLength="1"
                          value={value}
                          onChange={(e) => handleInputChange(index - 1, e.target.value, onChange)}
                          onKeyDown={(e) => handleKeyDown(index - 1, e)}
                          onPaste={index === 1 ? handlePaste : undefined}
                          style={{
                            backgroundColor: '#f0f4f3',
                            color: '#111816',
                            borderColor: (errors[`otp${index}`] || (isSubmitted && !value)) ? '#ef4444' : '#d1d5db'
                          }}
                          className="w-12 h-12 sm:w-14 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-xl border-2 focus:outline-0 focus:border-[#06412e] transition-colors duration-200"
                        />
                      )}
                    />
                  ))}
                </div>
                {(isSubmitted && getOtpValue().length < 6) && (
                  <p className="text-red-500 text-sm mt-2 text-center">Please enter all 6 digits</p>
                )}
              </label>
            </div>
            
            <div className="flex px-4 py-6">
              <button 
                type="submit"
                disabled={isSubmitting}
                style={{
                  backgroundColor: isSubmitting ? '#9ca3af' : '#06412e', 
                  color: 'white',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
                className="flex min-w-[84px] w-full items-center justify-center overflow-hidden rounded-lg h-10 sm:h-12 px-4 text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all duration-200"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span className="truncate">Verifying...</span>
                  </div>
                ) : (
                  <span className="truncate">Verify OTP</span>
                )}
              </button>
            </div>
          </form>
          
          <div className="flex flex-col items-center justify-center px-4">
            <p className="text-[#61897d] text-sm font-normal leading-normal text-center mb-3">
              Didn't receive the code?
            </p>
            
            {canResend ? (
              <button
                onClick={handleResendOtp}
                disabled={isResending}
                className="text-[#06412e] text-sm font-medium leading-normal underline hover:text-[#083d29] transition-colors duration-200 disabled:opacity-50"
              >
                {isResending ? 'Sending...' : 'Resend OTP'}
              </button>
            ) : (
              <p className="text-[#61897d] text-sm font-normal leading-normal">
                Resend code in {formatTime(countdown)}
              </p>
            )}
          </div>
          
          <div className='flex flex-col items-center justify-center sm:flex-row mt-6'>
            <Link to={'/login'}>
              <p className="text-[#61897d] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline cursor-pointer hover:text-[#06412e] transition-colors">
                Back to Login
              </p>
            </Link>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{
          fontSize: '14px',
          fontWeight: '500',
        }}
        toastStyle={{
          borderRadius: '12px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          border: '1px solid #e5e7eb',
        }}
      />

      <style jsx>{`
        /* Custom toast styles */
        .Toastify__toast--success {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
        }
        
        .Toastify__toast--error {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
        }
        
        .Toastify__toast--loading {
          background: linear-gradient(135deg, #06402a 0%, #053019 100%);
          color: white;
        }
        
        .Toastify__progress-bar--success {
          background: rgba(255, 255, 255, 0.7);
        }
        
        .Toastify__progress-bar--error {
          background: rgba(255, 255, 255, 0.7);
        }
        
        .Toastify__progress-bar--loading {
          background: rgba(255, 255, 255, 0.7);
        }
      `}</style>
    </>
  );
};

export default OtpVerification;