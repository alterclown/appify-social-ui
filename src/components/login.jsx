import { Link } from 'react-router-dom';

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
  return (
    <section className="_social_login_wrapper _layout_main_wrapper">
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
                <form className="_social_login_form" onSubmit={(e) => e.preventDefault()}>
                  <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">Email</label>
                        <input type="email" className="form-control _social_login_input" />
                      </div>
                    </div>
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">Password</label>
                        <input type="password" className="form-control _social_login_input" />
                      </div>
                    </div>
                  </div>

                  {/* Options: Remember Me & Reset Paths */}
                  <div className="row align-items-center">
                    <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                      <div className="form-check _social_login_form_check">
                        <input 
                          className="form-check-input _social_login_form_check_input" 
                          type="radio" 
                          name="flexRadioDefault" 
                          id="flexRadioDefault2" 
                          defaultChecked 
                        />
                        <label className="form-check-label _social_login_form_check_label" htmlFor="flexRadioDefault2">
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

                  {/* Submission Framework Link */}
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                      <div className="_social_login_form_btn _mar_t40 _mar_b60">
                        {/* 
                          Swapped the standard static <button> out for a <Link> component 
                          routing users right into your main social feed dashboard layout.
                        */}
                        <Link to="/feed" className="_social_login_form_btn_link _btn1 text-center d-block">
                          Login now
                        </Link>
                      </div>
                    </div>
                  </div>
                </form>

                {/* Footer Redirection Options */}
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_bottom_txt">
                      <p className="_social_login_bottom_txt_para">
                        Dont have an account? <Link to="/register">Create New Account</Link>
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