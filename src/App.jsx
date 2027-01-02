import { useEffect } from "react";
import {Routes, Route, useLocation} from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import Signup from "./components/Signup";
import Login from "./components/Login";
import AdminDashboard from "./components/admin/AdminDashboard";

let templateLoaded = false;

function App() {
  // const { pathname } = useLocation();
  // const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (templateLoaded) return
    templateLoaded = true;

    const script = document.createElement("script");
    script.src = "/js/main.js";
    script.async = false;
    document.body.appendChild(script);
  }, []);
  
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");


  return (
    <>

          {!isAdmin && <Header />}
          <Routes>
            <Route path='' element={<Home/>}/>
            <Route path='/Courses' element={<Courses/>}/>
            <Route path='/Signup/:role' element={<Signup/>}/>
            <Route path='/Login' element={<Login/>}/>
            <Route path="/admin/:id" element={<AdminDashboard />} />
          </Routes>
          {!isAdmin && <Footer />}

    </>
  );
} // ← this closing brace was missing

export default App;