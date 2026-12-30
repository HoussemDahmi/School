import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import axios from "axios";

const phoneRule = yup.string()
  .required("Phone number is required")
  .matches(/^[0-9+\s-]{8,15}$/, "Enter a valid phone number");
const commonRules = {
  firstName: yup.string().required("First name is required"),
  lastName:  yup.string().required("Last name is required"),
  email:     yup.string().required("Email is required").email("Enter a valid email"),
  phone:     phoneRule,
  address:   yup.string().required("Address is required"),
  password:  yup.string().required("Password is required").min(8, "Password must be at least 8 characters"),
};

function getSchema(role) {
  if (role === "teacher") {
    return yup.object({
      ...commonRules,
      field: yup.string().required("Field choose a field of teaching").oneOf(teachingFields, "Please choose a field from the list"),
      cv: yup.mixed()
        .test("required", "Please attach your CV", (files) => files && files.length > 0)
        .test("pdf", "CV must be a PDF file", (files) => files && files[0]?.type === "application/pdf"),
    });
  }
  if (role === "parent") {
    return yup.object({
      ...commonRules,
      childPhone: phoneRule,
    });
  }
  // student
  return yup.object({
    ...commonRules,
    profilePicture: yup.mixed()
      .test("required", "Please add a profile picture", (files) => files && files.length > 0),
  });
}

const teachingFields = [
  "Mathematics",
  "Physics/Chemistry",
  "Computer Science",
  "Languages",
  "History/Geography",
  "Economics",
  "Physical Education",
];

function Signup() {
    const {role} = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const {
    register,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(getSchema(role)),
    shouldUseNativeValidation: true,
    defaultValues: { email: searchParams.get("email") || "" },
  });

  function onSubmit(data){
    const body = new FormData();
    //body.append("role", role); // taken from url so not needed anymore.
      body.append("firstName", data.firstName);
    body.append("lastName", data.lastName);
    body.append("email", data.email);
    body.append("phone", data.phone);
    body.append("address", data.address);
    body.append("password", data.password);

    if (role == "teacher") {
      body.append("field", data.field);
      body.append("cv", data.cv[0]);
    }
    
    if (role == "parent") {
      body.append("childPhone", data.childPhone);
    }

    if (role == "student") {
      body.append("profilePicture", data.profilePicture[0]);
    }

    //console.log("push to db for role: ", role, data);
    axios.post(`http://localhost:3000/users/signup/${role}`, body).then((res)=> {
      localStorage.setItem("userId", res.data.id);
      localStorage.setItem("role", res.data.role);
      navigate(`/${res.data.role}/${res.data.id}`)
    }).catch((err) => {
    alert(err.response?.data?.message || "Signup failed, please try again.");
  });
 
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
              <section className="breadcrumb-area d-flex align-items-center" style={{backgroundImage: 'url(/img/testimonial/test-bg.png)'}}>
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
              <section id="services" className="services-area pt-120 pb-90 fix" style={{backgroundImage: 'url(/img/bg/blog-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', backgroundAttachment: 'fixed'}}>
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
                      <form onSubmit={handleSubmit(onSubmit)} className="contact-form ">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="contact-field p-relative c-name mb-20">                                    
                              <input type="text" id="firstn" name="firstn" {...register("firstName")} placeholder="First Name" />
                            </div>                               
                          </div>
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-email mb-20">                                    
                              <input type="text" id="lastn" name="lastn" {...register("lastName")}  placeholder="Last Name" />
                            </div>                                
                          </div>
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="email" id="email" name="email" {...register("email")} placeholder="Email" />
                            </div>
                          </div>		
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="tel" id="phone" name="phone" {...register("phone")} placeholder="Phone No." />
                            </div>
                          </div>	
                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="text" name="address" {...register("address")} placeholder="Address" />
                            </div>
                          </div>

                          {role == "student" && (
                            <>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <label>Profile picture</label>           
                                  <input type="file" accept="image/*" name="field" {...register("profilePicture")} placeholder="Profile picture" />
                                </div>
                              </div>

                            </>
                          )}	
                          {role == "teacher" && (
                            <>
                              <div className="col-lg-12">
                                <div className="contact-field p-relative c-subject mb-20">
                                  <select {...register("field")} defaultValue="" >
                                    <option value="">Choose your field of teaching</option>
                                    {teachingFields.map((f) => (
                                      <option key={f} value={f}>{f}</option>
                                    ))};
                                  </select>
                                </div>
                              </div>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <label>Attach CV (.pdf)</label>           
                                  <input type="file"  accept="application/pdf" name="field" {...register("cv")} placeholder="Attach CV (.pdf)" />
                                </div>
                              </div>

                            </>
                          )}	
                          {role == "parent" && (
                            <>
                              <div className="col-lg-12">                               
                                <div className="contact-field p-relative c-subject mb-20">  
                                  <input type="tel" accept="image/*" name="field" {...register("childPhone")} placeholder="Your Child's number" />
                                </div>
                              </div>

                            </>
                          )}

                          <div className="col-lg-12">                               
                            <div className="contact-field p-relative c-subject mb-20">                                   
                              <input type="password" name="password" {...register("password")} placeholder="Password" />
                            </div>
                          </div>
                          <div className="col-lg-12">
                            {/* <div className="contact-field p-relative c-message mb-45">                                  
                              <textarea name="message" id="message" cols={30} rows={10} placeholder="Write comments" defaultValue={""} />
                            </div> */}
                            <div className="slider-btn" style={{"textAlign": "center","display": "block"}}>                                          
                              <button className="btn ss-btn text-center" data-animation="fadeInRight" data-delay=".8s" type="submit">Sign Up</button>				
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