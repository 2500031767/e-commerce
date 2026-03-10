import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'
import Feedback from './components/Feedback'
import Product from './components/Product'
import Signin from './components/SignIn'
import SingUp from './components/SingUp'
import Cart from './components/Cart'
import contact from './components/contact'
import AdminPage from './components/Admin'
import  { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Header />
        <MainContent />
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App