import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

function Signup() {

  const {role} = useParams();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: searchParams.get("email") || "",
    phone: "",
    address: "",
    password: "",
    file: "",
    childPhone: ""
  });

  const [cv, setCv] = useState(null);
  const [picture, setPicture] = useState(null);

  function handleChange(e) {
    setFormData({...formData, [e.target.name]: e.target.value});
  }
  function handleSubmit(e) {
    e.preventDefault();

    const body= new FormData();
    body.append("firstName", formData.firstName);
    body.append("lastName", formData.lastName);
    body.append("email", formData.email);
    body.append("phone", formData.phone);
    body.append("address", formData.firstName);
    body.append("password", formData.firstName);

    if (role == "teacher") {
      body.append("field", formData.field);
      body.append("cv", cv);
    }
    if (role == "parent") {
      body.append("childPhone", formData.childPhone);
      body.append("cv", cv);
    }
    if (role == "student") {
      body.append("profilePicture", picture);
    }

  }
  if (role !== "teacher" && role !== "parent" && role !== "student") {
    return <h2 className="text-center pt-120 pb-120">Page not found</h2>;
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
              {/* breadcrumb-area */}
              <section className="breadcrumb-area d-flex align-items-center" style={{backgroundImage: 'url(img/testimonial/test-bg.png)'}}>
                <div className="container">
                  <div className="row align-items-center">
                    <div className="col-xl-12 col-lg-12">
                      <div className="breadcrumb-wrap text-left">
                        <div className="breadcrumb-title">
                          <h2>Sign Up</h2>    
                          <div className="breadcrumb-wrap">
                            <nav aria-label="breadcrumb">
                              <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Sign Up</li>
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
              <section id="services" className="services-area pt-120 pb-90 fix" style={{backgroundImage: 'url(img/bg/blog-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', backgroundAttachment: 'fixed'}}>
                <div className="container">
                  <div className="row">   
                    <div className="col-lg-12">
                      <div className="section-title center-align text-center mb-50">
                        <h5>Sign Up</h5>
                        <h2>
                          Create an Account
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="row justify-content-center">
                    <div className="col-lg-7">
                      <form action="mail.php" method="post" className="contact-form ">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="contact-field p-relative c-name mb-20">                                    
                              <input type="text" id="firstn" name="firstn" value={formData.firstName} placeholder="First Name" required />
                            </div>                               
                          </div>
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-email mb-20">                                    
                              <input type="text" id="lastn" name="lastn" value={formData.lastName} placeholder="Last Name" required />
                            </div>                                
                          </div>
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="email" id="email" name="email" value={formData.email} placeholder="Email" required />
                            </div>
                          </div>		
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="tel" id="phone" name="phone" value={formData.phone} placeholder="Phone No." required />
                            </div>
                          </div>	
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="text" name="address" value={formData.address} placeholder="Address" required />
                            </div>
                          </div>

                          {role == "student" && (
                            <>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <label>Profile picture</label>           
                                  <input onChange={(e) => setPicture(e.target.files[0])} type="file" accept="image/*" name="field" placeholder="Profile picture" required />
                                </div>
                              </div>

                            </>
                          )}	
                          {role == "teacher" && (
                            <>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <label>Attach CV (.pdf)</label>           
                                  <input onChange={(e) => setCv(e.target.files[0])} type="file"  accept="application/pdf" name="field" placeholder="Attach CV (.pdf)" required />
                                </div>
                              </div>

                            </>
                          )}	
                          {role == "parent" && (
                            <>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <input  onChange={handleChange} type="tel" accept="image/*" value= {formData.childPhone} name="field" placeholder="Your Child's number" required />
                                </div>
                              </div>

                            </>
                          )}

                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="password" name="password" value={formData.password} placeholder="Password" required />
                            </div>
                          </div>
                          <div className="col-lg-12">
                            {/* <div className="contact-field p-relative c-message mb-45">                                  
                              <textarea name="message" id="message" cols={30} rows={10} placeholder="Write comments" defaultValue={""} />
                            </div> */}
                            <div className="slider-btn" style={{"textAlign": "center","display": "block"}}>                                          
                              <button className="btn ss-btn text-center" data-animation="fadeInRight" data-delay=".8s">Sign Up</button>				
                            </div>                             
                          </div>
                        </div>
                      </form>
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

export default Signup