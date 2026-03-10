import React from 'react'
import logo from '/image/download .png'
import '../App.css'

function Template() {
  return (
    <div className="card">
      <center>
        <h4>Data Loading...</h4>
        <img src={logo} alt="product image" />
        <p> ₹ xx,xxx </p>
      </center>
    </div>
  )
}

export default Template;
