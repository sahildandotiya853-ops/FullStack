import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import HelpCenter from './pages/HelpCenter.jsx'
import Cart from './pages/Cart.jsx'
import Wishlist from './pages/WishList.jsx'
import MyAccount from './pages/MyAccount.jsx'
import Checkout from './pages/Chackout.jsx'
import HelpSupport from './pages/HelpSupport.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsAndConditions from "./pages/TermsAndConditions";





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
      <Route path="/account" element={<MyAccount/>}/>
      <Route path='/checkout' element={<Checkout/>}/>
      <Route path="/help" element={<HelpSupport />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsAndConditions />} />


    </Routes>

  )
}

export default App
