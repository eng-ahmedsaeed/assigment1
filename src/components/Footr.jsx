import React from 'react'

export default function Footr() {
  return (<>
    <div className="footer  d-flex  justify-content-evenly w-100">
        <div className="location d-flex  align-content-around  w-25 flex-wrap p-4 text-light text-center ">
          <h3 className='w-100 fs-5  pt-0 '>LOCATION</h3>
          <p className='w-100 fs-6 '>2215 John Daniel Drive</p>
          <p className='w-100 fs-6'>Clark, MO 65243</p>
        </div>
        <div className="aroundThePage mt-4  w-25 text-center">
          <h3 className=' text-light fs-4'>AROUND THE WEB</h3>
          <div className="social d-flex justify-content-center"><div className="circle  rounded-circle text-center "><i className="fa-brands fa-facebook " style={{color: '#ffffff'}} /></div>
<div className="circle  rounded-circle text-center ms-1 me-1 "><i className="fa-brands fa-twitter " style={{color: '#ffffff'}} /></div>
<div className="circle  rounded-circle text-center   ms-1 me-1"><i className="fa-brands fa-linkedin-in " style={{color: '#ffffff'}} /></div>
<div className="circle  rounded-circle text-center  ms-1 me-1 "><i className="fa-solid fa-globe" style={{color: '#ffffff'}} /></div>

</div>


        </div>
        <div className="aboutTheFreeLancer  w-25 text-center mt-4">
          <h3 className='text-light fs-5 '>ABOUT FREELANCER</h3>
          <p className='text-light  fs-6'>Freelance is a free to use,
            <br></br> licensed Bootstrap theme created by Route</p>
          </div> 
    </div>
    <div className="copyRights text-center text-light p-3">Copyright © Your Website 2021</div>
</>
  )
}
