import React, { useEffect, useState } from "react";

export default function Portofolio() {
  var [image, setimage] = useState("");
  var [visability, setvisability] = useState('d-none');

  function hanldeImage(link) {
    setvisability('d-flex');
    setimage(link);
  }

  function closeModule ()
  {
    setvisability('d-none')
  }

  return (
    <div className="portofolioPage position-relative">
      <div className={`module   position-absolute   pt-5 mt-5 top-0 bottom-0 start-0 end-0 z-2  justify-content-center align-content-center ${visability} `} onClick={closeModule}>
        <div className="imgContainer w-50  position-fixed">    <img className="w-100"  src={image}  alt="" /></div>
    
      </div>
    <div className="portofolio d-flex justify-content-center flex-wrap ">
      <div
        div
        className="head w-100    text-center  d-flex align-items-end jus-content-center flex-wrap "
      >
        <h2 className=" text-capitalize  fw-bold w-100 mt-5 pt-3 mb-2 fs-1">
          {" "}
          PORTOFOLIO COMPONENT
        </h2>
      </div>
      <div className="decoration w-100 mt-0 fs-3 text-center">
        <i className="fa-solid fa-minus " />
        <i className="fa-solid fa-star" />
        <i className="fa-solid fa-minus" />
      </div>
      <div className="cardContainer   row w-100 g-5 ps-5 pe-5">
        <div  onClick={()=>{hanldeImage("../src/assets/poert1.png")}} className="card   col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/poert1.png "
            alt=""
          />
          <div  className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
        <div  onClick={()=>{hanldeImage("../src/assets/port2.png")}} className="card  col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/port2.png "
            alt=""
          />
          <div  className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
        <div  onClick={()=>{hanldeImage("../src/assets/port3.png")}} className="card  col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/port3.png "
            alt=""
          />
          <div  className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
        <div  onClick={()=>{hanldeImage("../src/assets/poert1.png")}} className="card  col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/poert1.png "
            alt=""
          />
          <div className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
        <div onClick={()=>{hanldeImage("../src/assets/port2.png")}} className="card  col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/port2.png "
            alt=""
          />
          <div className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
        <div onClick={()=>{hanldeImage("../src/assets/port3.png")}} className="card  col-md-4 ">
          <img
            className="w-100 rounded-3"
            src="../src/assets/port3.png "
            alt=""
          />
          <div className="addDiv d-flex  justify-content-center align-items-center">
            <i
              className="fa-solid fa-plus fa-10x"
              style={{ color: "#ffffff" }}
            />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
