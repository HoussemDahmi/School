import { useState,useRef } from "react";
import { NavLink } from "react-router-dom";
import * as yup from "yup";

const emailSchema = yup.string()
  .required("Please enter your email")
  .email("Enter a valid email address");

function Home() {

  const [email, setEmail] = useState("");
  const [openMenu, setOpenMenu] = useState(false);
//  const navigate = useNavigate();
  const inputRef = useRef(null);
  function checkEmail(e) {
    try {
      emailSchema.validateSync(email);
      setOpenMenu(false);
    } catch (err) {
      e.preventDefault();
      setOpenMenu(false);
      inputRef.current.setCustomValidity(err.message);
      inputRef.current.reportValidity();
    }
  }


    return (

<main>
  {/* search-popup */}
  <div className="modal fade bs-example-modal-lg search-bg popup1" tabIndex={-1} role="dialog">
    <div className="modal-dialog modal-lg" role="document">
      <div className="modal-content search-popup">
        <div className="text-center">
          <a href="#" className="close2" data-dismiss="modal" aria-label="Close">× close</a>
        </div>
        <div className="row search-outer">
          <div className="col-md-11"><input type="text" placeholder="Search for products..." /></div>
          <div className="col-md-1 text-right"><a href="#"><i className="fa fa-search" aria-hidden="true" /></a></div>
        </div>
      </div>
    </div>
  </div>
  {/* /search-popup */}
  {/* slider-area */}
  <section id="home" className="slider-area slider-four fix p-relative">
    <div className="slider-active">
      <div className="single-slider slider-bg d-flex align-items-center" style={{background: 'url(img/slider/slider_img_bg.png) no-repeat', backgroundPosition: 'center center'}}>
        <div className="container">
          <div className="row justify-content-center pt-50  pb-150">
            <div className="col-lg-7">
              <div className="slider-content s-slider-content mt-200">
                <h2 data-animation="fadeInUp" data-delay=".4s">Start Learning With Us Now!</h2>
                <p data-animation="fadeInUp" data-delay=".6s">Cras faucibus ornare ipsum, non luctus leo imperdiet sit amet. Praesent egestas orci eu risus iaculis luctus. Phasellus maximus orci metus.</p>
                <div className="subricbe contact-form" data-animation="fadeInDown" data-delay=".4s">
                  <form className="contact-form ">
                    <label><i className="icon fal fa-envelope" /> Email Address</label>
                    <input ref={inputRef} onChange={(e) => {setEmail(e.target.value); e.target.setCustomValidity("");}} value={email} type="email" id="email2" name="email2" className="header-input" placeholder="Your Email Address..." required />
                  </form>
                  {/* <div className="dropdown signup-dropdown"> */}
                  <button onClick={() => setOpenMenu(!openMenu)} type="button" className="btn header-btn dropdown-toggle"> Sign Up</button>
                    <div  className={`dropdown-menu dropdown-menu-right ${openMenu ? "show" : ""}`}>
                    <NavLink className="dropdown-item" onClick={checkEmail}
                            to={`/signup/teacher${email ? `?email=${encodeURIComponent(email)}` : ""}`}>
                      As a teacher
                    </NavLink>
                    <NavLink className="dropdown-item" onClick={checkEmail}
                            to={`/signup/parent${email ? `?email=${encodeURIComponent(email)}` : ""}`}>
                      As a parent
                    </NavLink>
                    <NavLink className="dropdown-item" onClick={checkEmail}
                            to={`/signup/student${email ? `?email=${encodeURIComponent(email)}` : ""}`}>
                      As a student
                    </NavLink>                    
                    {/* </div> */}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="slider-img" data-animation="fadeInUp" data-delay=".4s">
                <img src="img/slider/slider_img05.png" alt="slider_img05" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* slider-area-end */}
  {/* about-area */}
  <section id="about" className="about-area about-p pt-70 pb-120 p-relative" style={{background: 'url(img/features/about-bg-aliments.png) no-repeat', backgroundPosition: 'center center'}}>
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 col-md-12 col-sm-12 pr-30">
          <div className="s-about-img p-relative  wow fadeInLeft  animated" data-animation="fadeInLeft" data-delay=".4s">
            <img src="img/features/about_img.png" alt="img" />    
            <div className="about-text second-about">
              <div className="all-text">
                <h3>50</h3>
                <span>years of <br /> experience</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12 col-sm-12">
          <div className="about-content s-about-content  wow fadeInRight  animated" data-animation="fadeInRight" data-delay=".4s">
            <div className="about-title second-atitle pb-25">   
              <h5>About</h5>
              <h2>Welcome To Online Class Educato</h2>   
            </div>
            <p>Curabitur tristique, sem id sagittis varius, lacus ligula mollis dui, ac condimentum felis metus ut nulla. Aenean ut ultricies turpis, sed sollicitudin eros. Aliquam quis dui ut diam lobortis dignissim ut aliquet ex.</p>
            <div className="about-content3">
              <div className="row">
                <div className="col-md-12">
                  <ul className="green">
                    <li>Nulla pellentesque posuere metus, sed hendrerit purus venenatis in. Sed at vestibulum magna.</li>
                    <li>Etiam quis lacinia ipsum. Aliquam blandit, mauris nec molestie interdum, quam massa finibus turpis, ut eleifend tellus massa eget nunc.</li>            
                  </ul>
                </div>
              </div>
            </div>
            <div className="slider-btn mt-10">                                          
              <a href="about.html" className="btn ss-btn" data-animation="fadeInRight" data-delay=".8s">Read More</a>					
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* about-area-end */}
  {/* featured-courses-area */}          
  <section id="courses" className="courses-area fix">
    <div className="container-fluid">
      <div className="row">   
        <div className="col-lg-12">
          <div className="section-title center-align text-center mb-50">
            <h5>Best Courses</h5>
            <h2>
              Featured Courses
            </h2>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12 col-md-12">
          <div className="featured-courses-active">
            <div className="box-courses">
              <a href="courses-details.html"><img src="img/featured-courses/courses-img1.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
            <div className="box-courses">
              <a href="courses-details.html"> <img src="img/featured-courses/courses-img2.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
            <div className="box-courses">
              <a href="courses-details.html"> <img src="img/featured-courses/courses-img3.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
            <div className="box-courses">
              <a href="courses-details.html"> <img src="img/featured-courses/courses-img4.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
            <div className="box-courses">
              <a href="courses-details.html"><img src="img/featured-courses/courses-img5.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
            <div className="box-courses">
              <a href="courses-details.html"><img src="img/featured-courses/courses-img1.png" alt="courses-img1" /></a>
              <div className="text">
                <h5>3 Years</h5>
                <h3><a href="courses-details.html">Civil Engeering</a></h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* featured-courses-area-end */}


  {/* vedio-area */}          
  <section id="vedio" className="vedio-area pt-120 pb-90 fix" style={{backgroundImage: 'url(img/video/vedio-bg.png)', backgroundRepeat: 'no-repeat'}}>
    <div className="container">
      <div className="row">   
        <div className="col-lg-12">
          <div className="section-title center-align text-center">
            <h5>Watch Us</h5>
            <h2>
              Start Growing With Community
            </h2>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12 col-md-12">
          <div className="video-img wow fadeInRight animated" data-animation="fadeInDown animated" data-delay=".2s" style={{backgroundImage: 'url(img/video/vedio-img.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}>								
            <a href="https://www.youtube.com/watch?v=gyGsPlt06bo" className="video-i popup-video"> <img src="img/video/play.svg" alt="img" className="active-icon" /></a>
          </div> 
        </div>
      </div>
    </div>
  </section>
  {/* vedio-area-end */}
  {/* services-area */}          
  <section id="services" className="services-area pb-90 fix" style={{backgroundImage: 'url(img/bg/services-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}>
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-4 col-md-12">
          <div className="about-title second-atitle pb-20">            
            <h5>Services</h5>                
            <h2>
              What We Provide To You
            </h2>   
            <p>Pellentesque fringilla, massa sit amet feugiat mollis, leo turpis elementum justo, vel consequat ex urna ut massa maecenas justo sapien.</p>
          </div>
          <div className="slider-btn mt-10">                                          
            <a href="services.html" className="btn ss-btn" data-animation="fadeInRight" data-delay=".8s">View All Services</a>					
          </div>
        </div>
        <div className="col-lg-8 col-md-12">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon1.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">Skilled Lecturers</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>    
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon2.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">Hot Stone Message</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>    
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon3.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">Book Library</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>    
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon4.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">Online Classes</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>    
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon5.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">Home Projects</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>    
            <div className="col-lg-4 col-md-6">
              <div className="services-box wow fadeInDown  animated" data-delay=".5s">
                <div className="services-icon">
                  <img src="img/icon/pv-icon6.png" alt="icon01" />
                </div>
                <div className="services-content2">
                  <h5><a href="services-detail.html">24x7 Support</a> </h5>   
                  <p>Cras ornare sagittis tortor a facilisis nteger augue quam, placerat.</p>
                </div>
              </div> 
            </div>  
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* services-area-end */}
  {/* eventes-area */}          
  <section id="eventes" className="eventes-area fix pt-120 pb-120" style={{backgroundImage: 'url(img/bg/event-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}>
    <div className="container">
      <div className="row">   
        <div className="col-lg-12">
          <div className="section-title center-align text-center mb-50">
            <h5>Our Events</h5>
            <h2>
              Upcoming Events
            </h2>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>18</h3>
              <h5>March, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>03</h3>
              <h5>Jun, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>07</h3>
              <h5>March, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>17</h3>
              <h5>Jan, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>03</h3>
              <h5>Jun, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="eventes-box">
            <div className="date-box">
              <h3>28</h3>
              <h5>Apr, 2021</h5>
            </div>
            <div className="text">
              <h5><a href="events-details.html">Cras faucibus ornare ipsum luctus.</a></h5>
              <ul>
                <li><i className="fal fa-clock" /> 9:00Am - 3:00Pm</li>
                <li><i className="icon fal fa-map-marker-check" /> Mumbai, India</li>
              </ul>
              <p>Phasellus maximus orci metus. Nullam enim ex, facilisis at lacinia sed, luctus vitae dolor. Nam at commodo quam.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="row text-center">
        <div className="col-lg-12">
          <div className="slider-btn mt-30">                                          
            <a href="events.html" className="btn ss-btn" data-animation="fadeInRight" data-delay=".8s">View All Services</a>					
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* eventes-area-end */}
  {/* testimonial-area */}
  <section className="testimonial-area pt-120 pb-120" style={{backgroundImage: 'url(img/testimonial/test-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundColor: '#fff7f5'}}>
    <div className="container">
      <div className="row">
        <div className="col-lg-6">
          <div className="about-title second-atitle pt-15">            
            <h5>Testimonial</h5>                
            <h2>
              See What Our <br />Client Say’s
            </h2>   
            <p className="pt-15">Curabitur tristique, sem id sagittis varius, lacus ligula mollis dui, ac condimentum felis metus ut nulla. Aenean ut ultricies turpis, sed sollicitudin eros. Aliquam quis dui ut diam lobortis dignissim ut aliquet ex.</p>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="testimonial-active">
            <div className="single-testimonial">
              <div className="testi-author">
                <img src="img/testimonial/testi_avatar.png" alt="img" />
                <div className="ta-info">
                  <h6>Eity Akhter</h6>
                  <span>Student</span>
                </div>
              </div>
              <div className="qt-img">
                <img src="img/testimonial/qt-icon.png" alt="img" />
              </div>
              <p>Etiam quis lacinia ipsum. Aliquam blandit, mauris nec molestie interdum, quam massa finibus turpis, ut eleifend tellus massa eget nunc. Maecenas luctus diam id augue fringilla ornare. Sed varius massa non sem rutrum malesuada.</p>
            </div>
            <div className="single-testimonial">
              <div className="testi-author">
                <img src="img/testimonial/testi_avatar.png" alt="img" />
                <div className="ta-info">
                  <h6>Margie R. Robinson</h6>
                  <span>Web Developer</span>
                </div>
              </div>
              <div className="qt-img">
                <img src="img/testimonial/qt-icon.png" alt="img" />
              </div>
              <p>Etiam quis lacinia ipsum. Aliquam blandit, mauris nec molestie interdum, quam massa finibus turpis, ut eleifend tellus massa eget nunc. Maecenas luctus diam id augue fringilla ornare. Sed varius massa non sem rutrum malesuada.</p>
            </div>
            <div className="single-testimonial">
              <div className="testi-author">
                <img src="img/testimonial/testi_avatar.png" alt="img" />
                <div className="ta-info">
                  <h6>Margie R. Robinson</h6>
                  <span>Web Developer</span>
                </div>
              </div>
              <div className="qt-img">
                <img src="img/testimonial/qt-icon.png" alt="img" />
              </div>
              <p>Etiam quis lacinia ipsum. Aliquam blandit, mauris nec molestie interdum, quam massa finibus turpis, ut eleifend tellus massa eget nunc. Maecenas luctus diam id augue fringilla ornare. Sed varius massa non sem rutrum malesuada.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* testimonial-area-end */}
  {/* blog-area */}
  <section id="blog" className="blog-area  p-relative pt-120 pb-90 fix" style={{backgroundImage: 'url(img/bg/blog-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}>
    <div className="container">
      <div className="row align-items-center"> 
        <div className="col-lg-12">
          <div className="col-lg-12">
            <div className="section-title center-align text-center mb-50">
              <h5>Our Blog</h5>
              <h2>
                Latest News Feed
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-4 col-md-12">
          <div className="single-post2 mb-30  wow fadeInDown  animated">
            <div className="blog-thumb2">
              <a href="blog-details.html"><img src="img/blog/blog_img01.png" alt="img" /></a>
            </div>
            <div className="blog-content2 text-center">     
              <div className="b-meta">
                <div className="row">
                  <div className="col-lg-12 col-md-12">
                    <div className="date-b">
                      <i className="fal fa-calendar-alt" /> 7 March, 2019
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <h4><a href="blog-details.html">How do I Sell Affiliate Products to My Customers</a></h4>    
                  <div className="blog-btn"><a href="blog-details.html"><i className="fal fa-chevron-circle-right" /> Read More</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-12">
          <div className="single-post2 mb-30  wow fadeInUp  animated">
            <div className="blog-thumb2">
              <a href="blog-details.html"><img src="img/blog/blog_img02.png" alt="img" /></a>
            </div>
            <div className="blog-content2 text-center">    
              <div className="b-meta">
                <div className="row">
                  <div className="col-lg-12 col-md-12">
                    <div className="date-b">
                      <i className="fal fa-calendar-alt" /> 7 March, 2019
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <h4><a href="blog-details.html">How do I Sell Affiliate Products to My Customers</a></h4> 
                  <div className="blog-btn"><a href="blog-details.html"><i className="fal fa-chevron-circle-right" /> Read More</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-12">
          <div className="single-post2 mb-30 wow fadeInDown  animated">
            <div className="blog-thumb2">
              <a href="blog-details.html"><img src="img/blog/blog_img03.png" alt="img" /></a>
            </div>
            <div className="blog-content2 text-center">    
              <div className="b-meta">
                <div className="row">
                  <div className="col-lg-12 col-md-12">
                    <div className="date-b">
                      <i className="fal fa-calendar-alt" /> 7 March, 2019
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <h4><a href="blog-details.html">How do I Sell Affiliate Products to My Customers</a></h4>
                  <div className="blog-btn"><a href="blog-details.html"><i className="fal fa-chevron-circle-right" /> Read More</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* blog-area-end */}
</main>

    );

}


export default Home