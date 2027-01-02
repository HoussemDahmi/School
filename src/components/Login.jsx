import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useForm } from "react-hook-form";

const schema = yup.object({identifier: yup.string()
                                          .required("Enter your email or phone number")
                                          .test("email-or-phone", "Enter a valid email or phone number", (value) => /^\S+@\S+\.\S+$/.test(value) || /^[0-9+\s-]{8,15}$/.test(value)),
                                          password: yup.string().required("Enter your password"),
                          });

function Login() {

  const navigate= useNavigate();
  const [error, setErr] = useState("");
  const {register, handleSubmit} = useForm({
    resolver:yupResolver(schema),
    shouldUseNativeValidation: true,
});

  function onSubmit(data) {
    setErr("");
    axios.post("http://localhost:3000/users/login",data).then((res) => {
      localStorage.setItem("userId", res.data.id);
      localStorage.setItem("role", res.data.role);
      navigate(`/${res.data.role}/${res.data.id}`);

    })
    .catch((err) => {
      setErr(err.response?.data?.message || "Login failed, please try again.");    
    });
  }


  const [openMenu, setOpenMenu] = useState(false);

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
              {/* breadcrumb-area */}
              <section className="breadcrumb-area d-flex align-items-center" style={{backgroundImage: 'url(/img/testimonial/test-bg.png)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-xl-12 col-lg-12">
                      <div className="breadcrumb-wrap text-left">
                        <div className="breadcrumb-title">
                          <h2>Sign In</h2>    
                          <div className="breadcrumb-wrap">
                            <nav aria-label="breadcrumb">
                              <ol className="breadcrumb">
                                <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                                <li className="breadcrumb-item active" aria-current="page">Sign In</li>
                              </ol>
                            </nav>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/* breadcrumb-area-end */}
              {/* services-area */}          
              <section id="services" className="services-area pt-120 pb-150 fix" style={{backgroundImage: 'url(/img/bg/blog-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', backgroundAttachment: 'fixed'}}>
                <div className="container">
                  <div className="row">   
                    <div className="col-lg-12">
                      <div className="section-title center-align text-center mb-50">
                        <h5>Sign In</h5>
                        <h2>
                          Sign in to Educato
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="row justify-content-center">
                    <div className="col-lg-7">
                      <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="row">
                          {error && (
                                    <div className="col-lg-12">
                                      <div className="alert alert-danger">{error}</div>
                                    </div>
                                    )}
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="text" placeholder="Phone or Email" {...register("identifier")}/>
                            </div>
                          </div>		

                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="password" name="password" placeholder="Password" required {...register("password")}/>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            {/* <div className="contact-field p-relative c-message mb-45">                                  
                              <textarea name="message" id="message" cols={30} rows={10} placeholder="Write comments" defaultValue={""} />
                            </div> */}
                            <div className="slider-btn text-center" style={{"textAlign": "center", "display": "block"}}>                                          
                              <button className="btn ss-btn text-center" data-animation="fadeInRight" data-delay=".8s" type="submit">Sign In</button>				
                            </div>                             
                          </div>
                        </div>
                      </form><br />
                      {/* <span style={{"textAlign": "center", "display": "block"}}>New to Educato? <NavLink to="/Signup">Create an account</NavLink></span> */}
                      
                      <div className="text-center">
                        New to Educato?{" "}
                        <div className="dropdown d-inline-block">
                            <NavLink to="/" className="dropdown-toggle"
                            onClick={(e) => { e.preventDefault(); setOpenMenu(!openMenu); }}>
                            Create an account
                            </NavLink>
                            <div className={`dropdown-menu ${openMenu ? "show" : ""}`}>
                            <NavLink className="dropdown-item" to="/signup/student" onClick={() => setOpenMenu(false)}>As a student</NavLink>
                            <NavLink className="dropdown-item" to="/signup/parent"  onClick={() => setOpenMenu(false)}>As a parent</NavLink>
                            <NavLink className="dropdown-item" to="/signup/teacher" onClick={() => setOpenMenu(false)}>As a teacher</NavLink>
                            </div>
                        </div>
                        </div>
                    </div>
                  </div>
                </div>
              </section>
              {/* services-area-end */}
              {/* services-area */}          
              {/* <section id="map" className="map fix">
                <div className="container-fulid">
                  <div className="row">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d425345.01307524694!2d-112.40523132230999!3d33.60509911295008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b12ed50a179cb%3A0x8c69c7f8354a1bac!2sPhoenix%2C%20AZ%2C%20USA!5e0!3m2!1sen!2sin!4v1616492655751!5m2!1sen!2sin" width={100} height={600} style={{border: 0}} allowFullScreen loading="lazy" />
                  </div>
                </div>
              </section> */}
            </main>

    );
}

export default Login