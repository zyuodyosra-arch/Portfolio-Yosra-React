import React from 'react'

function About() {
  return (
    <div className='container'>
    <div className='section' id="about">
        <div className="container">
            <h2>About Me</h2>
            <hr/>
            <div className="about-content">
                <div className="col-1" data-aos="zoom-in">
                  <h3>Im <span className="text-primary">Yosra Ahmad</span> a web develober</h3>
                  <p>Major: Computer Information Systems (CIS) at the College of Technology and Applied Sciences I hold certificates in web page design using HTML, CSS, and JavaScript By the grace of God. </p>
                  <p>I have experience and skills in front-end web page design</p>
                </div>
                 <div className="col-2"data-aos="zoom-in">
                    <p><b style={{color:"#000"}}>Age:</b>30</p>
                    <p><b style={{color:"#000"}}>Email:</b>zyuodyosra@gmail.com</p>
                    <p><b style={{color:"#000"}}>Place:</b>Jenin city  al-Yamun</p>

                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default About
