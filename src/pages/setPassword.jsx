import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SetPassword = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch email using uid from query; guard against logged-in users
  const searchParams = new URLSearchParams(location.search);
  const userId = searchParams.get('uid');
  const [userEmail, setUserEmail] = useState('');
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/');
      return;
    }

    if (!userId) {
      navigate('/register');
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/auth/public/${userId}`);
        const json = await res.json();
        if (json.success && json.user && json.user.isVerified) {
          setUserEmail(json.user.email);
        } else {
          // If not verified yet, send them back to OTP
          navigate(`/otp?uid=${userId}`);
        }
      } catch (e) {
        navigate('/register');
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUser();
  }, [userId, navigate]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      password: '',
      confirmPassword: ''
    }
  });

  const watchPassword = watch('password');
  const watchConfirmPassword = watch('confirmPassword');

  // Password validation rules
  const passwordValidation = {
    minLength: watchPassword.length >= 6,
    hasNumber: /\d/.test(watchPassword),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(watchPassword)
  };

  const isPasswordValid = Object.values(passwordValidation).every(Boolean);

  const onSubmit = async (data) => {
    if (!isPasswordValid) {
      toast.error('Please ensure your password meets all requirements.', {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      return;
    }

    setIsSubmitting(true);
    
    // Show loading toast
    const loadingToast = toast.loading("Setting up your password...", {
      position: "top-center",
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
    });
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/set-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          password: data.password
        }),
      });

      const result = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success('🎉 Password set successfully! You can now login.', {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          onClose: () => {
            navigate('/login');
          }
        });
        
        // Also navigate after a short delay in case onClose doesn't fire
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        toast.error(result.message || 'Failed to set password. Please try again.', {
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
      
      console.error('Set password error:', error);
      toast.error('Failed to set password. Please check your connection and try again.', {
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

  const ValidationItem = ({ isValid, text }) => (
    <div className={`flex items-center gap-2 text-sm transition-colors duration-200 ${
      isValid ? 'text-green-600' : 'text-gray-500'
    }`}>
      {isValid ? (
        <Check className="w-4 h-4 text-green-600" />
      ) : (
        <X className="w-4 h-4 text-gray-400" />
      )}
      <span>{text}</span>
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-40 xl:px-60 py-8">
        <div className="w-full max-w-[400px] sm:max-w-[480px] md:max-w-[512px] mx-auto">
          <h2 className="text-[#111816] tracking-light text-xl sm:text-2xl md:text-[28px] font-bold leading-tight px-4 text-center pb-3">
            Set Your Password
          </h2>
          
          <p className="text-[#61897d] text-base font-normal leading-normal px-4 text-center pb-6">
            Create a secure password for your account
            <br />
            <span className="font-medium text-[#111816]">{userEmail}</span>
          </p>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Password Field */}
            <div className="flex w-full flex-wrap items-center gap-4 px-4 py-3">
              <label className="flex flex-col flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  New Password
                </p>
                <div className="relative">
                  <input
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      },
                      validate: {
                        hasNumber: (value) => /\d/.test(value) || 'Password must contain at least one number',
                        hasSpecialChar: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value) || 'Password must contain at least one special character'
                      }
                    })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    style={{
                      backgroundColor: '#f0f4f3',
                      color: '#111816',
                      borderColor: errors.password ? '#ef4444' : '#d1d5db'
                    }}
                    className="w-full h-12 px-4 pr-12 rounded-xl border-2 focus:outline-0 focus:border-[#06412e] transition-colors duration-200 text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#61897d] hover:text-[#06412e] transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </label>
            </div>

            {/* Password Requirements */}
            {watchPassword && (
              <div className="px-4 py-2">
                <p className="text-[#111816] text-sm font-medium mb-2">Password Requirements:</p>
                <div className="space-y-1">
                  <ValidationItem 
                    isValid={passwordValidation.minLength} 
                    text="At least 6 characters" 
                  />
                  <ValidationItem 
                    isValid={passwordValidation.hasNumber} 
                    text="Contains at least one number" 
                  />
                  <ValidationItem 
                    isValid={passwordValidation.hasSpecialChar} 
                    text="Contains at least one special character" 
                  />
                </div>
              </div>
            )}

            {/* Confirm Password Field */}
            <div className="flex w-full flex-wrap items-center gap-4 px-4 py-3">
              <label className="flex flex-col flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  Confirm Password
                </p>
                <div className="relative">
                  <input
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: (value) => value === watchPassword || 'Passwords do not match'
                    })}
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    style={{
                      backgroundColor: '#f0f4f3',
                      color: '#111816',
                      borderColor: errors.confirmPassword ? '#ef4444' : '#d1d5db'
                    }}
                    className="w-full h-12 px-4 pr-12 rounded-xl border-2 focus:outline-0 focus:border-[#06412e] transition-colors duration-200 text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#61897d] hover:text-[#06412e] transition-colors duration-200"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
                {watchConfirmPassword && watchPassword && watchConfirmPassword === watchPassword && (
                  <div className="flex items-center gap-2 text-green-600 text-sm mt-1">
                    <Check className="w-4 h-4" />
                    <span>Passwords match</span>
                  </div>
                )}
              </label>
            </div>
            
            <div className="flex px-4 py-6">
              <button 
                type="submit"
                disabled={isSubmitting || !isPasswordValid || watchPassword !== watchConfirmPassword}
                style={{
                  backgroundColor: (isSubmitting || !isPasswordValid || watchPassword !== watchConfirmPassword) ? '#9ca3af' : '#06412e', 
                  color: 'white',
                  cursor: (isSubmitting || !isPasswordValid || watchPassword !== watchConfirmPassword) ? 'not-allowed' : 'pointer'
                }}
                className="flex min-w-[84px] w-full items-center justify-center overflow-hidden rounded-lg h-10 sm:h-12 px-4 text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all duration-200"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span className="truncate">Setting Password...</span>
                  </div>
                ) : (
                  <span className="truncate">Set Password</span>
                )}
              </button>
            </div>
          </form>
          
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

export default SetPassword;