import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="container mt-5 mb-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-success">Contact Us</h2>

        <p className="text-muted">Have questions? We are happy to help you!</p>
      </div>

      <div className="row g-4">
        {/* Contact Information */}
        <div className="col-md-5">
          <div className="card shadow-sm border-0 p-4 h-100">
            <h4 className="fw-bold mb-4">Get In Touch</h4>

            <div className="d-flex mb-4">
              <i className="bi bi-envelope-fill text-success fs-4 me-3"></i>
              <div>
                <h6>Email</h6>
                <p className="text-muted">support@dailymart.com</p>
              </div>
            </div>

            <div className="d-flex mb-4">
              <i className="bi bi-telephone-fill text-success fs-4 me-3"></i>
              <div>
                <h6>Phone</h6>
                <p className="text-muted">+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="d-flex mb-4">
              <i className="bi bi-geo-alt-fill text-success fs-4 me-3"></i>
              <div>
                <h6>Location</h6>
                <p className="text-muted">India</p>
              </div>
            </div>

            <div className="d-flex">
              <i className="bi bi-clock-fill text-success fs-4 me-3"></i>
              <div>
                <h6>Working Hours</h6>
                <p className="text-muted">
                  Monday - Saturday
                  <br />
                  9:00 AM - 8:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <div className="card shadow-sm border-0 p-4">
            <h4 className="fw-bold mb-4">Send Us a Message</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Your Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>

                <input
                  type="text"
                  className="form-control"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>

                <textarea
                  className="form-control"
                  rows="5"
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-success w-100">
                <i className="bi bi-send me-2"></i>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
