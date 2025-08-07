import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import Footr from './Footr'

export default function Layout() {
  return (
    < >
    <NavBar/>
    <Outlet/>
    <Footr/>    
  </>
  )
}
