import React, { useState } from 'react'; 
import profileImage from "../assets/image/profile-image.jpeg"; 
function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header"  id="home">
      <div className="nav-bar">
        <nav>
          <a href="#home" id="logo" data-aos="fade-up">Yosra Ahmad</a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <ul className={`nav ${menuOpen ? "active" : ""}`}>
            <li><a onClick={() => setMenuOpen(false)} href="#home">Home</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#about">About</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#skills">Skills</a></li>
            <li><a onClick={() => setMenuOpen(false)} href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
      <hr/>
       <div className='container'>
      <div className="header-content">
        <div className="content-text">
          <p><span className="text-primary">HI There, I'm</span></p>
          <h1>Yosra Ahmad</h1>
          <p className="title">Frontend web developer</p>
          
          <div className="social" data-aos="fade-up">
            <a href="www.facebook.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#"><i class ="fa-brands fa-facebook-messenger"></i></a> 
            <a href="mailto:zyuodyosra@gmail.com"><i class ="fa-solid fa-envelope"></i></a> 
          </div>

          <a href="#about" className="btn-primary">
            About Me <i class ="fa-solid fa-circle-down"></i>
          </a>
        </div>
        
        <img src={profileImage} data-aos="fade-down" alt="Profile" /> 
        
      </div>
      </div>
    </header>
  );
}

export default Header;
