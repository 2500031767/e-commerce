import React from 'react'
import '../App.css'
import logo from '/image/download .png'
import Navlinks from './Navlinks'
function Header() {
  return (
    <div className="header">
      <Navlinks />
      <img src={logo} alt="Logo" />
      <p>KLSAC  stores</p>
    </div>
  )
}

export default Header