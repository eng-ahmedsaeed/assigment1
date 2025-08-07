import React from "react";

export default function StartFramework() {
  return (
    <>
      <div className="framework  vh-100  w-100     d-flex justify-content-center align-content-center  flex-wrap text-center ">
        <div className="content w-25 d-flex justify-content-center  flex-wrap ">

          <div className="imgContainer w-75 d-flex justify-content-center">
            <img className="img w-100" src=" ../src/assets/avataaars.svg" alt  />
          </div>
          <div className=" fs-2 text-capitalize  fw-bold text-light">start Framework</div>
          <div className="decoration fs-3">
            <i className="fa-solid fa-minus" style={{ color: "#ffffff" }} />

            <i className="fa-solid fa-star" style={{ color: "#ffffff" }} />
            <i className="fa-solid fa-minus" style={{ color: "#ffffff" }} />
          </div>
          <div className=" text-light fs-6">Graphic Artist - Web Designer - Illustrator  </div>
        </div>
      </div>
    </>
  );
}
