import React, { useEffect, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const phoneInputRef = useRef(null);
  const itiRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
        // ignore and stay on register
      }
    };
    verify();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isValid }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      agreeToTerms: false
    }
  });

  useEffect(() => {
    if (phoneInputRef.current && window.intlTelInput) {
      itiRef.current = window.intlTelInput(phoneInputRef.current, {
        initialCountry: "auto",
        geoIpLookup: function(success, failure) {
          fetch('https://ipapi.co/json')
            .then(function(res) { return res.json(); })
            .then(function(data) { success(data.country_code); })
            .catch(function() { success("us"); });
        },
        utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/11.0.4/js/utils.js",
        separateDialCode: true,
        formatOnDisplay: true,
        autoHideDialCode: false,
        nationalMode: false,
        preferredCountries: ['us', 'gb', 'in', 'au', 'ca'],
      });

      phoneInputRef.current.addEventListener('countrychange', function() {
        const countryData = itiRef.current.getSelectedCountryData();
        console.log('Country changed to:', countryData);
      });

      phoneInputRef.current.addEventListener('input', function() {
        const phoneNumber = itiRef.current.getNumber();
        setValue('phone', phoneNumber, { shouldValidate: true });
      });
    }

    return () => {
      if (itiRef.current) {
        itiRef.current.destroy();
      }
    };
  }, [setValue]);

  const validatePhoneNumber = (value) => {
    if (!value) return 'Phone number is required';
    if (itiRef.current) {
      const isValid = itiRef.current.isValidNumber();
      return isValid || 'Please enter a valid phone number';
    }
    return true;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Show loading toast
    const loadingToast = toast.loading("Creating your account...", {
      position: "top-center",
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
    });
    
    try {
      let fullPhoneNumber = data.phone;
      
      if (itiRef.current) {
        const isValid = itiRef.current.isValidNumber();
        fullPhoneNumber = itiRef.current.getNumber();
        
        if (!isValid) {
          toast.dismiss(loadingToast);
          toast.error('Please enter a valid phone number', {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          setIsSubmitting(false);
          return;
        }
      }

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: fullPhoneNumber,
          agreeToTerms: data.agreeToTerms
        }),
      });

      const result = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (result.success) {
        toast.success('🎉 Registration successful! OTP sent to your email.', {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          onClose: () => {
            // Navigate to OTP with userId from server
            navigate(`/otp?uid=${result.userId}`);
          }
        });
        
        // Also navigate after a short delay in case onClose doesn't fire
        setTimeout(() => {
          navigate(`/otp?uid=${result.userId}`);
        }, 3000);
      } else {
        toast.error(result.message || 'Registration failed. Please try again.', {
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
      
      console.error('Registration error:', error);
      toast.error('Registration failed. Please check your connection and try again.', {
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

  return (
    <>
      <div className="flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-40 xl:px-60 py-8">
        <div className="w-full max-w-[400px] sm:max-w-[480px] md:max-w-[512px] mx-auto">
          <h2 className="text-[#111816] tracking-light text-xl sm:text-2xl md:text-[28px] font-bold leading-tight px-4 text-center pb-3">
            Create Account
          </h2>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex w-full flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  First Name
                </p>
                <input 
                  {...register('firstName', {
                    required: 'First name is required',
                    minLength: {
                      value: 2,
                      message: 'First name must be at least 2 characters long'
                    },
                    pattern: {
                      value: /^[^\s]+$/,
                      message: 'Spaces are not allowed in first name'
                    },
                    onChange: (e) => {
                      e.target.value = e.target.value.replace(/\s/g, '');
                    }
                  })}
                  placeholder="Enter first name" 
                  style={{
                    backgroundColor: '#f0f4f3', 
                    color: '#111816',
                    borderColor: errors.firstName ? '#ef4444' : 'transparent'
                  }}
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 text-base font-normal leading-normal" 
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                )}
              </label>
            </div>
            
            <div className="flex w-full flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  Last Name
                </p>
                <input 
                  {...register('lastName', {
                    required: 'Last name is required'
                  })}
                  placeholder="Enter last name" 
                  style={{
                    backgroundColor: '#f0f4f3', 
                    color: '#111816',
                    borderColor: errors.lastName ? '#ef4444' : 'transparent'
                  }}
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 text-base font-normal leading-normal" 
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                )}
              </label>
            </div>
            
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
                    borderColor: errors.email ? '#ef4444' : 'transparent'
                  }}
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 text-base font-normal leading-normal" 
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </label>
            </div>
            
            <div className="flex w-full flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#111816] text-base font-medium leading-normal pb-2">
                  WhatsApp Number
                </p>
                <Controller
                  name="phone"
                  control={control}
                  rules={{ 
                    required: 'Phone number is required',
                    validate: validatePhoneNumber
                  }}
                  render={({ field }) => (
                    <input 
                      {...field}
                      ref={phoneInputRef}
                      id='mobile_code'
                      type="tel"
                      placeholder="Enter number" 
                      style={{
                        backgroundColor: '#f0f4f3', 
                        color: '#111816',
                        borderColor: errors.phone ? '#ef4444' : 'transparent'
                      }}
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl focus:outline-0 focus:ring-0 border focus:border-blue-500 h-14 p-4 text-base font-normal leading-normal" 
                    />
                  )}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </label>
            </div>
            
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between">
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input 
                  {...register('agreeToTerms', {
                    required: 'You must agree to the Terms & Conditions'
                  })}
                  type="checkbox" 
                  style={{accentColor: '#06412e'}}
                  className="h-5 w-5 rounded border-2 bg-transparent focus:ring-0 focus:ring-offset-0 focus:outline-none" 
                />
                <p className="text-[#111816] text-base font-normal leading-normal truncate">
                  I agree to the Terms & Conditions
                </p>
              </label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-red-500 text-sm mt-1 px-4">{errors.agreeToTerms.message}</p>
            )}
            
            <div className="flex px-4 py-3">
              <button 
                type="submit"
                disabled={isSubmitting || !isValid}
                style={{
                  backgroundColor: isSubmitting || !isValid ? '#9ca3af' : '#06412e', 
                  color: 'white',
                  cursor: isSubmitting || !isValid ? 'not-allowed' : 'pointer'
                }}
                className="flex min-w-[84px] w-full items-center justify-center overflow-hidden rounded-lg h-10 sm:h-12 px-4 text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-all duration-200"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span className="truncate">Creating Account...</span>
                  </div>
                ) : (
                  <span className="truncate">Create Account</span>
                )}
              </button>
            </div>
          </form>
          <Link to={'/login'}> 
            <p className="text-[#61897d] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline cursor-pointer hover:text-[#06412e] transition-colors">
              Already have an account? Sign in
            </p>
          </Link>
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
        .iti {
          width: 100% !important;
        }
        
        .iti__country-list {
          border-radius: 12px !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
          border: 1px solid #e5e7eb !important;
        }
        
        .iti__selected-flag {
          background-color: #f0f4f3 !important;
          border-radius: 12px 0 0 12px !important;
          border-right: 1px solid #d1d5db !important;
          padding: 0 8px !important;
        }
        
        .iti__selected-flag:hover {
          background-color: #e8ede8 !important;
        }
        
        .iti input[type=tel] {
          border-radius: 0 12px 12px 0 !important;
          padding-left: 90px !important;
        }
        
        .iti__selected-flag {
          width: 80px !important;
          border-radius: 10px;
        }
        
        .iti__country-list {
          z-index: 1000 !important;
        }
        
        .iti__dial-code {
          color: #111816 !important;
        }
        
        .iti__selected-dial-code {
          color: #111816 !important;
        }
        
        .iti__country-name {
          color: #111816 !important;
        }
        
        .iti__country {
          padding: 8px 12px !important;
        }
        
        .iti__country:hover {
          background-color: #f0f4f3 !important;
        }
        
        .iti__highlight {
          background-color: #f0fdf4 !important;
          color: white !important;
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

export default Register;