import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginComponent from './components/UserLogin'
import { Route, Routes } from 'react-router'
import SignupComponent from './components/Userignup'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<LoginComponent/>}></Route>
      <Route path="/signup" element={<SignupComponent/>}></Route>
    </Routes>
      {/* <LoginComponent /> */}
    </>
  )
}

export default App
