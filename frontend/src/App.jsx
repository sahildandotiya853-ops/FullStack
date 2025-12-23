import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import HelpCenter from './pages/HelpCenter.jsx'
import Cart from './pages/Cart.jsx'
import Wishlist from './pages/WishList.jsx'


const App = () => {


  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/helpcenter" element={<HelpCenter />} />
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/wishlist" element={<Wishlist/>}/>
    </Routes>

  )
}

export default App
