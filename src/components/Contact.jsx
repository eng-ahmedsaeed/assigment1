import React, { useEffect } from 'react'

export default function Contact() {


  return (
    <div className='contact d-flex   justify-content-center   vh-100   flex-wrap mb-0 '>
      <div div className="head w-100    text-center  d-flex align-items-end jus-content-center flex-wrap "> 
        <h2 className=' text-capitalize  fw-bold w-100 mt-5 pt-3 mb-0 fs-1'>contact section</h2></div>
    <div className="decoration w-100 mt-0 fs-3 text-center">       
         <i className="fa-solid fa-minus "  />
          <i className="fa-solid fa-star"  />
          <i className="fa-solid fa-minus"  /></div>

       
       
     <form className='  w-50 '>
  <div className="mb-3 inputgroup position-relative">
    <input type="text" className="formInput z-1 position-relative my-3  "   placeholder='userName' />
    <label htmlFor="exampleInputPassword1" className="form-label  position-absolute  ">userName :</label>
  </div>
  <div className="mb-3 inputgroup  position-relative">
    <input type="text" className="formInput z-1  position-relative  my-2"   placeholder='useAge' />
    <label htmlFor="exampleInputPassword1" className="form-label position-absolute ">userAge :</label>
  </div>
  <div className="mb-3 inputgroup  position-relative">
    <input type="text" className="formInput z-1  position-relative  my-3"   placeholder='userEmail' />
    <label htmlFor="exampleInputPassword1" className="form-label position-absolute ">userEmail :</label>
  </div>
  <div className="mb-3 inputgroup  position-relative">
    <input type="password" className="formInput  z-1 position-relative my-3 "   placeholder='userPassword' />
    <label htmlFor="exampleInputPassword1" className="form-label  position-absolute ">userPassword :</label>
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1" />
    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
  </div>
  <button  className="bTn ">Send massage</button>
</form></div>
 

    
  )
}
