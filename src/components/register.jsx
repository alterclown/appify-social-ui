import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify'; // Imported ToastContainer just in case
import 'react-toastify/dist/ReactToastify.css'; // Ensure CSS is present
import AuthActions from '../actions/AuthActions'; 

// Import all required background shapes and illustrations
import shape1 from '../assets/images/shape1.svg';
import darkShape from '../assets/images/dark_shape.svg';
import shape2 from '../assets/images/shape2.svg';
import darkShape1 from '../assets/images/dark_shape1.svg';
import shape3 from '../assets/images/shape3.svg';
import darkShape2 from '../assets/images/dark_shape2.svg';
import registrationImg from '../assets/images/registration.png';
import registrationDarkImg from '../assets/images/registration1.png';
import logo from '../assets/images/logo.svg';
import googleIcon from '../assets/images/google.svg';

export default function Register() {
  const navigate = useNavigate(); 

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    repeatPassword: '',
    agreeToTerms: true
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

    // Dynamically clear an input field's error when the user starts typing again
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Form Submission and Validation
  const handleRegister = async (e) => {
    e.preventDefault();

    const { firstName, lastName, email, password, repeatPassword, agreeToTerms } = formData;
    const validationErrors = {};

    // 1. Accumulate Validation Checks
    if (!firstName.trim()) {
      validationErrors.firstName = 'First name is required.';
    }
    if (!lastName.trim()) {
      validationErrors.lastName = 'Last name is required.';
    }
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
    } else if (password.length < 6) {
      validationErrors.password = 'Password must be at least 6 characters long.';
    }
    if (password !== repeatPassword) {
      validationErrors.repeatPassword = 'Passwords do not match.';
    }
    if (!agreeToTerms) {
      validationErrors.agreeToTerms = 'You must agree to the terms and conditions.';
    }

    // If there are any validation issues, prevent submission and map errors to the UI
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the validation errors below.');
      return;
    }

    // 2. Prepare Payload matching your cURL schema
    const payload = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim(),
      password: password
    };

    try {
      setLoading(true);
      
      // Call Auth API
      const response = await AuthActions.registerUser(payload);
      const responseData = response && response.data ? response.data : response;
      
      if (responseData && responseData.success === true) {
        // Show the success toast message immediately
        toast.success('Registration successful! Redirecting to login...');
        
        // Clear form inputs and error memory space
        setFormData({ firstName: '', lastName: '', email: '', password: '', repeatPassword: '', agreeToTerms: true });
        setErrors({});
        
        // Redirect to login page after 2 seconds so the animation clears nicely
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        const errMsg = responseData && responseData.error ? responseData.error : 'Registration failed. Please try again.';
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
    <section className="_social_registration_wrapper _layout_main_wrapper">
      {/* Toast container backup to ensure toasts render inside this DOM mount */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Background Shapes */}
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

      <div className="_social_registration_wrap">
        <div className="container">
          <div className="row align-items-center">
            
            {/* Left Column: Illustrations */}
            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_registration_right">
                <div className="_social_registration_right_image">
                  <img src={registrationImg} alt="Registration Visual" />
                </div>
                <div className="_social_registration_right_image_dark">
                  <img src={registrationDarkImg} alt="Registration Visual Dark" />
                </div>
              </div>
            </div>

            {/* Right Column: Registration Form Panel */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_registration_content">
                <div className="_social_registration_right_logo _mar_b28">
                  <img src={logo} alt="BuddyScript Logo" className="_right_logo" />
                </div>
                <p className="_social_registration_content_para _mar_b8">Get Started Now</p>
                <h4 className="_social_registration_content_title _titl4 _mar_b50">Registration</h4>
                
                {/* Oauth Button */}
                <button type="button" className="_social_registration_content_btn _mar_b40">
                  <img src={googleIcon} alt="Google Icon" className="_google_img" /> 
                  <span>Register with google</span>
                </button>
                
                <div className="_social_registration_content_bottom_txt _mar_b40"> 
                  <span>Or</span>
                </div>

                {/* Form Fields */}
                <form className="_social_registration_form" onSubmit={handleRegister}>
                  <div className="row">
                    <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">First Name</label>
                        <input 
                          type="text" 
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`form-control _social_registration_input ${errors.firstName ? 'is-invalid' : ''}`} 
                          placeholder="John"
                        />
                        {errors.firstName && <div className="text-danger small mt-1">{errors.firstName}</div>}
                      </div>
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Last Name</label>
                        <input 
                          type="text" 
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`form-control _social_registration_input ${errors.lastName ? 'is-invalid' : ''}`} 
                          placeholder="Doe"
                        />
                        {errors.lastName && <div className="text-danger small mt-1">{errors.lastName}</div>}
                      </div>
                    </div>
                    
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`form-control _social_registration_input ${errors.email ? 'is-invalid' : ''}`} 
                          placeholder="example@mail.com"
                        />
                        {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Password</label>
                        <input 
                          type="password" 
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className={`form-control _social_registration_input ${errors.password ? 'is-invalid' : ''}`} 
                        />
                        {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Repeat Password</label>
                        <input 
                          type="password" 
                          name="repeatPassword"
                          value={formData.repeatPassword}
                          onChange={handleInputChange}
                          className={`form-control _social_registration_input ${errors.repeatPassword ? 'is-invalid' : ''}`} 
                        />
                        {errors.repeatPassword && <div className="text-danger small mt-1">{errors.repeatPassword}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Terms Checkbox */}
                  <div className="row">
                    <div className="col-lg-12 col-xl-12 col-md-12 col-sm-12">
                      <div className="form-check _social_registration_form_check">
                        <input 
                          className="form-check-input _social_registration_form_check_input" 
                          type="checkbox" 
                          name="agreeToTerms" 
                          id="termsCheckbox" 
                          checked={formData.agreeToTerms}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label _social_registration_form_check_label" htmlFor="termsCheckbox">
                          I agree to terms & conditions
                        </label>
                        {errors.agreeToTerms && <div className="text-danger small d-block mt-1">{errors.agreeToTerms}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Submission and App-Routing */}
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                        <button 
                          type="submit" 
                          className="_social_registration_form_btn_link _btn1 text-center d-block w-100"
                          disabled={loading}
                        >
                          {loading ? 'Registering...' : 'Register Now'}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                {/* Footer Switch View Links */}
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_bottom_txt">
                      <p className="_social_registration_bottom_txt_para">
                        Already have an account? <Link to="/login">Log In Here</Link>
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