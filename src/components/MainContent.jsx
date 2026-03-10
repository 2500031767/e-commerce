import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Feedback from './Feedback'
import Product from './Product'
import Signin from './SignIn'
import SingUp from './SingUp'
import Cart from './Cart'
import AdminPage from './Admin'
import Contact from './contact'

function MainContent() {
  return (
    <div className="main-content common">
      
        <Routes>
          <Route path="/Admin" element={<AdminPage />} />
          <Route path="/products" element={<Product />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<SingUp />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      
    </div>
  )
}

export default MainContent