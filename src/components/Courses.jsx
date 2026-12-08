function Courses() {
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
    {/* /search-popup */}
    {/* breadcrumb-area */}
    <section className="breadcrumb-area d-flex align-items-center" style={{backgroundImage: 'url(img/testimonial/test-bg.png)'}}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-12 col-lg-12">
            <div className="breadcrumb-wrap text-left">
              <div className="breadcrumb-title">
                <h2>Courses</h2>    
                <div className="breadcrumb-wrap">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                      <li className="breadcrumb-item active" aria-current="page">Courses</li>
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
    {/* shop-area */}
    <section className="shop-area pt-120 pb-120 p-relative " style={{backgroundImage: 'url(img/bg/blog-bg-aliments.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center center', backgroundAttachment: 'fixed'}}>
      <div className="container">					
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img1.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">Zero to Hero in Python 3</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img2.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">Microsoft Excel Beginner</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img3.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">Digital Marketing Course</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img4.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">React JS, Angular</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img5.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">Laravel API Development</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="product couress-box mb-40">
              <div className="product__img">
                <a href="courses-details.html"><img src="img/featured-courses/courses-img1.png" alt /></a>
              </div>
              <div className="product__content pt-30">
                <ul className="course-meta course-meta2 review style2 clearfix mb-30">
                  <li className="author">
                    <div className="thumb">
                      <img src="img/testimonial/testi_avatar.png" alt="image" />
                    </div>
                    <div className="text">
                      <a href="#">Robto Jone</a>
                      <p>Teacher</p>
                    </div>
                  </li>
                </ul>
                <div className="price">
                  $95.00
                </div>
                <h4 className="pro-title"><a href="courses-details.html">Zero to Hero in Python 1</a></h4>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur accusamus hic ea in autem debitis minima.</p>
                <ul className="course-meta desc">
                  <li>
                    <h6>1 year</h6>
                    <span> Course</span>
                  </li>
                  <li>
                    <h6>25</h6>
                    <span> Class Size</span>
                  </li>
                  <li>
                    <h6><span className="course-time">7:00 - 10:00</span></h6>
                    <span> Class Duration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="pagination-wrap mt-50 text-center">
              <nav>
                <ul className="pagination">
                  <li className="page-item"><a href="#"><i className="fas fa-angle-double-left" /></a></li>
                  <li className="page-item active"><a href="#">1</a></li>
                  <li className="page-item"><a href="#">2</a></li>
                  <li className="page-item"><a href="#">3</a></li>
                  <li className="page-item"><a href="#">...</a></li>
                  <li className="page-item"><a href="#">10</a></li>
                  <li className="page-item"><a href="#"><i className="fas fa-angle-double-right" /></a></li>
                </ul>
              </nav>
            </div>
          </div>
          <div /></div>
      </div>
    </section>
    {/* shop-area-end */}
  </main>
  );

}

export default Courses