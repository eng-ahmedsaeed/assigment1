import React from "react";

export default function About() {
  return (
    <div className="about  vh-100 d-flex align-items-center justify-content-center flex-wrap">
      <div className="container w-75 text-center text-light">
        <h3 className=" fs-1 text-capitalize fw-bolder d-block mt-5  w-100">
          about component
        </h3>

        <div className="decoration fs-3">
          <i className="fa-solid fa-minus" style={{ color: "#ffffff" }} />

          <i className="fa-solid fa-star" style={{ color: "#ffffff" }} />
          <i className="fa-solid fa-minus" style={{ color: "#ffffff" }} />
        </div>
        <div className="text d-flex flex-wrap">        <p className="w-50 text-md-start pe-3">
          Freelancer is a free bootstrap theme created by Route. The download
          includes the complete source files including HTML, CSS, and JavaScript
          as well as optional SASS stylesheets for easy customization.
        </p>
        <p className="w-50 text-md-start pe-3">
          Freelancer is a free bootstrap theme created by Route. The download
          includes the complete source files including HTML, CSS, and JavaScript
          as well as optional SASS stylesheets for easy customization.
        </p></div>

      </div>
    </div>
  );
}
