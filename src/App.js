import './App.css';
import Home from './Pages/Home';
import About from './Pages/About';
import Menu from './Pages/Menu'
import Blog from "./Pages/Blog"
import Contact from "./Pages/Contact"
import Login from "./Pages/Login"
import Signup from './Pages/Signup';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import footerBg from "./Images/footerBg.png"

import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="App">
      <Header/>
     <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/About" element={<About />}></Route>
      <Route path="/Menu" element={<Menu />}></Route>
      <Route path="/Blog" element={<Blog />}></Route>
      <Route path="/Contact" element={<Contact />}></Route>
      <Route path="/Login" element={<Login/>}></Route>
      <Route path="/Signup" element={<Signup/>}></Route>
     </Routes>
     <footer style={{backgroundImage:`url(${footerBg})`,backgroundColor: `#0d1e2b`}}>
      <Footer/>
     </footer>
    </div>
  );
}

export default App;
