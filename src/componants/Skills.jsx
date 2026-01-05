import React from 'react'
import htmlWebp from '../assets/image/html.webp'
import css from '../assets/image/css.jpg'
import js from '../assets/image/js.png'
function Skills() {
  return (
    <div className='container'>
      <section id="skills"  className="skils">
          <div className="container">
            <h2 className="animated-text">Skills</h2>
            <hr/>
               <div className="skils-contant">
            <div className="row">
                <div className="itmes">
                    <img src= {htmlWebp} data-aos="fade-up" alt='htmlwebp'/>
                    <p>HTML5</p>
                </div>
                <div className="itmes">
                    <img src= {css} data-aos="fade-down" alt='css'/>
                    <p>CSS3</p>
                </div>
                <div className="itmes" data-aos="fade-up">
                    <img src= {js} alt='js'/>
                    <p>JS</p>
                </div>
            </div>
        </div>

          </div>

     </section>
    </div>
  )
}

export default Skills
