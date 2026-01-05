
import Footer from './components/Navbar'
import  Navbar  from './components/Footer'
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Resume from "./components/Resume/ResumeNew";
import './App.css'
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";


import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";


function App() {
  

  return (
   <Router>
    <Navbar />
    <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/"/>} />
        </Routes>
    <Footer />
   </Router>
  )
}

export default App
