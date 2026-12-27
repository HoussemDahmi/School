import { useEffect } from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import Signup from "./components/Signup";
import Login from "./components/Login";

let templateLoaded = false;

function App() {
  useEffect(() => {
    if (templateLoaded) return
    templateLoaded = true;

    const script = document.createElement("script");
    script.src = "/js/main.js";
    script.async = false;
    document.body.appendChild(script);
  }, []);

  return (
    <>
      <BrowserRouter>
        <Header />
          <Routes>
            <Route path='' element={<Home/>}/>
            <Route path='/Courses' element={<Courses/>}/>
            <Route path='/Signup/:role' element={<Signup/>}/>
            <Route path='/Login' element={<Login/>}/>

            
          </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
} // ← this closing brace was missing

export default App;