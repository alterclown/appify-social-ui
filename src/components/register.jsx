import { Link } from 'react-router-dom';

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
  return (
    <section className="_social_registration_wrapper _layout_main_wrapper">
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
                <form className="_social_registration_form" onSubmit={(e) => e.preventDefault()}>
                  <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Email</label>
                        <input type="email" className="form-control _social_registration_input" />
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Password</label>
                        <input type="password" className="form-control _social_registration_input" />
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">Repeat Password</label>
                        <input type="password" className="form-control _social_registration_input" />
                      </div>
                    </div>
                  </div>

                  {/* Terms Checkbox */}
                  <div className="row">
                    <div className="col-lg-12 col-xl-12 col-md-12 col-sm-12">
                      <div className="form-check _social_registration_form_check">
                        <input 
                          className="form-check-input _social_registration_form_check_input" 
                          type="radio" 
                          name="flexRadioDefault" 
                          id="flexRadioDefault2" 
                          defaultChecked 
                        />
                        <label className="form-check-label _social_registration_form_check_label" htmlFor="flexRadioDefault2">
                          I agree to terms & conditions
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Submission and App-Routing */}
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                        {/* 
                          Changes the simple login action button to instantly redirect 
                          the app back to the /login path without triggering a browser refresh.
                        */}
                        <Link to="/login" className="_social_registration_form_btn_link _btn1 text-center d-block">
                          Login now
                        </Link>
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