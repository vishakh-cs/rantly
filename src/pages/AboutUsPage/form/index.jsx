import React from "react";
import "./contactform.css";

const ContactForm = () => {
  return (
    <div className="contact-wrapper mt-5">
      <div className="contact-header">Let's talk</div>
      <div className="contact-content">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur magnam
        sint sapiente laudantium ipsum corporis hic quam temporibus quod sit,
        debitis architecto voluptas reprehenderit inventore quo suscipit
        cupiditate nemo dolorem?
      </div>
      <div className="container mt-4">
        <div className="row">
          {/* First Column */}
          <div className="col-lg-6">
            <form>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="name"
                />
              </div>
              <hr className="white-line" />
              <div className="form-group">
                <input
                  type="email"
                  className="form-control custom-input"
                  placeholder="Your email"
                />
              </div>
              <hr className="white-line" />
              <div className="form-group">
                <input
                  type="text"
                  className="form-control custom-input"
                  placeholder="Your Phone Number"
                />
              </div>
              <hr className="white-line" />
            </form>
          </div>
          {/* Second Column */}
          <div className="col-lg-6">
            <div className="form-group d-flex flex-column gap-5">
              <input
                type="text"
                className="form-control custom-input"
                placeholder="Tell us about more"
              />
              <hr className="white-line" />
              <button className="btn-send" style={{ borderColor: "red" }}>
                Send
                <i className="ri-arrow-right-line" style={{ color: "red" }}></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
