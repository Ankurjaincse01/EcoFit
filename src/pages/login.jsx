import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Redirect to dashboard if already logged in (validate token with backend)
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) return;
    const verify = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await res.json();
        if (json.success) {
          navigate('/dashboard', { replace: true });
        }
      } catch (e) {
        // ignore and stay on login
      }
    };
    verify();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isValid, isSubmitted }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  });

  const onSubmit = async (data) => {
    const isFormValid = await trigger();
    
    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);
    
    // Show loading toast
    const loadingToast = toast.loading("Signing you in...", {
      position: "top-center",
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
    });
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        }),
      });

      const result = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success('🎉 Login successful! Welcome back!', {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          onClose: () => {
            // Store token and user data
            localStorage.setItem('authToken', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));
            
            // Navigate to dashboard or home page
            navigate('/dashboard');
          }
        });
        
        // Also navigate after a short delay in case onClose doesn't fire
        setTimeout(() => {
          localStorage.setItem('authToken', result.token);
          localStorage.setItem('user', JSON.stringify(result.user));
          navigate('/dashboard');
        }, 2000);
      } else {
        toast.error(result.message || 'Login failed. Please try again.', {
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
      
      console.error('Login error:', error);
      toast.error('Login failed. Please check your connection and try again.', {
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-40 xl:px-60 py-8">
        <div className="w-full max-w-[400px] sm:max-w-[480px] md:max-w-[512px] mx-auto">
          <h2 className="text-[#111816] tracking-light text-xl sm:text-2xl md:text-[28px] font-bold leading-tight px-4 text-center pb-3">
            Welcome back
          </h2>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex w-full flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  Email 
                </p>
                <input 
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                  type="email"
                  placeholder="Enter your email" 
                  style={{
                    backgroundColor: '#f0f4f3', 
                    color: '#111816',
                    borderColor: (errors.email || isSubmitted) && errors.email ? '#ef4444' : 'transparent'
                  }}
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 text-base font-normal leading-normal" 
                />
                {(errors.email || isSubmitted) && errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </label>
            </div>
            
            <div className="flex w-full flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  Password
                </p>
                <div className="relative">
                  <input 
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters long'
                      }
                    })}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password" 
                    autoComplete="current-password"
                    style={{
                      backgroundColor: '#f0f4f3', 
                      color: '#111816',
                      borderColor: (errors.password || isSubmitted) && errors.password ? '#ef4444' : 'transparent',
                      WebkitTextSecurity: showPassword ? 'none' : 'disc'
                    }}
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 pr-12 text-base font-normal leading-normal password-input" 
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#06412e] focus:outline-none transition-colors duration-200"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 11-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.639 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.639 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </button>
                </div>
                {(errors.password || isSubmitted) && errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </label>
            </div>
            
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between">
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input 
                  {...register('rememberMe')}
                  type="checkbox" 
                  style={{accentColor: '#06412e'}}
                  className="h-5 w-5 rounded border-2 bg-transparent focus:ring-0 focus:ring-offset-0 focus:outline-none" 
                />
                <p className="text-[#111816] text-base font-normal leading-normal truncate">
                  Remember me
                </p>
              </label>
            </div>
            
            <div className="flex px-4 py-3">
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
                    <span className="truncate">Signing in...</span>
                  </div>
                ) : (
                  <span className="truncate">Login</span>
                )}
              </button>
            </div>
          </form>
          
          <div className='flex flex-col items-center justify-center sm:flex-row'>
            <Link to={'/register'}>
              <p className="text-[#61897d] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline cursor-pointer hover:text-[#06412e] transition-colors">
                Don't have an account? Sign up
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
        /* CSS to hide browser's built-in password reveal button */
        .password-input::-ms-reveal,
        .password-input::-ms-clear {
          display: none;
        }
        
        .password-input::-webkit-credentials-auto-fill-button {
          display: none !important;
          visibility: hidden;
          pointer-events: none;
          position: absolute;
          right: 0;
        }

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

export default Login;