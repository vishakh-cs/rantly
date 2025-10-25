

import React from "react";
import "./blog.css";
import blog_img from "../../../assets/images/blog_img.svg";


const Blog = () => {
  return (
    <div className="blog-wrapper mt-5">
      <div className="blog-header">👋Our blog</div>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="blog-img">
              <img src={blog_img} alt="blog_img" />
            </div>
          </div>
          <div className="col-lg-6 d-flex flex-column gap-5 mt-5">
            <div className="d-flex flex-column gap-3">
              <div className="sub-heading">header</div>
              <div className="blog-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                quam velit, vulputate eu pharetra nec, mattis ac neque. Duis
                vulputate commodo lectus,
              </div>
            </div>
            <button className="btn-read">
              Read More
              <i className="ri-arrow-right-line" style={{ color: "red" }}></i>
            </button>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              <div className="header-heading">header</div>
              <div className="header-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                quam velit, vulputate eu pharetra nec, mattis ac neque. Duis
                vulputate commodo lectus,
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              <div className="header-heading">header</div>
              <div className="header-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                quam velit, vulputate eu pharetra nec, mattis ac neque. Duis
                vulputate commodo lectus,
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              <div className="header-heading">header</div>
              <div className="header-content mb-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                quam velit, vulputate eu pharetra nec, mattis ac neque. Duis
                vulputate commodo lectus,
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
