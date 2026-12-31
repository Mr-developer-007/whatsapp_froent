

import React from 'react'
import LoginPage from './pages/LoginPage'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AdminDashBoard from './pages/AdminDashBoard'
import HomePAge from './pages/HomePAge'
import WhatsaapPage from './pages/WhatsaapPage'

const App = () => {
  return (
   <>
   <Toaster />
       <Routes>

    <Route path="/login" element={<LoginPage />} />

     <Route  path='/'  element={<AdminDashBoard />} >
   <Route  index  element={<HomePAge />} />
   <Route  path='whatsapp'  element={<WhatsaapPage />} />


     </Route>




       </Routes>
   
   
   </>
  )
}

export default App