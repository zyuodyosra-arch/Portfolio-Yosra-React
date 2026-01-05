import React from 'react'
import contactImg from '../assets/image/contact-img.jpg'
import { useState } from "react";
function Contact() {

 const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.username.trim())
      newErrors.username = "Username is required";

    if (!formData.email.trim())
      newErrors.email = "Email is required";

    if (!formData.phone.trim())
      newErrors.phone = "Phone is required";
    else if (formData.phone.length !== 10)
      newErrors.phone = "Enter a valid phone number with 10 numbers";

    if (!formData.message.trim())
      newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("تم الإرسال ✅");
    }
  };

  return (
    <div className= "container-r">
      <section id="contact" data-aos="fade-up">
        <div className="container">
            <h2>Contact</h2>
            <hr/>
            <div className="row">
                <img src= {contactImg} alt='contact-img'/>
                    <form onSubmit={handleSubmit}>

        <div className={`form-control ${errors.username ? "error" : ""}`}>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Name"
          />
          <span style={{color:"#FE3737"}}>{errors.username}</span>
        </div>

        <div className={`form-control ${errors.email ? "error" : ""}`}>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <span style={{color:"#FE3737"}}>{errors.email}</span>
        </div>

        <div className={`form-control ${errors.phone ? "error" : ""}`}>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
          />
          <span style={{color:"#FE3737"}}>{errors.phone}</span>
        </div>

        <div className={`form-control ${errors.message ? "error" : ""}`}>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your Message ..."
          />
          <span style={{color:"#FE3737",}}>{errors.message}</span>
        </div>

        <button type="submit" style={{color:"#fff",backgroundColor:"#FE3737",padding:"12PX",width:"100%", }}>Send</button>
      </form>
            </div>
        </div>
      
    </section>
    </div>
  )
}

export default Contact
