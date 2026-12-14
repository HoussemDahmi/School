import { NavLink } from "react-router-dom";

function Header(){
    return (
            <header className="header-area header-three">  
            <div id="header-sticky" className="menu-area">
                <div className="container">
                <div className="second-menu">
                    <div className="row align-items-center">
                    <div className="col-xl-2 col-lg-2">
                        <div className="logo">
                            <NavLink to="/"><img src="img/logo/logo.png" alt="logo" /></NavLink>
                        </div>
                    </div>
                    <div className="col-xl-8 col-lg-8">
                        <div className="main-menu text-right text-xl-right">
                        <nav id="mobile-menu" style={{display: 'block'}}>
                            <ul>
                            <li className="sub">
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li><NavLink to="about.html">About Us</NavLink></li>
                            <li className="sub"> 
                                <NavLink to="/Courses">Courses</NavLink>
                            </li>

                            <li className="sub"><NavLink to="#">Pages</NavLink>
                                <ul>
                                <li><NavLink to="projects.html">Gallery</NavLink></li>
                                <li><NavLink to="projects-detail.html">Gallery Details</NavLink></li>
                                <li><NavLink to="pricing.html">Pricing</NavLink></li>
                                <li><NavLink to="team.html">Team</NavLink></li>
                                <li><NavLink to="faq.html">Faq</NavLink></li>
                                <li><NavLink to="shop.html">Shop</NavLink></li>
                                <li><NavLink to="shop-details.html">Shop Details</NavLink></li>
                                </ul>
                            </li>
                            <li className="sub"> 
                                <NavLink to="blog.html">News</NavLink>
                                <ul>													
                                <li><NavLink to="blog.html">News</NavLink></li>
                                <li><NavLink to="blog-details.html">News Details</NavLink></li>
                                </ul>
                            </li>
                            <li><NavLink to="/Login" style={{backgroundColor: "#fe8366", padding: "3px 4px", borderRadius: "8px"}}>Log in</NavLink></li>                                               
                            </ul>
                        </nav>
                        </div>
                    </div>   
                    {/* <div className="col-xl-2 col-lg-2 text-right d-none d-xl-block mt-30 mb-30">
                        <div className="search-top2">
                        <ul>
                            <li><a to="#" className="menu-tigger"><i className="fas fa-search" /></a></li>
                            <li><a href="#" className="menu-tigger"><img src="img/icon/menu.png" alt="logo" /></a></li>
                        </ul>
                        </div>
                    </div> */}
                    <div className="col-12">
                        <div className="mobile-menu" />
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </header>
    );
}

export default Header