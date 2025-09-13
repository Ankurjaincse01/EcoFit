import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import LogoutConfirmation from './LogoutConfirmation.jsx';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check authentication status on component mount and route changes
    console.log('Component mounted or route changed:', location.pathname); // Debug log
    checkAuthStatus();
  }, [location.pathname]);

  // Listen for storage changes (when user logs in from another tab or component)
  useEffect(() => {
    const handleStorageChange = () => {
      checkAuthStatus();
    };

    // Listen for custom login event
    const handleLoginEvent = () => {
      checkAuthStatus();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userLoggedIn', handleLoginEvent);
    window.addEventListener('userLoggedOut', handleLoginEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userLoggedIn', handleLoginEvent);
      window.removeEventListener('userLoggedOut', handleLoginEvent);
    };
  }, []);

  // Block/unblock scrolling when mobile menu is open or logout confirmation is showing
  useEffect(() => {
    if (isMenuOpen || showLogoutConfirm) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isMenuOpen, showLogoutConfirm]);

  const checkAuthStatus = () => {
    try {
      const token = localStorage.getItem('authToken');
      const userData = localStorage.getItem('user');
      
      console.log('Checking auth status:', { token: !!token, userData: !!userData }); // Debug log
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        console.log('Setting user:', parsedUser); // Debug log
        setUser(parsedUser);
      } else {
        console.log('No auth data found'); // Debug log
        setUser(null);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setUser(null);
    }
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('registrationEmail');
    localStorage.removeItem('verifiedEmail');
    setUser(null);
    setIsProfileDropdownOpen(false);
    setIsMenuOpen(false);
    setIsMobileProfileOpen(false);
    setShowLogoutConfirm(false);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('userLoggedOut'));
    
    navigate('/login');
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsProfileDropdownOpen(false);
    setIsMobileProfileOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileDropdownOpen(false);
    setIsMobileProfileOpen(false);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const toggleMobileProfile = () => {
    setIsMobileProfileOpen(!isMobileProfileOpen);
  };

  const getInitials = (firstName, lastName) => {
    if (!firstName) return 'U';
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
    return firstInitial + lastInitial;
  };

  const truncateEmail = (email) => {
    if (!email) return '';
    if (email.length <= 20) return email;
    return email.substring(0, 17) + '...';
  };

  

  const ProfileIcon = ({ user }) => (
    <div className="relative">
      <button 
        onClick={toggleProfileDropdown}
        className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-2 transition-colors duration-200"
      >
        <div className="w-8 h-8 bg-[#06402a] text-[#C8E6CA] rounded-full flex items-center justify-center font-semibold text-sm border border-[#053019]">
          {getInitials(user.firstName, user.lastName)}
        </div>
        <span className="text-[#121712] text-sm font-medium hidden sm:block">
          {user.firstName} {user.lastName}
        </span>
        <svg 
          className={`w-4 h-4 text-[#121712] transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isProfileDropdownOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-2">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900 truncate">{user.firstName} {user.lastName}</p>
              <p className="text-sm text-gray-500 truncate" title={user.email}>{truncateEmail(user.email)}</p>
            </div>
            <Link 
              to="/dashboard" 
              onClick={closeMenu}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 no-underline"
            >
              Dashboard
            </Link>
            <Link 
              to="/profile" 
              onClick={closeMenu}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 no-underline"
            >
              Profile Settings
            </Link>
            <Link 
              to="/my-courses" 
              onClick={closeMenu}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 no-underline"
            >
              My Courses
            </Link>
            <button 
              onClick={handleLogoutClick}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const AuthButton = () => {
    console.log('AuthButton rendering, user:', user); // Debug log
    
    if (user) {
      return <ProfileIcon user={user} />;
    }
    return (
      <div className="flex items-center gap-3">
        <Link 
          to="/login" 
          className="flex min-w-[80px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 border border-[#06402a] text-[#06402a] text-sm font-medium leading-normal hover:bg-[#06402a] hover:text-white transition-all duration-200 no-underline"
        >
          <span className="truncate">Login</span>
        </Link>
        <Link 
          to="/register" 
          className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-[#06402a] text-white text-sm font-medium leading-normal hover:bg-[#053019] transition-colors duration-200 no-underline"
        >
          <span className="truncate">Sign Up</span>
        </Link>
      </div>
    );
  };

  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f4f0] px-4 sm:px-6 lg:px-10 py-3 bg-white relative z-40">
        <div className="flex items-center gap-2 sm:gap-4 text-[#121712]">
          <div className="size-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6_330)">
                <path fillRule="evenodd" clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" />
              </g>
              <defs>
                <clipPath id="clip0_6_330"><rect width={48} height={48} fill="white" /></clipPath>
              </defs>
            </svg>
          </div>
          <Link to="/" onClick={closeMenu} className="text-[#121712] text-lg font-bold leading-tight tracking-[-0.015em] no-underline">EcoFit</Link>
        </div>
        
        {/* Mobile menu button */}
        <button className="lg:hidden p-2 z-50" onClick={toggleMenu}>
          {isMenuOpen ? 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            : 
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          }
        </button>

        {/* Desktop navigation */}
        <div className="hidden lg:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <Link to='/' className="text-[#121712] text-sm font-medium leading-normal hover:text-[#06402a] transition-colors duration-200 no-underline">Home</Link>
            <Link to='/about' className="text-[#121712] text-sm font-medium leading-normal hover:text-[#06402a] transition-colors duration-200 no-underline">About</Link>
            <Link to='/courses' className="text-[#121712] text-sm font-medium leading-normal hover:text-[#06402a] transition-colors duration-200 no-underline">Courses</Link>
            <Link to='/community' className="text-[#121712] text-sm font-medium leading-normal hover:text-[#06402a] transition-colors duration-200 no-underline">Community</Link>
            <Link to='/contact' className="text-[#121712] text-sm font-medium leading-normal hover:text-[#06402a] transition-colors duration-200 no-underline">Contact</Link>
            
            <AuthButton />
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-30 overflow-y-auto" id="mobile-menu">
          <div className="flex flex-col h-full pt-16 px-4 pb-6">
            {/* Navigation Links Section */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Navigation</h3>
              <Link onClick={closeMenu} className="text-[#121712] text-base font-medium leading-normal py-2 px-2 hover:text-[#06402a] hover:bg-gray-50 rounded-lg transition-all duration-200 no-underline" to="/">Home</Link>
              <Link onClick={closeMenu} className="text-[#121712] text-base font-medium leading-normal py-2 px-2 hover:text-[#06402a] hover:bg-gray-50 rounded-lg transition-all duration-200 no-underline" to="/about">About</Link>
              <Link onClick={closeMenu} className="text-[#121712] text-base font-medium leading-normal py-2 px-2 hover:text-[#06402a] hover:bg-gray-50 rounded-lg transition-all duration-200 no-underline" to="/courses">Courses</Link>
              <Link onClick={closeMenu} className="text-[#121712] text-base font-medium leading-normal py-2 px-2 hover:text-[#06402a] hover:bg-gray-50 rounded-lg transition-all duration-200 no-underline" to="/community">Community</Link>
              <Link onClick={closeMenu} className="text-[#121712] text-base font-medium leading-normal py-2 px-2 hover:text-[#06402a] hover:bg-gray-50 rounded-lg transition-all duration-200 no-underline" to="/contact">Contact</Link>
            </div>
              
            {/* Account Section */}
            <div className="border-t border-gray-200 mt-6 pt-6">
              {user ? (
                <div>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Account</h3>
                  
                  {/* User Profile Card */}
                  <div className="bg-gradient-to-r from-[#06402a] to-[#053019] text-white rounded-xl p-4 mb-4 shadow-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-[#C8E6CA] text-[#06402a] rounded-full flex items-center justify-center font-bold text-lg border-2 border-white border-opacity-30">
                        {getInitials(user.firstName, user.lastName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-semibold truncate text-white">{user.firstName} {user.lastName}</p>
                        <p className="text-sm text-green-100 truncate opacity-90" title={user.email}>{user.email}</p>
                      </div>
                    </div>
                    
                    {/* Collapsible Account Options */}
                    <button 
                      onClick={toggleMobileProfile}
                      className="flex items-center justify-between w-full text-left text-black bg-white bg-opacity-10 rounded-lg p-3 hover:bg-opacity-20 transition-all duration-200 border border-white border-opacity-20"
                    >
                      <span className="text-sm font-medium text-black">Account Options</span>
                      <svg 
                        className={`w-4 h-4 text-black transition-transform duration-200 ${isMobileProfileOpen ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Expandable Account Links */}
                  {isMobileProfileOpen && (
                    <div className="space-y-1 mb-4 bg-gray-50 rounded-lg p-2">
                      <Link onClick={closeMenu} to="/dashboard" className="flex items-center gap-3 text-gray-700 text-sm font-medium py-2 px-3 hover:bg-white hover:text-[#06402a] rounded-lg transition-all duration-200 no-underline">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        Dashboard
                      </Link>
                      <Link onClick={closeMenu} to="/profile" className="flex items-center gap-3 text-gray-700 text-sm font-medium py-2 px-3 hover:bg-white hover:text-[#06402a] rounded-lg transition-all duration-200 no-underline">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profile Settings
                      </Link>
                      <Link onClick={closeMenu} to="/my-courses" className="flex items-center gap-3 text-gray-700 text-sm font-medium py-2 px-3 hover:bg-white hover:text-[#06402a] rounded-lg transition-all duration-200 no-underline">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        My Courses
                      </Link>
                    </div>
                  )}
                  
                  {/* Logout Button */}
                  <button 
                    onClick={handleLogoutClick} 
                    className="flex items-center justify-center gap-2 w-full bg-red-50 text-red-600 text-sm font-medium py-3 px-4 rounded-lg hover:bg-red-100 transition-all duration-200 border border-red-200"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              ) : (
                <div>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Get Started</h3>
                  <div className="flex flex-col gap-3">
                    <Link onClick={closeMenu} to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 border-2 border-[#06402a] text-[#06402a] text-base font-semibold leading-normal tracking-[0.015em] hover:bg-[#06402a] hover:text-white transition-all duration-200 no-underline">
                      <span className="truncate">Login</span>
                    </Link>
                    <Link onClick={closeMenu} to="/register" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-[#06402a] text-white text-base font-semibold leading-normal tracking-[0.015em] hover:bg-[#053019] transition-colors duration-200 no-underline shadow-lg">
                      <span className="truncate">Sign Up</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      <LogoutConfirmation 
        open={showLogoutConfirm} 
        onCancel={handleLogoutCancel} 
        onConfirm={handleLogoutConfirm} 
      />
    </>
  );
}

export default Navbar;