import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar() {
  var [collap,setCollap] = useState('pb-2');

  function scrolll()
  {
    console.log(window.scrollY);
    if(window.scrollY<20)
    { 
      setCollap('pb-4')
       console.log(collap);
    }
    else 
    {
      setCollap('pb-2')
      console.log(collap);
    }
  } 
   
  window.addEventListener('scroll',()=>{scrolll()});
  return (
     
    
<div className={` position-fixed w-100 z-3 ${collap}`} >
  <nav className="navbar navbar-expand-lg bg pb-5">
    <div className="container-fluid   w-75 pe-5 ps-5 m-auto d-flex justify-content-between ">
      <NavLink className="navbar-brand  fs-2  fw-bold  text-light " to='' >START FRAMEWORK
</NavLink>
      <div className=" " id="navbarSupportedContent">
        <ul className="navbar-nav  mb-2 mb-lg-0 ">
          <li className="nav-item">
            <NavLink className="nav-link  text-light  fw-bold  fs-6" aria-current="page" to = "/about">ABOUT</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link text-light  fw-bold  fs-6" to = "/portfolio">PORTFOLIO</NavLink>
          </li>
             <li className="nav-item">
            <NavLink className="nav-link text-light  fw-bold  fs-6" to = "/contact">CONTACT</NavLink>
          </li>
        </ul>
        
      </div>
    </div>
  </nav>
</div>

  )
}
