import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AuthActions from '../actions/AuthActions'; // Ensure this contains getMe or getProfile

// Import all required background shapes and illustrations
import shape1 from '../assets/images/shape1.svg';
import darkShape from '../assets/images/dark_shape.svg';
import shape2 from '../assets/images/shape2.svg';
import darkShape1 from '../assets/images/dark_shape1.svg';
import shape3 from '../assets/images/shape3.svg';
import darkShape2 from '../assets/images/dark_shape2.svg';
import loginImg from '../assets/images/login.png';
import logo from '../assets/images/logo.svg';
import googleIcon from '../assets/images/google.svg';

export default function Login() {
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: true
  });

  // Track field validation errors individually
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const finalValue = type === 'checkbox' || type === 'radio' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue
    }));

    // Dynamic error removal as the user modifies text
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Form Submission and Validation
  const handleLogin = async (e) => {
  e.preventDefault();

  const { email, password } = formData;
  const validationErrors = {};

  // Validation Checks
  if (!email.trim()) {
    validationErrors.email = 'Email address is required.';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      validationErrors.email = 'Please enter a valid email address.';
    }
  }

  if (!password) {
    validationErrors.password = 'Password is required.';
  }

  // Stop execution if individual field failures exist
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    toast.error('Please fix the errors below.');
    return;
  }

  const payload = {
    email: email.trim(),
    password: password
  };

  try {
    setLoading(true);

    // 1. Call Login API
    const loginResponse = await AuthActions.loginUser(payload);
    const loginData = loginResponse && loginResponse.data ? loginResponse.data : loginResponse;

    if (loginData && loginData.success === true) {
      const token = loginData.data?.access_token;
      
      if (token) {
        // Store token immediately to preserve authentication state context
        localStorage.setItem('access_token', token);

        try {
          // 2. Call Profile "/me" API passing the fresh token down directly 
          // to circumvent localStorage write asynchronous sync latency
          const profileResponse = await AuthActions.getMyProfile(token); 
          const profileData = profileResponse && profileResponse.data ? profileResponse.data : profileResponse;

          if (profileData && profileData.success === true) {
            const user = profileData.data;
            
            // Persist profile variables cleanly so feed/navigation structures can read them
            localStorage.setItem('user_first_name', user.first_name);
            localStorage.setItem('user_last_name', user.last_name);
            localStorage.setItem('user_email', user.email);

            // Personalized validation welcome toast greeting banner
            toast.success(`Welcome back, ${user.first_name} ${user.last_name}!`);
          } else {
            toast.success('Login successful!');
          }
        } catch (profileError) {
          console.error('Failed to fetch user profile data profile metadata context:', profileError);
          toast.success('Login successful!');
        }
      }

      setErrors({});
      
      // Timeout buffer gives the success toast animation time to clear smoothly
      setTimeout(() => {
        navigate('/feed');
      }, 1500);
    } else {
      const errMsg = loginData && loginData.error ? loginData.error : 'Login failed. Please check your credentials.';
      toast.error(errMsg);
    }
  } catch (error) {
    const serverErrorMessage = error.response?.data?.error || 'Something went wrong. Please try again later.';
    toast.error(serverErrorMessage);
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="_social_login_wrapper _layout_main_wrapper">
      <ToastContainer position="top-right" autoClose={3000} />
      {/* Background Decorational Shapes */}
      <div className="_shape_one">
        <img src={shape1} alt="" className="_shape_img" />
        <img src={darkShape} alt="" className="_dark_shape" />
      </div>
      <div className="_shape_two">
        <img src={shape2} alt="" className="_shape_img" />
        <img src={darkShape1} alt="" className="_dark_shape _dark_shape_opacity" />
      </div>
      <div className="_shape_three">
        <img src={shape3} alt="" className="_shape_img" />
        <img src={darkShape2} alt="" className="_dark_shape _dark_shape_opacity" />
      </div>

      <div className="_social_login_wrap">
        <div className="container">
          <div className="row align-items-center">
            
            {/* Left Column: Core Layout Graphic Illustration */}
            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_login_left">
                <div className="_social_login_left_image">
                  <img src={loginImg} alt="Login Banner" className="_left_img" />
                </div>
              </div>
            </div>

            {/* Right Column: Interaction Form Panel */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_login_content">
                <div className="_social_login_left_logo _mar_b28">
                  <img src={logo} alt="BuddyScript Logo" className="_left_logo" />
                </div>
                <p className="_social_login_content_para _mar_b8">Welcome back</p>
                <h4 className="_social_login_content_title _titl4 _mar_b50">Login to your account</h4>
                
                {/* Third-Party Authentication Entry Point */}
                <button type="button" className="_social_login_content_btn _mar_b40">
                  <img src={googleIcon} alt="Google Identity Logo" className="_google_img" /> 
                  <span>Or sign-in with google</span>
                </button>
                
                <div className="_social_login_content_bottom_txt _mar_b40"> 
                  <span>Or</span>
                </div>

                {/* Main Form Fields */}
                <form className="_social_login_form" onSubmit={handleLogin}>
                  <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`form-control _social_login_input ${errors.email ? 'is-invalid' : ''}`} 
                          placeholder="example@mail.com"
                        />
                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">Password</label>
                        <input 
                          type="password" 
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className={`form-control _social_login_input ${errors.password ? 'is-invalid' : ''}`} 
                        />
                        {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Options: Remember Me & Reset Paths */}
                  <div className="row align-items-center">
                    <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                      <div className="form-check _social_login_form_check">
                        <input 
                          className="form-check-input _social_login_form_check_input" 
                          type="checkbox" 
                          name="rememberMe" 
                          id="rememberMeCheckbox" 
                          checked={formData.rememberMe}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label _social_login_form_check_label" htmlFor="rememberMeCheckbox">
                          Remember me
                        </label>
                      </div>
                    </div>
                    <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                      <div className="_social_login_form_left cursor-pointer">
                        <p className="_social_login_form_left_para">Forgot password?</p>
                      </div>
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_login_form_btn _mar_t40 _mar_b60">
                        <button 
                          type="submit" 
                          className="_social_login_form_btn_link _btn1 text-center d-block w-100"
                          disabled={loading}
                        >
                          {loading ? 'Logging in...' : 'Login now'}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                {/* Footer Redirection Options */}
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_bottom_txt">
                      <p className="_social_login_bottom_txt_para">
                        Don't have an account? <Link to="/register">Create New Account</Link>
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}